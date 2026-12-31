import type { Metadata } from "next";
import { CTASection } from "@/components/ui/CTASection";
import { PlasmaStates } from "@/components/diagrams/PlasmaStates";
import { PpesSection } from "@/components/sections/PpesSection";
import { PlasmaGasificationSection } from "@/components/sections/PlasmaGasificationSection";
import { PlasmaTorchSection } from "@/components/sections/PlasmaTorchSection";
import { ProcessFlowSection } from "@/components/sections/ProcessFlowSection";
import { FeedstockCategories } from "@/components/sections/FeedstockCategories";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Explore Positronics plasma gasification technology: plasma fundamentals, the Plasma Energy System (PPES), process flow, syngas conditioning, energy conversion, system architecture, performance data and technology comparison.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyPage() {
  return (
    <>
      {/* 1 — Plasma Fundamentals */}
      <PlasmaStates />

      {/* 2 — Plasma Energy System (PPES) */}
      <PpesSection />

      {/* 3 — Plasma Gasification */}
      <PlasmaGasificationSection />

      {/* 4 — Plasma Torch Technology */}
      <PlasmaTorchSection />

      {/* 5 — Feedstock Flexibility */}
      <FeedstockCategories />

      {/* 6 — Process Flow */}
      <ProcessFlowSection />

      {/* 7 — Technology Comparison */}
      <ComparisonSection />

      {/* 13 — Technical Enquiry */}
      <CTASection
        title="Have a Technical Question About Plasma Gasification?"
        text="Share your waste stream, feedstock analysis or plant requirements — our team can discuss the technical fit for your project."
        buttonLabel="Talk to Our Team"
        buttonHref="/contact#enquiry"
      />
      <ContactSection />
    </>
  );
}
