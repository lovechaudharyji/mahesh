import { Gem, GitBranch, Layers, Network, Recycle, Wind } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const valorizationPrinciples = [
  {
    icon: Recycle,
    title: "Resource Recovery over Disposal",
    text: "The technology aims to shift waste management from conventional disposal towards resource valorization and circular economy applications.",
  },
  {
    icon: Layers,
    title: "Minimal Pre-Sorting",
    text: "Plasma gasification is described as handling waste with minimal pre-sorting, in contrast with incineration approaches that often require extensive pre-sorting.",
  },
  {
    icon: Gem,
    title: "Inert, Reusable Residue",
    text: "Molten slag is quenched and recovered as an inert, glass-like by-product prepared for potential reuse.",
  },
  {
    icon: Wind,
    title: "Syngas as the Primary Product",
    text: "Syngas — a hydrogen and carbon-monoxide rich gas — is the primary product of the process.",
  },
  {
    icon: GitBranch,
    title: "Downstream Product Pathways",
    text: "Depending on configuration, syngas can be routed towards hydrogen, power, synthetic fuels and chemicals.",
  },
  {
    icon: Network,
    title: "Integrated Single-Stream Value Chain",
    text: "One connected system from intake to recovery, built around waste conversion, syngas generation and energy recovery.",
  },
];

export function WasteValorizationApproach() {
  return (
    <section id="approach" className="scroll-mt-28 bg-page py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Our Approach"
              title="Our Approach to Waste Valorization."
              description="Principles that describe how the platform is positioned to move waste streams towards usable resources."
            />
            <div className="mt-6 rounded-xl border border-line bg-white p-5">
              <p className="flex items-start gap-3 text-[12.5px] leading-relaxed text-muted">
                <Recycle className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                These principles are drawn from the company&apos;s stated engineering approach and
                technology presentation.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {valorizationPrinciples.map((principle, i) => (
              <Reveal key={principle.title} delay={(i % 2) * 80}>
                <div className="flex h-full flex-col rounded-xl border border-line bg-white p-5 shadow-sm">
                  <span className="grid size-10 place-items-center rounded-lg bg-green-light text-green">
                    <principle.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-[14.5px] font-bold text-navy">{principle.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    {principle.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
