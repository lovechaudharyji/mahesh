import Link from "next/link";
import { MapPin, Mail, Phone, ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { site } from "@/content/site";

const columns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Technology", href: "/technology" },
      { label: "Solutions", href: "/solutions" },
      { label: "Applications", href: "/applications" },
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Technology",
    links: [
      { label: "Plasma Gasification", href: "/technology#plasma-gasification" },
      { label: "Plasma Energy System", href: "/technology#ppes" },
      { label: "Waste-to-Energy", href: "/solutions#waste-to-energy" },
      { label: "Waste-to-Hydrogen", href: "/solutions#waste-to-hydrogen" },
      { label: "Syngas Generation", href: "/solutions#syngas-generation" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Municipal Waste", href: "/applications#municipal-waste" },
      { label: "Industrial Waste", href: "/applications#industrial-waste" },
      { label: "Medical Waste", href: "/applications#medical-waste" },
      { label: "Agricultural Waste", href: "/applications#agricultural-waste" },
      { label: "Hazardous Waste", href: "/applications#hazardous-waste" },
    ],
  },
];

function LinkedInMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05a4.17 4.17 0 0 1 3.75-2.06c4 0 4.75 2.64 4.75 6.07V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.41-2.08 2.86V21h-4V9Z" />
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

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-dark text-white/70">
      <div className="absolute inset-0 bg-grid-dark opacity-40" aria-hidden />
      <Container className="relative">
        <div className="grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed">
              Positronics Innovation Pvt. Ltd. focuses on advanced plasma gasification technology that converts
              difficult waste streams into valuable energy, syngas, hydrogen pathways and reusable industrial
              resources.
            </p>
            <Link
              href="/contact#enquiry"
              className="group mt-6 inline-flex items-center gap-2 text-[13.5px] font-semibold text-green-2 hover:text-white"
            >
              Discuss your project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[13.5px] transition-colors hover:text-green-2">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-6 border-t border-white/10 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white">Registered Office</h3>
            <address className="mt-4 flex gap-3 text-[13.5px] not-italic leading-relaxed">
              <MapPin className="mt-0.5 size-4 shrink-0 text-green-2" aria-hidden />
              <span>
                {site.name}
                <br />
                {site.address.lines.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </span>
            </address>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-[13.5px]">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-green-2" aria-hidden />
                {site.email ? (
                  <a href={`mailto:${site.email}`} className="transition-colors hover:text-green-2">
                    {site.email}
                  </a>
                ) : (
                  <span className="text-white/45">Email — configurable</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-green-2" aria-hidden />
                {site.phone ? (
                  <a href={`tel:${site.phone}`} className="transition-colors hover:text-green-2">
                    {site.phone}
                  </a>
                ) : (
                  <span className="text-white/45">Phone — configurable</span>
                )}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white">Connect</h3>
            <div className="mt-4 flex gap-3">
              {site.social.linkedin && (
                <a
                  href={site.social.linkedin}
                  aria-label="LinkedIn"
                  className="grid size-9 place-items-center rounded-md border border-white/15 transition-colors hover:border-green-2 hover:text-green-2"
                >
                  <LinkedInMark className="size-4" aria-hidden />
                </a>
              )}
              {site.social.youtube && (
                <a
                  href={site.social.youtube}
                  aria-label="YouTube"
                  className="grid size-9 place-items-center rounded-md border border-white/15 transition-colors hover:border-green-2 hover:text-green-2"
                >
                  <YouTubeMark className="size-4" aria-hidden />
                </a>
              )}
              {!site.social.linkedin && !site.social.youtube && (
                <span className="text-[13px] text-white/45">Social links — configurable</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-[12.5px] sm:flex-row">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-green-2">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-green-2">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
