"use client";

import { useEffect, useId, useRef, useState } from "react";
import { chatPage } from "@/config/chat";
import { contact, site } from "@/config/site";
import { buildContactMailto } from "@/lib/contact-note";
import { HONEYPOT_FIELD } from "@/lib/honeypot";

type ChatMessage = { role: "user" | "assistant"; content: string };

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const fieldClass = `min-h-12 w-full rounded-2xl border border-line bg-canvas px-4 py-3 text-base text-ink ${focusRing}`;

function chatSummary(messages: ChatMessage[]): string {
  const asked = messages
    .filter((message) => message.role === "user")
    .map((message) => message.content)
    .slice(-4);
  if (asked.length === 0) return "";
  return `Please reach out. We chatted about: ${asked.join(" / ")}`.slice(0, 1800);
}

export function ChatApp() {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: chatPage.greeting },
  ]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadStatus, setLeadStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [leadError, setLeadError] = useState("");
  const [lead, setLead] = useState({ name: "", business: "", email: "", message: "" });

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, leadOpen, busy]);

  function openLead() {
    setLeadOpen(true);
    setLeadStatus("idle");
    setLeadError("");
    setLead((current) => ({
      ...current,
      message: current.message || chatSummary(messages),
    }));
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    if (content === chatPage.reachOut) {
      setMessages((current) => [...current, { role: "user", content }]);
      openLead();
      return;
    }
    if (content.length > 500) {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: chatPage.tooLong },
      ]);
      return;
    }

    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setDraft("");
    setBusy(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ messages: next.slice(-16) }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        message?: string;
      };
      const reply =
        response.ok && data.reply
          ? data.reply
          : data.message || chatPage.unavailable;
      setMessages((current) => [...current, { role: "assistant", content: reply }]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: chatPage.unavailable },
      ]);
    } finally {
      setBusy(false);
    }
  }

  async function submitLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLeadStatus("sending");
    setLeadError("");
    const form = event.currentTarget;
    const honeypot =
      (form.elements.namedItem(HONEYPOT_FIELD) as HTMLInputElement | null)?.value ?? "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ ...lead, [HONEYPOT_FIELD]: honeypot }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        errors?: Record<string, string>;
      };
      if (response.ok) {
        setLeadStatus("sent");
        setMessages((current) => [
          ...current,
          { role: "assistant", content: chatPage.leadSent },
        ]);
        return;
      }
      setLeadStatus("error");
      const firstError = data.errors ? Object.values(data.errors)[0] : "";
      setLeadError(firstError || data.message || chatPage.leadError);
    } catch {
      setLeadStatus("error");
      setLeadError(chatPage.leadError);
    }
  }

  const note = buildContactMailto(site.email, lead);

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col">
      <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <p className="text-sm font-semibold text-muted">{chatPage.assistantName}</p>
        <ol className="mt-3 flex flex-col gap-3">
          {messages.map((message, index) => (
            <li
              key={`${message.role}-${index}`}
              className={
                message.role === "user"
                  ? "ml-auto w-fit max-w-[85%] rounded-3xl bg-[var(--button-bg)] px-4 py-3 text-base leading-relaxed text-[var(--button-fg)]"
                  : "mr-4 rounded-3xl border border-line bg-card px-4 py-3 text-base leading-relaxed"
              }
            >
              {message.content}
            </li>
          ))}
        </ol>

        {messages.length === 1 ? (
          <div className="mt-4 grid gap-2">
            {chatPage.starters.map((starter) => (
              <button
                key={starter}
                type="button"
                className={`rounded-2xl border border-line bg-card px-4 py-3 text-left text-base font-semibold ${focusRing}`}
                onClick={() => send(starter)}
              >
                {starter}
              </button>
            ))}
          </div>
        ) : null}

        {leadOpen ? (
          <form
            onSubmit={submitLead}
            className="mt-4 rounded-3xl border border-line bg-card px-4 py-4"
          >
            <h2 className="font-display text-xl font-extrabold">{chatPage.leadTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{chatPage.leadIntro}</p>
            <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
              <label>
                Fax
                <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="mt-4 block font-semibold" htmlFor={`${baseId}-name`}>
              {contact.fields.name.label}
            </label>
            <input
              id={`${baseId}-name`}
              className={`mt-2 ${fieldClass}`}
              name="name"
              required
              maxLength={80}
              autoComplete="name"
              value={lead.name}
              onChange={(event) => setLead((current) => ({ ...current, name: event.target.value }))}
            />
            <label className="mt-3 block font-semibold" htmlFor={`${baseId}-business`}>
              {contact.fields.business.label}
            </label>
            <input
              id={`${baseId}-business`}
              className={`mt-2 ${fieldClass}`}
              name="business"
              required
              maxLength={120}
              autoComplete="organization"
              value={lead.business}
              onChange={(event) =>
                setLead((current) => ({ ...current, business: event.target.value }))
              }
            />
            <label className="mt-3 block font-semibold" htmlFor={`${baseId}-email`}>
              {contact.fields.email.label}
            </label>
            <input
              id={`${baseId}-email`}
              className={`mt-2 ${fieldClass}`}
              name="email"
              type="email"
              required
              maxLength={120}
              autoComplete="email"
              inputMode="email"
              value={lead.email}
              onChange={(event) => setLead((current) => ({ ...current, email: event.target.value }))}
            />
            <label className="mt-3 block font-semibold" htmlFor={`${baseId}-message`}>
              {contact.fields.message.label}
            </label>
            <textarea
              id={`${baseId}-message`}
              className={`mt-2 ${fieldClass}`}
              name="message"
              required
              rows={4}
              maxLength={2000}
              value={lead.message}
              onChange={(event) =>
                setLead((current) => ({ ...current, message: event.target.value }))
              }
            />
            {leadStatus === "sent" ? (
              <p role="status" className="mt-3 font-semibold">
                {chatPage.leadSent}
              </p>
            ) : (
              <button
                type="submit"
                className={`btn-solid mt-4 w-full ${focusRing}`}
                disabled={leadStatus === "sending"}
              >
                {leadStatus === "sending" ? contact.sending : chatPage.leadSubmit}
              </button>
            )}
            {leadError ? (
              <div role="alert" className="mt-3 text-sm leading-relaxed">
                <p className="font-semibold text-brick">{leadError}</p>
                <p className="mt-2">
                  <a href={note.href} className={`font-semibold underline underline-offset-4 ${focusRing}`}>
                    {contact.unsentOpen}
                  </a>
                </p>
                <p className="mt-2">
                  {contact.unsentAddressLead}{" "}
                  <span className="select-all font-semibold">{site.email}</span>
                </p>
              </div>
            ) : null}
          </form>
        ) : null}
      </div>

      <div className="shrink-0 border-t border-line bg-canvas-deep px-4 py-3">
        <div className="mb-2 flex items-center justify-between gap-3">
          <button
            type="button"
            className={`text-sm font-semibold underline underline-offset-4 ${focusRing} rounded-md`}
            onClick={openLead}
          >
            {chatPage.reachOut}
          </button>
          {busy ? <p className="text-sm text-muted">{chatPage.sending}</p> : null}
        </div>
        <form
          className="flex items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            void send(draft);
          }}
        >
          <label className="sr-only" htmlFor={`${baseId}-draft`}>
            {chatPage.placeholder}
          </label>
          <textarea
            id={`${baseId}-draft`}
            rows={1}
            maxLength={500}
            value={draft}
            placeholder={chatPage.placeholder}
            className={`max-h-28 min-h-12 flex-1 resize-none rounded-2xl border border-line bg-card px-4 py-3 text-base text-ink ${focusRing}`}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send(draft);
              }
            }}
          />
          <button type="submit" className={`btn-solid ${focusRing}`} disabled={busy || !draft.trim()}>
            {chatPage.send}
          </button>
        </form>
      </div>
    </div>
  );
}
