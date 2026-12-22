import type { ContactValue } from "@/lib/contact";

/**
 * Practical ceiling for a mailto link. Some phones and mail apps drop
 * anything much longer. The copied note is never shortened.
 */
export const MAILTO_HREF_LIMIT = 1800;

const SHORT_SUFFIX =
  "\r\n\r\n[The rest of this note is on the page. Please paste it from there.]";

export function contactNoteText(value: ContactValue): string {
  return [
    `Name: ${value.name}`,
    `Business: ${value.business}`,
    `Email: ${value.email}`,
    "",
    value.message,
  ].join("\n");
}

export function contactNoteSubject(value: ContactValue): string {
  const business = value.business.replace(/[\r\n]+/g, " ").trim() || "a local business";
  return `Chat request from ${business}`.slice(0, 140);
}

function withCrlf(value: string): string {
  return value.replace(/\r\n/g, "\n").replace(/\n/g, "\r\n");
}

function mailtoHref(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function trimToSafeSlice(value: string, length: number): string {
  let cut = value.slice(0, length);
  // Do not leave a dangling high surrogate if the cut lands inside an emoji.
  if (/[\uD800-\uDBFF]$/.test(cut)) cut = cut.slice(0, -1);
  return cut;
}

export type ContactMailto = {
  href: string;
  shortened: boolean;
  /** Full note. Copy and the visible text always use this, even when the link is shortened. */
  text: string;
};

export function buildContactMailto(to: string, value: ContactValue): ContactMailto {
  const text = contactNoteText(value);
  const subject = contactNoteSubject(value);
  const body = withCrlf(text);
  const fullHref = mailtoHref(to, subject, body);

  if (fullHref.length <= MAILTO_HREF_LIMIT) {
    return { href: fullHref, shortened: false, text };
  }

  let low = 0;
  let high = body.length;
  let best = SHORT_SUFFIX.trim();

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = `${trimToSafeSlice(body, mid)}${SHORT_SUFFIX}`;
    if (mailtoHref(to, subject, candidate).length <= MAILTO_HREF_LIMIT) {
      best = candidate;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return {
    href: mailtoHref(to, subject, best),
    shortened: true,
    text,
  };
}
