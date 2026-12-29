"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { contact, site } from "@/config/site";
import { buildContactMailto } from "@/lib/contact-note";
import { HONEYPOT_FIELD } from "@/lib/honeypot";

type FieldName = "name" | "business" | "email" | "message";

type Fields = Record<FieldName, string>;

const emptyFields: Fields = { name: "", business: "", email: "", message: "" };

const focusRing =
  "outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const fieldClass = `min-h-12 w-full rounded-2xl border border-line bg-card px-4 py-3 text-base text-ink ${focusRing}`;

export function ContactForm() {
  const baseId = useId();
  const alertRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [formError, setFormError] = useState("");
  const searchParams = useSearchParams();
  const websiteTopic = searchParams.get("topic") === "website";
  const [fields, setFields] = useState<Fields>(() =>
    websiteTopic
      ? { ...emptyFields, message: "I'd like a website I can update by email." }
      : emptyFields,
  );
  const [unsent, setUnsent] = useState(false);
  const [unsentKey, setUnsentKey] = useState(0);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const note = buildContactMailto(site.email, fields);

  useEffect(() => {
    if (unsentKey === 0) return;
    alertRef.current?.focus();
  }, [unsentKey]);

  function updateField(name: FieldName, value: string) {
    setFields((current) => ({ ...current, [name]: value }));
    setCopyState("idle");
  }

  function showUnsent() {
    setStatus("error");
    setErrors({});
    setFormError("");
    setUnsent(true);
    setCopyState("idle");
    setUnsentKey((key) => key + 1);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setFormError("");

    const body = {
      name: fields.name,
      business: fields.business,
      email: fields.email,
      message: fields.message,
      [HONEYPOT_FIELD]:
        (event.currentTarget.elements.namedItem(HONEYPOT_FIELD) as HTMLInputElement | null)?.value ??
        "",
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify(body),
      });
      const data = (await response.json().catch(() => ({}))) as {
        code?: string;
        message?: string;
        errors?: Partial<Record<FieldName, string>>;
      };

      if (response.status === 502 || response.status === 503 || data.code === "email_unavailable") {
        showUnsent();
        return;
      }

      if (!response.ok) {
        setUnsent(false);
        setStatus("error");
        setErrors(data.errors ?? {});
        setFormError(data.message || contact.fallbackError);
        return;
      }

      setFields(emptyFields);
      setUnsent(false);
      setStatus("success");
    } catch {
      showUnsent();
    }
  }

  async function copyNote() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(note.text);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl bg-oak px-6 py-8 text-cream">
        <h3 className="font-display text-3xl font-extrabold">{contact.successTitle}</h3>
        <p className="mt-3 text-lg leading-relaxed">{contact.successBody}</p>
        <p className="mt-4">
          <a
            className="font-semibold text-cream underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-oak"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      action="/api/contact"
      method="post"
      onSubmit={onSubmit}
      className="relative flex flex-col gap-5"
      noValidate={false}
    >
      <div aria-hidden="true" className="absolute top-0 left-0 h-0 w-0 overflow-hidden">
        <label>
          Fax
          <input
            type="text"
            name={HONEYPOT_FIELD}
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </label>
      </div>

      {unsent ? (
        <div
          ref={alertRef}
          role="alert"
          tabIndex={-1}
          className="rounded-3xl border border-line bg-card px-5 py-5 outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <h3 className="font-display text-2xl font-extrabold">{contact.unsentTitle}</h3>
          <p className="mt-3 text-lg leading-relaxed">{contact.unsentBody}</p>
          <p className="mt-5">
            <a href={note.href} className={`btn-solid ${focusRing}`}>
              {contact.unsentOpen}
            </a>
          </p>
          {note.shortened ? (
            <p className="mt-3 text-sm leading-relaxed text-muted">{contact.unsentShortened}</p>
          ) : null}
          <p className="mt-4">
            <button
              type="button"
              onClick={copyNote}
              className={`rounded-md font-semibold underline underline-offset-4 ${focusRing}`}
            >
              {contact.unsentCopy}
            </button>
          </p>
          <p className="mt-2 text-sm font-semibold" aria-live="polite">
            {copyState === "copied" ? contact.unsentCopied : null}
            {copyState === "failed" ? contact.unsentCopyFailed : null}
          </p>
          <p className="mt-3 text-lg">
            {contact.unsentAddressLead}{" "}
            <span className="select-all font-semibold">{site.email}</span>
          </p>
          <p className="mt-4 text-sm font-semibold">{contact.unsentNoteLabel}</p>
          <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-2xl border border-line bg-canvas px-4 py-3 text-sm leading-relaxed">
            {note.text}
          </pre>
        </div>
      ) : null}

      {formError ? (
        <p role="alert" className="rounded-2xl border border-brick/30 bg-card px-4 py-3 text-brick">
          {formError}
        </p>
      ) : null}

      <Field
        id={`${baseId}-name`}
        name="name"
        label={contact.fields.name.label}
        placeholder={contact.fields.name.placeholder}
        autoComplete={contact.fields.name.autoComplete}
        error={errors.name}
        maxLength={80}
        value={fields.name}
        onChange={(value) => updateField("name", value)}
      />
      <Field
        id={`${baseId}-business`}
        name="business"
        label={contact.fields.business.label}
        placeholder={contact.fields.business.placeholder}
        autoComplete={contact.fields.business.autoComplete}
        error={errors.business}
        maxLength={120}
        value={fields.business}
        onChange={(value) => updateField("business", value)}
      />
      <Field
        id={`${baseId}-email`}
        name="email"
        type="email"
        label={contact.fields.email.label}
        placeholder={contact.fields.email.placeholder}
        autoComplete={contact.fields.email.autoComplete}
        error={errors.email}
        maxLength={120}
        inputMode="email"
        value={fields.email}
        onChange={(value) => updateField("email", value)}
      />
      <div>
        <label htmlFor={`${baseId}-message`} className="font-semibold">
          {contact.fields.message.label}
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          required
          rows={5}
          maxLength={2000}
          placeholder={contact.fields.message.placeholder}
          autoComplete={contact.fields.message.autoComplete}
          value={fields.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
          className={`mt-2 ${fieldClass} ${errors.message ? "border-brick" : ""}`}
        />
        {errors.message ? (
          <p id={`${baseId}-message-error`} className="mt-2 text-sm font-semibold text-brick">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col items-start gap-3">
        <button
          type="submit"
          className={`btn-solid w-full sm:w-auto ${focusRing}`}
          disabled={status === "submitting"}
          aria-busy={status === "submitting"}
        >
          {status === "submitting" ? contact.sending : contact.submit}
        </button>
        <p className="text-sm leading-relaxed text-muted">{contact.privacy}</p>
      </div>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  placeholder,
  autoComplete,
  error,
  maxLength,
  type = "text",
  inputMode,
  value,
  onChange,
}: {
  id: string;
  name: FieldName;
  label: string;
  placeholder: string;
  autoComplete: string;
  error?: string;
  maxLength: number;
  type?: string;
  inputMode?: "email" | "text";
  value: string;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required
        maxLength={maxLength}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`mt-2 ${fieldClass} ${error ? "border-brick" : ""}`}
      />
      {error ? (
        <p id={errorId} className="mt-2 text-sm font-semibold text-brick">
          {error}
        </p>
      ) : null}
    </div>
  );
}
