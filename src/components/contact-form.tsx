"use client";

import { useId, useState } from "react";
import { contact, site } from "@/config/site";
import { HONEYPOT_FIELD } from "@/lib/honeypot";

type FieldName = "name" | "business" | "email" | "message";

const focusRing =
  "outline-none focus-visible:border-oak focus-visible:ring-2 focus-visible:ring-oak focus-visible:ring-offset-2 focus-visible:ring-offset-cream";

const fieldClass = `min-h-12 w-full rounded-2xl border border-line bg-foam px-4 py-3 text-base text-oak placeholder:text-oak/55 ${focusRing}`;

export function ContactForm() {
  const baseId = useId();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [formError, setFormError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setErrors({});
    setFormError("");

    const body = Object.fromEntries(new FormData(form).entries());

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
        message?: string;
        errors?: Partial<Record<FieldName, string>>;
      };

      if (!response.ok) {
        setStatus("error");
        setErrors(data.errors ?? {});
        setFormError(data.message || contact.fallbackError);
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setFormError(`${contact.fallbackError} ${site.email}`);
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

      {formError ? (
        <p role="alert" className="rounded-2xl border border-brick/30 bg-foam px-4 py-3 text-brick">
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
      />
      <Field
        id={`${baseId}-business`}
        name="business"
        label={contact.fields.business.label}
        placeholder={contact.fields.business.placeholder}
        autoComplete={contact.fields.business.autoComplete}
        error={errors.business}
        maxLength={120}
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
        <p className="text-sm leading-relaxed">{contact.privacy}</p>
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
