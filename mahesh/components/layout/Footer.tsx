import Link from "next/link";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { site } from "@/content/site";

const SOLUTIONS = [
  { label: "Plasma Gasification", href: "/technology#plasma-gasification" },
  { label: "Syngas Generation", href: "/products/syngas" },
  { label: "Waste-to-Energy", href: "/products/electricity" },
  { label: "Hydrogen Pathways", href: "/products/hydrogen" },
  { label: "Downstream Products", href: "/products" },
];

const COMPANY = [
  { label: "About Us", href: "/about" },
  { label: "Our Technology", href: "/technology" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

function LinkedInMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05a4.17 4.17 0 0 1 3.75-2.06c4 0 4.75 2.64 4.75 6.07V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.41-2.08 2.86V21h-4V9Z" />
    </svg>
  );
}

function InstagramMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 7.5A4.5 4.5 0 1 0 12 16.5 4.5 4.5 0 0 0 12 7.5Zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm5-2.4a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3Z" />
    </svg>
  );
}

function YouTubeMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

const socials = [
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInMark },
  { label: "Instagram", href: site.social.x, Icon: InstagramMark },
  { label: "YouTube", href: site.social.youtube, Icon: YouTubeMark },
].filter((s) => s.href);

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-b from-navy via-navy-dark to-navy-dark pt-14">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-dark opacity-30" aria-hidden />
      <div className="pointer-events-none absolute -top-28 left-1/4 -z-10 h-[320px] w-[480px] rounded-full bg-green/12 blur-[130px]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green/60 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-navy-dark via-green to-green-2" aria-hidden />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* brand */}
          <Reveal>
            <Link href="/" className="inline-flex" aria-label="Positronics Innovation home">
              <Logo tone="light" />
            </Link>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-white/70">
              Positronics Innovation Pvt. Ltd. focuses on advanced plasma gasification technology that converts
              difficult waste streams into valuable energy, syngas, hydrogen pathways and reusable industrial
              resources.
            </p>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-2.5">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-green-2/60 hover:bg-white/15 hover:text-green-2"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </Reveal>

          {/* solutions */}
          <Reveal delay={80}>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] !text-white">Solutions</h3>
            <ul className="mt-5 space-y-3">
              {SOLUTIONS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-white/70 transition-colors duration-300 hover:text-green-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-green-2/70 transition-all duration-300 group-hover:w-3 group-hover:bg-green-2" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* company */}
          <Reveal delay={140}>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] !text-white">Company</h3>
            <ul className="mt-5 space-y-3">
              {COMPANY.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-white/70 transition-colors duration-300 hover:text-green-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-green-2/70 transition-all duration-300 group-hover:w-3 group-hover:bg-green-2" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* contact */}
          <Reveal delay={200}>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] !text-white">Reach us</h3>
            <ul className="mt-5 space-y-3.5 text-[13px] text-white/70">
              {site.phone && (
                <li>
                  <a
                    href={`tel:${site.phone}`}
                    className="inline-flex items-start gap-2.5 transition-colors hover:text-green-2"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden />
                    {site.phone}
                  </a>
                </li>
              )}
              {site.email && (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-start gap-2.5 transition-colors hover:text-green-2"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden />
                    {site.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden />
                <span className="leading-relaxed">{site.address.lines.join(", ")}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden />
                <span>Mon – Sat, 9:00 AM – 6:00 PM IST</span>
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-[12.5px] text-white/50 sm:flex-row">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-green-2">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-green-2">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
