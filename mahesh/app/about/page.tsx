import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { InstitutionsShowcase } from "@/components/sections/Credentials";
import { ContactSection } from "@/components/sections/ContactSection";
import { CompanyOverview } from "@/components/about/CompanyOverview";
import { TechnologyVision } from "@/components/about/TechnologyVision";
import { PlasmaFocus } from "@/components/about/PlasmaFocus";
import { ImplementationExperience } from "@/components/about/ImplementationExperience";
import { WasteValorizationApproach } from "@/components/about/WasteValorizationApproach";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Positronics Innovation Pvt. Ltd. is an industrial technology company advancing plasma gasification and waste-to-value solutions that convert difficult waste streams into energy, syngas and reusable resources.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Building Technology for a Resource-Efficient Future."
        description="Positronics Innovation Pvt. Ltd. is positioned around advanced industrial technology and waste-to-value solutions, converting difficult waste streams into energy, syngas and reusable resources."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company Overview */}
      <CompanyOverview />

      {/* Our Technology Vision */}
      <TechnologyVision />

      {/* Plasma Gasification Focus */}
      <PlasmaFocus />

      {/* Research & Institutional Collaboration */}
      <InstitutionsShowcase />

      {/* Industrial Implementation Experience */}
      <ImplementationExperience />

      {/* Our Approach to Waste Valorization */}
      <WasteValorizationApproach />

      {/* Contact & Enquiry */}
      <ContactSection />
    </>
  );
}
