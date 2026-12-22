import { site } from "@/config/site";
import { HONEYPOT_FIELD } from "@/lib/honeypot";

export { HONEYPOT_FIELD };

const LIMITS = {
  name: 80,
  business: 120,
  email: 120,
  message: 2000,
} as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactValue = {
  name: string;
  business: string;
  email: string;
  message: string;
};

export type FieldName = keyof ContactValue;

export type FieldErrors = Partial<Record<FieldName, string>>;

export type ValidationResult =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; value: ContactValue }
  | { ok: false; errors: FieldErrors };

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateContact(input: unknown): ValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      ok: false,
      errors: {
        name: "Please add your name.",
        business: "Please add your business.",
        email: "Please add a real email so I can reply.",
        message: "Please tell me what’s eating your time.",
      },
    };
  }

  const record = input as Record<string, unknown>;
  if (asString(record[HONEYPOT_FIELD]).length > 0) {
    return { ok: true, honeypot: true };
  }

  const name = asString(record.name);
  const business = asString(record.business);
  const email = asString(record.email);
  const message = asString(record.message);
  const errors: FieldErrors = {};

  if (name.length < 1) errors.name = "Please add your name.";
  else if (name.length > LIMITS.name) {
    errors.name = `Please keep your name under ${LIMITS.name} characters.`;
  }

  if (business.length < 1) errors.business = "Please add your business.";
  else if (business.length > LIMITS.business) {
    errors.business = `Please keep the business name under ${LIMITS.business} characters.`;
  }

  if (!EMAIL.test(email) || email.length > LIMITS.email) {
    errors.email = "Please add a real email so I can reply.";
  }

  if (message.length < 1) {
    errors.message = "Please tell me what’s eating your time.";
  } else if (message.length > LIMITS.message) {
    errors.message = `Please keep that under ${LIMITS.message.toLocaleString("en-US")} characters.`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    honeypot: false,
    value: { name, business, email, message },
  };
}

export function contactText(value: ContactValue): string {
  return [
    "New chat request from the AI Danville site",
    "",
    `Name: ${value.name}`,
    `Business: ${value.business}`,
    `Email: ${value.email}`,
    "",
    "What’s eating their time:",
    value.message,
  ].join("\n");
}

function envValue(name: string): string | undefined {
  const value = process.env[name];
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").slice(0, 140);
}

export type DeliveryResult =
  | { ok: true; method: "email" }
  | { ok: false; code: "email_unavailable"; reason: "not_configured" | "send_failed" };

/**
 * Emails the note when both RESEND_API_KEY and CONTACT_TO_EMAIL are set.
 * Missing config or a failed send is a failure. The visitor is asked to
 * send the note themselves. Logs never include the note.
 */
export async function deliverContact(value: ContactValue): Promise<DeliveryResult> {
  const text = contactText(value);
  const apiKey = envValue("RESEND_API_KEY");
  const to = envValue("CONTACT_TO_EMAIL");

  if (!apiKey || !to) {
    console.error("[contact] email_unavailable not_configured");
    return { ok: false, code: "email_unavailable", reason: "not_configured" };
  }

  const from = envValue("CONTACT_FROM_EMAIL") ?? `AI Danville <${site.email}>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: value.email,
        subject: `New chat request — ${oneLine(value.name)} (${oneLine(value.business)})`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("[contact] email_unavailable send_failed");
      return { ok: false, code: "email_unavailable", reason: "send_failed" };
    }

    console.info("[contact] email_sent");
    return { ok: true, method: "email" };
  } catch {
    console.error("[contact] email_unavailable send_failed");
    return { ok: false, code: "email_unavailable", reason: "send_failed" };
  }
}
