"use client";

import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-xl border border-line bg-page/60 px-4 py-3 text-[14px] text-navy outline-none transition-all duration-300 placeholder:text-muted/70 focus:border-green/60 focus:bg-white focus:ring-2 focus:ring-green/20";

const labelClass = "text-[12.5px] font-semibold text-navy";

const cardClass = "rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8";

const EMPTY = { name: "", phone: "", city: "", email: "", message: "" };

type Fields = typeof EMPTY;

export function EnquiryForm({ id, bare = false }: { id?: string; bare?: boolean }) {
  const [form, setForm] = useState<Fields>(EMPTY);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const field = (key: keyof Fields) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value })),
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(
          response.status === 503
            ? "The enquiry backend is not configured yet. Please set ENQUIRY_WEBHOOK_URL, then resubmit."
            : (data?.error ?? "Something went wrong. Please try again."),
        );
        return;
      }

      setSent(true);
      setForm(EMPTY);
    } catch {
      setError("Network error — please check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div
        id={id}
        className="flex flex-col items-center justify-center rounded-2xl border border-green/30 bg-green-light/60 p-6 py-10 text-center sm:p-8"
      >
        <span className="grid size-16 place-items-center rounded-full bg-green/15 text-green">
          <CheckCircle2 className="size-8" aria-hidden />
        </span>
        <h3 className="mt-5 text-xl font-bold text-navy">Message received — thank you.</h3>
        <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted">
          A Positronics Innovation specialist will get back to you within one working day.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-[13px] font-semibold text-green transition-colors hover:text-navy"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-4", !bare && cardClass)}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Full name</span>
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
            {...field("name")}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Phone number</span>
          <input
            required
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={inputClass}
            {...field("phone")}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={labelClass}>City / State</span>
          <input
            required
            name="city"
            placeholder="Kolkata, West Bengal"
            className={inputClass}
            {...field("city")}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Email address</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={inputClass}
            {...field("email")}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className={labelClass}>Enquiry note</span>
        <textarea
          required
          name="message"
          rows={4}
          placeholder="Tell us about your waste stream, capacity requirement or the project you are planning."
          className={cn(inputClass, "resize-none")}
          {...field("message")}
        />
      </label>

      {error ? (
        <p
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-[12.5px] font-medium text-red-800"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{error}</span>
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="group/btn relative mt-1 inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-green to-green-2 px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_30px_-8px_rgba(36,134,90,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-10px_rgba(36,134,90,0.85)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover/btn:translate-x-[120%]" />
        <span className="relative z-10 inline-flex items-center gap-2.5">
          {sending ? "Sending…" : "Send Message"}
          <svg
            viewBox="0 0 24 24"
            className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </button>

      <p className="text-center text-[11.5px] text-muted">
        Your details stay with Positronics Innovation — never sold or shared.
      </p>
    </form>
  );
}
