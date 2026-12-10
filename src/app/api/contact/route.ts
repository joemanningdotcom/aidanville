import { NextResponse } from "next/server";
import { contact, site } from "@/config/site";
import { deliverContact, validateContact } from "@/lib/contact";

export async function GET() {
  return NextResponse.json(
    { message: "Send the contact form with POST." },
    { status: 405 },
  );
}

export async function POST(request: Request) {
  if (isCrossSite(request)) {
    return NextResponse.json({ message: contact.fallbackError }, { status: 403 });
  }

  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > 20_000) {
    return NextResponse.json(
      { message: "That note is too long. Please shorten it and try again." },
      { status: 413 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  const wantsJson = contentType.includes("application/json");

  let payload: unknown;
  try {
    payload = wantsJson ? await request.json() : await formPayload(request);
  } catch {
    return fail(wantsJson, request, 400, "That form didn’t come through. Please try again.");
  }

  const result = validateContact(payload);
  if (!result.ok) {
    return fail(
      wantsJson,
      request,
      400,
      "Please check the form and try again.",
      result.errors,
    );
  }

  if (result.honeypot) {
    console.info("[contact] honeypot tripped; ignoring");
    return succeed(wantsJson, request);
  }

  const delivery = await deliverContact(result.value);
  if (!delivery.ok) {
    return fail(
      wantsJson,
      request,
      502,
      `${contact.fallbackError} ${site.email}`,
    );
  }

  return succeed(wantsJson, request);
}

async function formPayload(request: Request): Promise<Record<string, string>> {
  const form = await request.formData();
  const record: Record<string, string> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === "string") record[key] = value;
  }
  return record;
}

function succeed(wantsJson: boolean, request: Request) {
  if (!wantsJson) {
    return NextResponse.redirect(new URL("/thanks", request.url), 303);
  }
  return NextResponse.json({ ok: true });
}

function fail(
  wantsJson: boolean,
  request: Request,
  status: number,
  message: string,
  errors?: Record<string, string>,
) {
  if (!wantsJson) {
    return htmlPage(status, "Something went wrong", message);
  }
  return NextResponse.json({ message, errors: errors ?? {} }, { status });
}

function htmlPage(status: number, heading: string, detail: string) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(heading)} · AI Danville</title>
</head>
<body style="margin:0;background:#FBF7EE;color:#2F4A3A;font-family:Georgia,serif;line-height:1.5">
  <main style="max-width:36rem;margin:4rem auto;padding:0 1.25rem">
    <h1>${escapeHtml(heading)}</h1>
    <p>${escapeHtml(detail)}</p>
    <p><a href="/#contact">Back to the form</a></p>
  </main>
</body>
</html>`;

  return new NextResponse(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function isCrossSite(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}
