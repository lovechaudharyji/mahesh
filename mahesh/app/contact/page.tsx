import type { Metadata } from "next";
import { Leaf, Mail, MapPin, Phone, TrendingUp, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Img } from "@/components/ui/Img";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Positronics Innovation about plasma gasification, waste-to-energy, waste-to-hydrogen and waste-to-value projects. Call, email or send us a message — we reply within one working day.",
  alternates: { canonical: "/contact" },
};

const HIGHLIGHTS = [
  { icon: Leaf, title: "Sustainable", second: "Technology" },
  { icon: Users, title: "Expert", second: "Support" },
  { icon: TrendingUp, title: "Long-Term", second: "Partnership" },
];

const address = site.address.lines.join(", ");
const phoneHref = site.phone ? `tel:${site.phone.replace(/\s+/g, "")}` : undefined;

const CONTACT_CARDS = [
  {
    icon: MapPin,
    title: "Our Office",
    description: address,
    subtext: undefined as string | undefined,
    href: undefined as string | undefined,
  },
  {
    icon: Phone,
    title: "Call Us",
    description: site.phone || "Available on request",
    subtext: undefined as string | undefined,
    href: phoneHref,
  },
  {
    icon: Mail,
    title: "Email Us",
    description: site.email || "Available on request",
    subtext: "We reply within 24 hours",
    href: site.email ? `mailto:${site.email}` : undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="relative overflow-hidden pt-20 pb-14 sm:pt-24 sm:pb-16">
        {/* ---------- backdrop ---------- */}
        <div className="absolute inset-0" aria-hidden>
          <Img
            src="/images/contact/contactheroma.png"
            alt="Positronics Innovation — plasma gasification facility"
            priority
          />

          {/* readability scrim behind the copy */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent lg:via-white/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent lg:hidden" />
        </div>

        <div className="relative px-5 sm:px-24 lg:px-28">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:gap-12">
            {/* ---------- copy ---------- */}
            <div className="max-w-2xl">
              <Reveal>
                <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-green uppercase">
                  <span className="h-px w-6 bg-green" />
                  Contact Us
                  <span className="h-px w-6 bg-green" />
                </span>
              </Reveal>

              <Reveal delay={90}>
                <h1 className="mt-6 text-[clamp(2.35rem,5.4vw,4.15rem)] leading-[1.04] font-bold tracking-[-0.035em] text-navy">
                  Let&apos;s Connect For a{" "}
                  <span className="bg-gradient-to-r from-green to-green-2 bg-clip-text text-transparent">
                    Sustainable
                  </span>{" "}
                  Future
                </h1>
              </Reveal>

              <Reveal delay={180}>
                <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted">
                  Have a question, need a proposal, or want to discuss your waste-to-value project? Our
                  team is here to help you evaluate the right pathway and plan your plant.
                </p>
              </Reveal>

              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-5">
                {HIGHLIGHTS.map((item, i) => (
                  <Reveal key={item.title} delay={240 + i * 70}>
                    <div className="flex items-center gap-3.5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-green-light text-green">
                        <item.icon className="size-5" aria-hidden />
                      </span>
                      <p className="text-[12.5px] leading-5 font-semibold text-navy">
                        {item.title}
                        <br />
                        {item.second}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* ---------- form card ---------- */}
            <Reveal delay={140}>
              <div
                id="enquiry"
                className="scroll-mt-28 rounded-[26px] border border-white/60 bg-white/95 p-6 shadow-[0_45px_100px_-45px_rgba(16,46,74,0.55)] backdrop-blur-sm sm:p-8"
              >
                <h2 className="text-[22px] font-bold tracking-tight text-navy">Send Us a Message</h2>
                <p className="mt-2 text-[13.5px] text-muted">
                  We&apos;ll get back to you within one working day.
                </p>
                <div className="my-5 h-[2px] w-16 bg-gradient-to-r from-green to-green-2" />
                <EnquiryForm bare />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- contact information ---------- */}
      <section className="relative pt-16 pb-16 lg:pt-20 lg:pb-20">
        <div className="px-5 sm:px-24 lg:px-28">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {CONTACT_CARDS.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-6 shadow-[0_30px_80px_-70px_rgba(16,46,74,0.6)] transition duration-300 hover:-translate-y-1 hover:border-green/50 hover:shadow-[0_28px_70px_-35px_rgba(36,134,90,0.45)]">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy text-green-2">
                    <item.icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">{item.title}</h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-2 block text-sm leading-6 text-muted transition-colors hover:text-green"
                      >
                        {item.description}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
                    )}
                    {item.subtext && <p className="mt-1 text-xs text-muted/80">{item.subtext}</p>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
