"use client";

import { useEffect, useRef, useState, type ChangeEvent, type ComponentProps, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import {
  BUDGETS,
  PROJECT_TYPES,
  TIMEFRAMES,
  enquiryToText,
  validateEnquiry,
  type Enquiry,
  type FieldErrors,
} from "@/lib/enquiry";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

// Cloudflare's always-pass test key, used until a real site key is configured.
const TEST_SITE_KEY = "1x00000000000000000000AA";

type Status = "idle" | "sending" | "sent" | "error";

const ERROR_TEXT: Record<string, string> = {
  turnstile: "The spam check didn't pass. Please try again.",
  validation: "Please check the highlighted fields.",
  not_configured: "The form isn't connected yet.",
};

export default function EnquiryForm({
  siteKey,
  email,
  whatsapp,
}: {
  siteKey: string;
  email: string;
  whatsapp: string;
}) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState<Enquiry | null>(null);
  const [type, setType] = useState("");
  const token = useRef("");
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  // "Enquire about this" buttons elsewhere on the page preselect the type.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-enquiry-type]");
      if (a) setType(a.dataset.enquiryType!);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Load Turnstile once and render the widget.
  useEffect(() => {
    const render = () => {
      if (!widget.current || !window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(widget.current, {
        sitekey: siteKey || TEST_SITE_KEY,
        theme: "dark",
        callback: (t: string) => (token.current = t),
        "expired-callback": () => (token.current = ""),
      });
    };
    if (window.turnstile) return render();
    const id = "cf-turnstile-script";
    let s = document.getElementById(id) as HTMLScriptElement | null;
    if (!s) {
      s = document.createElement("script");
      s.id = id;
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      document.head.appendChild(s);
    }
    s.addEventListener("load", render);
    return () => s?.removeEventListener("load", render);
  }, [siteKey]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { data, errors } = validateEnquiry(fields);
    setErrors(errors);
    setDraft(data);
    if (Object.keys(errors).length) {
      setStatus("error");
      setMessage(ERROR_TEXT.validation);
      e.currentTarget.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    if (!token.current) {
      setStatus("error");
      setMessage("Please complete the quick spam check above the button.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, turnstileToken: token.current }),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: FieldErrors };
      if (res.ok && out.ok) {
        setStatus("sent");
        return;
      }
      if (out.errors) setErrors(out.errors);
      setStatus("error");
      setMessage(ERROR_TEXT[out.error ?? ""] ?? "Something went wrong sending your message.");
    } catch {
      setStatus("error");
      setMessage("You seem to be offline. Your message wasn't sent.");
    } finally {
      token.current = "";
      window.turnstile?.reset(widgetId.current);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="chamfer-lg border border-teal/40 bg-teal/5 p-8 sm:p-10">
        <CheckCircle2 className="mb-5 text-teal" size={36} aria-hidden />
        <h3 className="font-display text-2xl font-bold">Thanks{draft?.name ? `, ${draft.name.split(" ")[0]}` : ""}. Your enquiry is in.</h3>
        <p className="mt-3 text-fg-2">
          I&apos;ll read it properly and reply to <span className="text-fg">{draft?.email}</span> with any questions or a
          next step. Keep an eye on your spam folder, just in case.
        </p>
      </div>
    );
  }

  // When sending fails, offer the same message by email/WhatsApp so nothing is lost.
  const fallbackText = draft ? enquiryToText(draft) : "";
  const showFallback = status === "error" && message !== ERROR_TEXT.validation && !!draft;

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2" aria-describedby="form-status">
      <Field label="Your name" name="name" error={errors.name} autoComplete="name" required />
      <Field label="Business name" name="business" error={errors.business} autoComplete="organization" optional />
      <Field label="Email address" name="email" type="email" error={errors.email} autoComplete="email" required />
      <Field label="WhatsApp number" name="whatsapp" type="tel" error={errors.whatsapp} autoComplete="tel" optional placeholder="+27 …" />
      <Select label="Type of project" name="projectType" options={PROJECT_TYPES} error={errors.projectType} value={type} onChange={setType} />
      <Select label="Estimated budget" name="budget" options={BUDGETS} error={errors.budget} />
      <Select label="Preferred timeframe" name="timeframe" options={TIMEFRAMES} error={errors.timeframe} className="sm:col-span-2" />

      <div className="sm:col-span-2">
        <label htmlFor="description" className="mb-2 block text-sm font-medium">
          Tell me about the project
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          maxLength={3000}
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? "description-error" : "description-hint"}
          placeholder="What does your business do, and what would you like to build? Plain language is perfect."
          className={inputClass(!!errors.description)}
        />
        {errors.description ? (
          <p id="description-error" className="mt-1.5 text-sm text-red-400">{errors.description}</p>
        ) : (
          <p id="description-hint" className="mt-1.5 text-sm text-fg-3">No technical detail needed.</p>
        )}
      </div>

      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-5 sm:col-span-2">
        <div ref={widget} className="min-h-[65px]" />
        <button
          type="submit"
          disabled={status === "sending"}
          className="chamfer inline-flex items-center justify-center gap-2 bg-cyan px-8 py-4 font-display font-semibold text-ink transition-colors hover:bg-teal disabled:opacity-60 sm:self-start"
        >
          {status === "sending" ? <Loader2 className="animate-spin" size={18} aria-hidden /> : <Send size={18} aria-hidden />}
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <div id="form-status" role="alert" aria-live="polite">
          {status === "error" && (
            <div className="border-l-2 border-red-400 pl-4 text-sm">
              <p className="text-red-300">{message}</p>
              {showFallback && (
                <p className="mt-2 text-fg-2">
                  You can send the same message directly:{" "}
                  {email && (
                    <a
                      className="text-cyan underline underline-offset-4"
                      href={`mailto:${email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(fallbackText)}`}
                    >
                      by email
                    </a>
                  )}
                  {email && whatsapp && " or "}
                  {whatsapp && (
                    <a
                      className="text-cyan underline underline-offset-4"
                      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(fallbackText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      on WhatsApp
                    </a>
                  )}
                  .
                </p>
              )}
            </div>
          )}
        </div>
        <p className="text-xs text-fg-3">
          Your details are only used to reply to you. See the <a href="/privacy" className="underline underline-offset-2">privacy notice</a>.
        </p>
      </div>
    </form>
  );
}

const inputClass = (invalid: boolean) =>
  `w-full border bg-ink-2 px-4 py-3 text-fg placeholder:text-fg-3 transition-colors focus:border-cyan focus:outline-none ${
    invalid ? "border-red-400" : "border-line hover:border-fg-3"
  }`;

function Field({
  label,
  name,
  error,
  optional,
  ...rest
}: { label: string; name: string; error?: string; optional?: boolean } & ComponentProps<"input">) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label} {optional && <span className="font-normal text-fg-3">(optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error)}
        {...rest}
      />
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm text-red-400">{error}</p>}
    </div>
  );
}

function Select({
  label,
  name,
  options,
  error,
  value,
  onChange,
  className,
}: {
  label: string;
  name: string;
  options: readonly string[];
  error?: string;
  value?: string;
  onChange?: (v: string) => void;
  className?: string;
}) {
  const controlled = onChange ? { value, onChange: (e: ChangeEvent<HTMLSelectElement>) => onChange(e.target.value) } : { defaultValue: "" };
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">{label}</label>
      <select
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error)}
        {...controlled}
      >
        <option value="" disabled>Choose one…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm text-red-400">{error}</p>}
    </div>
  );
}
