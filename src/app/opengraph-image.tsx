import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/config/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const png = readFileSync(join(process.cwd(), "public/brand/og.png"));

export default function OpenGraphImage() {
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}
