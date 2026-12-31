import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Atom, Building2, Factory, Flame, Leaf, Recycle, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { CTASection } from "@/components/ui/CTASection";
import { Hero } from "@/components/home/Hero";
import { SocialProof } from "@/components/home/SocialProof";
import { StatsBand } from "@/components/home/StatsBand";
import { FeedstockCategories } from "@/components/sections/FeedstockCategories";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { InstitutionsShowcase } from "@/components/sections/Credentials";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { ContactSection } from "@/components/sections/ContactSection";
import { faqs } from "@/content/faq";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} — Plasma Gasification, Waste-to-Energy & Waste-to-Hydrogen`,
  },
  description: site.description,
  alternates: { canonical: "/" },
};

const introHighlights = [
  { label: "Advanced Plasma Gasification", icon: Factory },
  { label: "Industrial Waste Processing", icon: Building2 },
  { label: "Syngas Generation", icon: Flame },
  { label: "Waste-to-Energy", icon: Zap },
  { label: "Hydrogen Pathways", icon: Atom },
  { label: "Downstream Product Recovery", icon: Recycle },
];

export default function HomePage() {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "P-184, Suren Sarkar Road, Samrat Apartments, Ground Floor",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      <Hero />

      {/* Social Proof — Client Marquee */}
      <SocialProof />

      {/* SECTION 2 — Company Introduction */}
      <section id="about-intro" className="scroll-mt-28 relative overflow-hidden bg-white py-20 sm:py-24">
        {/* Green glow spots on all sides */}
        <div className="pointer-events-none absolute -left-24 top-8 size-72 rounded-full bg-green/20 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -right-24 top-32 size-80 rounded-full bg-green/15 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute left-1/4 -bottom-28 size-96 rounded-full bg-green/15 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute right-12 bottom-0 size-64 rounded-full bg-green-2/20 blur-3xl" aria-hidden />

        <div className="relative z-10 px-5 sm:px-24 lg:px-28">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left — Stacked image with floating cards */}
            <Reveal>
              <div className="relative max-w-xl">
                {/* Backdrop navy card offset behind */}
                <div className="absolute -left-3 -top-3 size-[55%] rounded-3xl bg-navy/90" aria-hidden />

                {/* Main image */}
                <div className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-[0_20px_60px_-12px_rgba(36,134,90,0.45)]">
                  <div className="aspect-[16/10]">
                    <Img src="/images/recycle.png" alt="Recycling and waste-to-value concept" />
                  </div>
                </div>

                {/* Sustainable Tomorrow badge — top right */}
                <div className="absolute -right-3 -top-4 flex items-center gap-2.5 rounded-full border border-green/40 bg-white px-4 py-2.5 shadow-[0_8px_24px_-6px_rgba(36,134,90,0.5)] animate-[float_6s_ease-in-out_infinite] sm:-right-5">
                  <span className="grid size-7 place-items-center rounded-full bg-green-light text-green">
                    <Leaf className="size-4" aria-hidden />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[13px] font-bold text-navy">Sustainable</p>
                    <p className="text-[11px] text-muted">Tomorrow</p>
                  </div>
                </div>

                {/* CSIR-CMERI card — bottom right */}
                <div className="absolute -bottom-14 -right-12 flex max-w-[16rem] items-start gap-3 rounded-2xl border border-green/40 bg-white p-4 shadow-[0_12px_32px_-8px_rgba(36,134,90,0.5)] animate-[float_6s_ease-in-out_infinite]" style={{ animationDelay: "1.5s" }}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-green-light text-green">
                    <Building2 className="size-[18px]" aria-hidden />
                  </span>
                  <p className="text-[12px] leading-relaxed text-muted">
                    Developed in coordination with{" "}
                    <span className="font-semibold text-navy">CSIR-CMERI</span>, as designated in the
                    company&apos;s technology presentation.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right — Copy, highlights and CTA */}
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-px w-8 bg-green" aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-green">
                  Company Introduction
                </span>
              </div>

              <h2 className="mt-4 text-[34px] font-bold leading-[1.1] tracking-tight text-navy sm:text-[40px] lg:text-[44px]">
                Engineering the Future of{" "}
                <span className="text-green">Waste-to-Value</span> Technology.
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/80">
                <p>
                  The name is a signal to us of the massless unit — positively charged particles. The
                  name resembles the electron, as in electronics, but of an opposite charge.
                </p>
                <p>
                  Incorporated on September 17, 2015, the company is a private company based in
                  Kolkata, West Bengal. It is backed by its founder, Mr. Shyama Prasad Manna — a
                  B.Tech (Hons) from IIT Kharagpur (1985) — with the idea of developing innovative
                  products in the field of New and Renewable Energy for domestic and industrial use,
                  while simultaneously running conventional projects.
                </p>
                <p>
                  A waste-to-energy (WTE) company typically focuses on converting various forms of
                  waste — including municipal solid waste, industrial waste and agricultural residues
                  — into useful energy sources such as electricity, heat or fuels, contributing to
                  renewable energy production. These companies aim to provide sustainable solutions to
                  waste management by reducing landfill use.
                </p>
                <p>
                  <span className="font-semibold text-navy">Plasma Gasification:</span>{" "}
                  high-temperature technology for converting waste into syngas without direct
                  combustion.
                </p>
              </div>

              <ul className="mt-5 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
                {introHighlights.map(({ label, icon: Icon }) => (
                  <li key={label} className="flex items-center gap-2.5">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-green-light text-green">
                      <Icon className="size-3.5" aria-hidden />
                    </span>
                    <span className="text-[13.5px] font-semibold text-navy">{label}</span>
                  </li>
                ))}
              </ul>

              <Button
                href="/about"
                variant="secondary"
                size="lg"
                className="mt-8 rounded-full bg-navy text-white shadow-[0_8px_30px_rgba(36,134,90,0.45)] ring-1 ring-green/40 hover:bg-navy-dark"
                icon={<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
              >
                More About Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Company Highlights */}
      <StatsBand />

      {/* SECTION 4 — Feedstock Flexibility */}
      <FeedstockCategories />

      {/* SECTION 7 — Technology Comparison */}
      <ComparisonSection />

      {/* SECTION 13 — Research & Institutional Partners */}
      <InstitutionsShowcase />

      {/* SECTIONS 16 & 17 — Case Studies */}
      <CaseStudies />

      {/* SECTION 21 — FAQ */}
      <section id="faq" className="scroll-mt-28 bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="FAQ"
                title="Frequently Asked Questions"
                description="Common questions about plasma gasification, feedstock flexibility, outputs and project engagement."
              />
              <div className="mt-6 overflow-hidden rounded-2xl border border-line shadow-[0_20px_60px_-12px_rgba(36,134,90,0.35)]">
                <div className="aspect-[4/3]">
                  <Img src="/images/hero2.png" alt="Plasma gasification facility" />
                </div>
              </div>
              <div className="mt-6 rounded-xl border border-line bg-page p-5">
                <p className="text-[13px] leading-relaxed text-muted">
                  Still have a question about your waste stream or project requirements?
                </p>
                <Link
                  href="/contact#enquiry"
                  className="group mt-3 inline-flex items-center gap-2 text-[13.5px] font-semibold text-green hover:text-navy"
                >
                  Talk to our team
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </div>
            <Accordion items={faqs} />
          </div>
        </Container>
      </section>

      {/* SECTION 22 — Final CTA */}
      <CTASection
        title="Transform Your Waste Challenges into Resource Opportunities."
        text="Connect with our team to discuss plasma gasification technology, industrial applications, plant requirements and potential waste-to-value opportunities."
        buttonLabel="Talk to Our Team"
        buttonHref="/contact#enquiry"
        secondaryLabel="Explore Our Technology"
        secondaryHref="/technology"
      />

      {/* SECTION 23 — Contact & Enquiry */}
      <ContactSection />
    </>
  );
}
