"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { contactEmail } from "@/data/contact";
import { cn } from "@/lib/cn";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", message: "" };

/** Returns an error message for every invalid field. */
function validate({ name, email, message }: Fields): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = "Please enter a valid email.";
  if (message.trim().length < 10) errors.message = "Message should be at least 10 characters.";
  return errors;
}

const fieldClass =
  "w-full border-b border-white/30 bg-transparent py-14 fs-ui-16 text-white outline-none transition-colors placeholder:text-white/55 focus:border-brand";

/** The form sits on a dark rounded panel */
const card =
  "rounded-[calc(var(--spacing)*24)] border border-white/10 bg-panel p-24 lg:rounded-[calc(var(--spacing)*40)] lg:p-48";

/**
 * Validates on submit, then opens the visitor's mail app with the message
 * filled in (no backend needed for this demo).
 */
export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Hello from ${fields.name.trim()}`);
    const body = encodeURIComponent(
      `${fields.message.trim()}\n\n${fields.name.trim()} — ${fields.email.trim()}`,
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSent(true);
    setFields(empty);
  };

  if (sent) {
    return (
      <div role="status" className={cn(card, "flex flex-col items-start gap-20")}>
        <p className="font-display fs-40 leading-none tracking-[-0.03em] text-brand">Thanks!</p>
        <p className="fs-ui-16 text-white/70">
          Your mail app should open with the message ready to send.
        </p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Write another
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className={cn(card, "flex flex-col gap-28")}>
      <Field label="Name" error={errors.name}>
        {(props) => (
          <input
            {...props}
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={fields.name}
            onChange={(e) => update("name")(e.target.value)}
            className={fieldClass}
          />
        )}
      </Field>
      <Field label="Email" error={errors.email}>
        {(props) => (
          <input
            {...props}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={fields.email}
            onChange={(e) => update("email")(e.target.value)}
            className={fieldClass}
          />
        )}
      </Field>
      <Field label="Message" error={errors.message}>
        {(props) => (
          <textarea
            {...props}
            name="message"
            rows={4}
            placeholder="Tell us anything"
            value={fields.message}
            onChange={(e) => update("message")(e.target.value)}
            className={cn(fieldClass, "resize-none")}
          />
        )}
      </Field>
      <Button type="submit" variant="brand" className="mt-8 w-full">
        Send message
      </Button>
    </form>
  );
}

type FieldProps = {
  label: string;
  error?: string;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
  }) => ReactNode;
};

/** Label + input + inline error, wired up for screen readers. */
function Field({ label, error, children }: FieldProps) {
  const id = `contact-${label.toLowerCase()}`;
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-4">
      <label htmlFor={id} className="fs-ui-13 tracking-[0.08em] text-white/60 uppercase">
        {label}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="fs-ui-13 text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
