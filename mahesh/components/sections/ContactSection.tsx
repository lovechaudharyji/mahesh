"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Leaf, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

const inputClass =
  "w-full rounded-xl border border-navy/12 bg-page/60 px-4 py-3 text-[14px] text-navy placeholder-muted transition-all duration-300 outline-none focus:border-green/60 focus:bg-white focus:ring-2 focus:ring-green/20";

const WORKING_HOURS = "Mon – Sat, 9:00 AM – 6:00 PM IST";

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setSending(true);
    setError(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.get("name"),
          phone: values.get("phone"),
          city: values.get("city"),
          email: values.get("email"),
          message: values.get("message"),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }

      setSent(true);
    } catch {
      setError("Network error — please check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  const contactRows = [
    {
      icon: Phone,
      label: "Call us",
      value: site.phone || "Phone — configurable",
      href: site.phone ? `tel:${site.phone}` : undefined,
    },
    {
      icon: Mail,
      label: "Email us",
      value: site.email || "Email — configurable",
      href: site.email ? `mailto:${site.email}` : undefined,
    },
    {
      icon: MapPin,
      label: "Visit us",
      value: site.address.lines.join(", "),
    },
  ];

  return (
    <section id="contact" className="relative py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-navy via-navy-dark to-navy-dark px-6 py-12 shadow-[0_50px_120px_-60px_rgba(16,46,74,0.85)] sm:px-10 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute inset-0 bg-grid-dark opacity-20" />
            <div className="absolute -top-28 -right-20 h-[440px] w-[440px] rounded-full bg-green/25 blur-[130px]" />
            <div className="absolute -bottom-28 -left-24 h-[400px] w-[400px] rounded-full bg-green/12 blur-[140px]" />
          </div>

          <div className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
            {/* ---------- brand + info ---------- */}
            <div className="flex flex-col items-center text-center">
              <Reveal>
                <Link href="/" aria-label="Positronics Innovation home" className="inline-flex">
                  <Logo tone="light" />
                </Link>
              </Reveal>

              <Reveal delay={90} className="mt-8">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-green/40 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-green-2">
                  <Leaf className="h-3.5 w-3.5" aria-hidden />
                  Get started
                </span>
              </Reveal>

              <div className="mt-8 hidden w-full flex-col gap-3 lg:flex">
                {contactRows.map((row, i) => (
                  <Reveal key={row.label} delay={220 + i * 80}>
                    <div className="group flex items-start gap-4 rounded-2xl border border-white/12 bg-white/8 px-5 py-4 text-left transition-all duration-400 hover:-translate-y-0.5 hover:border-green-2/50 hover:bg-white/12">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-green-2/30 to-green/25 text-green-2 transition-transform duration-400 group-hover:scale-110">
                        <row.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-white/60">
                          {row.label}
                        </p>
                        {row.href ? (
                          <a
                            href={row.href}
                            className="text-[14px] font-medium text-white transition-colors hover:text-green-2"
                          >
                            {row.value}
                          </a>
                        ) : (
                          <p className="text-[14px] font-medium leading-snug text-white">
                            {row.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={480} className="mt-6 hidden lg:block">
                <p className="inline-flex items-center gap-2 text-[12.5px] text-white/60">
                  <CheckCircle2 className="h-4 w-4 text-green" aria-hidden />
                  {WORKING_HOURS} · Response within one working day
                </p>
              </Reveal>
            </div>

            {/* ---------- form ---------- */}
            <Reveal delay={140}>
              <div className="relative overflow-hidden rounded-[26px] border border-white/40 bg-white p-6 shadow-[0_35px_80px_-35px_rgba(0,0,0,0.6)] sm:p-8">
                <span className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-green/10 blur-[90px]" aria-hidden />

                <h3 className="relative text-[20px] font-bold tracking-tight text-navy">
                  Discuss your waste-to-value project
                </h3>

                {sent ? (
                  <div className="relative flex flex-col items-center py-12 text-center">
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-green/15 text-green">
                      <CheckCircle2 className="h-8 w-8" aria-hidden />
                    </span>
                    <h4 className="mt-5 text-[20px] font-semibold text-navy">
                      Request received — thank you
                    </h4>
                    <p className="mt-2 max-w-sm text-[13.5px] text-ink">
                      A Positronics engineer will call you shortly to schedule a project discussion.
                      For anything urgent, reach us on{" "}
                      {site.phone ? (
                        <a href={`tel:${site.phone}`} className="font-medium text-green">
                          {site.phone}
                        </a>
                      ) : (
                        "our contact number"
                      )}
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-6 text-[13px] font-semibold text-green transition-colors hover:text-green-2"
                    >
                      Send another request
                    </button>
                  </div>
                ) : (
                  <form className="relative mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="flex flex-col gap-2">
                        <span className="text-[12.5px] font-medium text-ink">Full name</span>
                        <input
                          required
                          name="name"
                          placeholder="Ankit Sharma"
                          className={inputClass}
                        />
                      </label>
                      <label className="flex flex-col gap-2">
                        <span className="text-[12.5px] font-medium text-ink">Phone number</span>
                        <input
                          required
                          name="phone"
                          inputMode="tel"
                          placeholder="+91 98765 43210"
                          className={inputClass}
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="flex flex-col gap-2">
                        <span className="text-[12.5px] font-medium text-ink">City / State</span>
                        <input
                          required
                          name="city"
                          placeholder="Noida, Uttar Pradesh"
                          className={inputClass}
                        />
                      </label>
                      <label className="flex flex-col gap-2">
                        <span className="text-[12.5px] font-medium text-ink">Email address</span>
                        <input
                          required
                          type="email"
                          name="email"
                          placeholder="you@company.com"
                          className={inputClass}
                        />
                      </label>
                    </div>

                    <label className="flex flex-col gap-2">
                      <span className="text-[12.5px] font-medium text-ink">Enquiry note</span>
                      <textarea
                        required
                        name="message"
                        rows={4}
                        placeholder="Tell us about your waste stream, capacity requirement or the project you are planning."
                        className={`${inputClass} resize-none`}
                      />
                    </label>

                    {error ? (
                      <p
                        role="alert"
                        className="rounded-xl border border-navy/12 bg-page px-4 py-3 text-[12.5px] font-medium text-navy"
                      >
                        {error}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      disabled={sending}
                      className="group/btn relative mt-1 inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-green to-green-2 px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_30px_-8px_rgba(36,134,90,0.65)] transition-all duration-400 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-10px_rgba(36,134,90,0.85)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                    >
                      <span className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover/btn:translate-x-[120%]" />
                      <span className="relative z-10 inline-flex items-center gap-2.5">
                        {sending ? "Sending…" : "Send Enquiry"}
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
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
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

