import type { Metadata } from "next";
import { Building2, FileText, MapPin, Ruler } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { ContactSection } from "@/components/sections/ContactSection";
import { faqs } from "@/content/faq";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Positronics Innovation to discuss plasma gasification, waste-to-energy, waste-to-hydrogen and waste-to-value projects. Share your waste stream, volumes and site requirements.",
  alternates: { canonical: "/contact" },
};

const preparationItems = [
  {
    icon: FileText,
    title: "Waste type and composition",
    text: "Describe the waste stream or streams you need to process, whether municipal, industrial, medical, agricultural or hazardous.",
  },
  {
    icon: Ruler,
    title: "Expected volumes",
    text: "Estimated daily or hourly quantities help scope a suitable plant configuration and capacity.",
  },
  {
    icon: Building2,
    title: "Project type and objective",
    text: "Clarify the intended outcome — disposal, electricity generation, hydrogen, syngas, material recovery or a combination.",
  },
  {
    icon: MapPin,
    title: "Location and site conditions",
    text: "Site location and any space, utility or infrastructure constraints inform the system design discussion.",
  },
];

export default function ContactPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHero
        eyebrow="Contact"
        title="Talk to Our Team"
        description="Discuss plasma gasification technology, industrial applications, plant requirements and potential waste-to-value opportunities with the Positronics Innovation team."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      {/* Preparation guidance */}
      <section className="scroll-mt-28 bg-page py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Before You Reach Out"
            title="What Helps Us Respond Effectively."
            description="A few details about your waste stream and project objective help the team evaluate technical fit and configure the discussion."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {preparationItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm">
                  <span className="grid size-11 place-items-center rounded-xl bg-green-light text-green">
                    <item.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-[15px] font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact details + enquiry form */}
      <ContactSection />

      {/* FAQ */}
      <section id="faq" className="scroll-mt-28 bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Frequently Asked Questions"
                title="Answers to Common Technical Questions."
                description="Common questions about plasma gasification, feedstock flexibility, syngas and downstream applications."
              />
            </div>
            <div>
              <Accordion items={faqs} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
