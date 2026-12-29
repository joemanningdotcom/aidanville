"use client";

import { FormEvent, useId, useState } from "react";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  autoComplete?: string;
};

export function DemoInquiryForm({
  fields,
  submitLabel,
  className,
}: {
  fields: Field[];
  submitLabel: string;
  className?: string;
}) {
  const formId = useId();
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <p className="demo-form-notice" role="status">
        Demo mode: this form does not send. On a live site, this request would
        go to the business.
      </p>
    );
  }

  return (
    <form className={className ?? "demo-form"} onSubmit={onSubmit} noValidate={false}>
      {fields.map((field) => {
        const id = `${formId}-${field.name}`;
        return (
          <label key={field.name} className="demo-field" htmlFor={id}>
            <span>{field.label}</span>
            {field.type === "textarea" ? (
              <textarea
                id={id}
                name={field.name}
                required={field.required}
                rows={4}
              />
            ) : field.type === "select" ? (
              <select id={id} name={field.name} required={field.required} defaultValue="">
                <option value="" disabled>
                  Choose one
                </option>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={field.name}
                type={field.type ?? "text"}
                required={field.required}
                autoComplete={field.autoComplete}
              />
            )}
          </label>
        );
      })}
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
