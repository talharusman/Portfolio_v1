"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/app/contact/actions";
import { contactLimits, initialContactState } from "@/lib/contact";

type ContactFormProps = {
  /** True while the server is not configured to send mail. */
  disabled?: boolean;
  email: string;
};

// The topic list fills the server's "subject" field.
const topics = [
  "Full-time opportunity",
  "Freelance project",
  "AI / ML collaboration",
  "Technical question",
  "Something else",
];

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="cp-err">
      Error: {error}
    </p>
  );
}

/**
 * Contact form (styles: `.cp-*` in src/styles/contact-page.css). It never
 * reports success unless the server confirmed the mail provider accepted the
 * message; validation is the server's (src/lib/contact.ts).
 */
export function ContactForm({ disabled = false, email }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitContact, initialContactState);
  const formRef = useRef<HTMLFormElement>(null);

  // After a failed submit, move focus to the first field that needs fixing.
  useEffect(() => {
    if (state.status !== "error") return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="cp-sent">
        <span className="cp-sent-ic" aria-hidden>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <div>
          <p className="cp-sent-title">Message sent</p>
          <p>Your message was delivered. Replies go to the email address you entered.</p>
        </div>
      </div>
    );
  }

  const { errors, values } = state;
  const invalid = (key: keyof typeof errors) => (errors[key] ? true : undefined);
  const describe = (key: keyof typeof errors) => (errors[key] ? `cp-${key}-error` : undefined);

  return (
    <form ref={formRef} action={formAction} noValidate>
      <noscript>
        <p className="cp-notice">
          Sending a message needs JavaScript. Email <a href={`mailto:${email}`}>{email}</a> instead.
        </p>
      </noscript>

      <fieldset disabled={disabled || pending} className="cp-fieldset">
        <legend className="cp-sr">Send a message. All fields are required.</legend>

        <div className="cp-two">
          <div className={`cp-field ${errors.name ? "cp-bad" : ""}`}>
            <label htmlFor="cp-name">
              Your name <span className="cp-req" aria-hidden>*</span>
            </label>
            <input
              id="cp-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={contactLimits.name}
              defaultValue={values.name}
              aria-invalid={invalid("name")}
              aria-describedby={describe("name")}
            />
            <FieldError id="cp-name-error" error={errors.name} />
          </div>
          <div className={`cp-field ${errors.email ? "cp-bad" : ""}`}>
            <label htmlFor="cp-email">
              Email <span className="cp-req" aria-hidden>*</span>
            </label>
            <input
              id="cp-email"
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              required
              maxLength={contactLimits.email}
              placeholder="you@company.com"
              defaultValue={values.email}
              aria-invalid={invalid("email")}
              aria-describedby={describe("email")}
            />
            <FieldError id="cp-email-error" error={errors.email} />
          </div>
        </div>

        <div className={`cp-field ${errors.subject ? "cp-bad" : ""}`}>
          <label htmlFor="cp-topic">
            What is this about? <span className="cp-req" aria-hidden>*</span>
          </label>
          <select
            id="cp-topic"
            name="subject"
            required
            defaultValue={values.subject}
            aria-invalid={invalid("subject")}
            aria-describedby={describe("subject")}
          >
            <option value="">Choose a topic…</option>
            {topics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
          <FieldError id="cp-subject-error" error={errors.subject ? "Pick a topic." : undefined} />
        </div>

        <div className={`cp-field ${errors.message ? "cp-bad" : ""}`}>
          <label htmlFor="cp-message">
            Project details <span className="cp-req" aria-hidden>*</span>
          </label>
          <textarea
            id="cp-message"
            name="message"
            required
            rows={6}
            maxLength={contactLimits.message}
            placeholder="What are you building, what’s the timeline, and where could I help?"
            defaultValue={values.message}
            aria-invalid={invalid("message")}
            aria-describedby={describe("message")}
          />
          <FieldError id="cp-message-error" error={errors.message} />
        </div>

        {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
        <div inert className="cp-hp">
          <label>
            Website
            <input type="text" name="website" autoComplete="off" tabIndex={-1} />
          </label>
        </div>

        <div className="cp-form-foot">
          <button className="cp-pill cp-pill-dark" type="submit">
            {pending ? "Sending…" : "Send Message"}
            {pending ? null : (
              <span className="cp-arw" aria-hidden>
                →
              </span>
            )}
          </button>
          <p className="cp-consent">Your details are used only to reply to your message.</p>
        </div>
      </fieldset>

      <div aria-live="polite">
        {disabled ? (
          <p className="cp-notice">
            This form is not set up to send messages yet. Email{" "}
            <a href={`mailto:${email}`}>{email}</a> instead.
          </p>
        ) : null}
        {state.status === "unavailable" || state.status === "error" ? (
          <p className="cp-notice">
            {state.message}
            {state.status === "unavailable" ? (
              <>
                {" "}
                Email <a href={`mailto:${email}`}>{email}</a> instead.
              </>
            ) : null}
          </p>
        ) : null}
      </div>
    </form>
  );
}
