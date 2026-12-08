import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { img, imgAlt } from "@/content/images";

const overviewHighlights = [
  "Waste Conversion",
  "Syngas Generation",
  "Energy Recovery",
  "Downstream Product Pathways",
  "Resource Valorization",
  "Circular Economy Applications",
];

export function CompanyOverview() {
  return (
    <section id="overview" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-line shadow-lg">
                <div className="aspect-[4/3.4]">
                  <Img src={img("facility")} alt={imgAlt("facility")} />
                </div>
              </div>
              <div className="absolute -bottom-5 -left-4 hidden max-w-[15rem] rounded-xl border border-line bg-white p-4 shadow-xl sm:block">
                <p className="text-[12px] leading-relaxed text-muted">
                  A modular waste-to-value facility concept, reflecting the{" "}
                  <span className="font-semibold text-navy">PPES</span> architecture described in the
                  company&apos;s presentation.
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Company Overview"
              title="An Industrial Technology Platform for Waste-to-Value."
            />
            <div className="prose-brand mt-6 space-y-4 text-[15px]">
              <p>
                Positronics Innovation Pvt. Ltd. is positioned around advanced industrial technology
                and waste-to-value solutions, converting difficult waste streams into energy, syngas
                and reusable resources.
              </p>
              <p>
                Its technology platform, the Positronics Plasma Energy System (PPES), is designed
                around waste conversion, syngas generation, energy recovery and downstream product
                pathways.
              </p>
              <p>
                The technology aims to shift waste management from conventional disposal towards
                resource valorization and circular economy applications.
              </p>
            </div>

            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {overviewHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium text-ink"
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-green-light text-green">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <Button
              href="/technology"
              variant="outline"
              className="mt-8"
              icon={
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              }
            >
              Explore the Technology
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
