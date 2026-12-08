import { GitBranch, Layers, Sparkles, Wind } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const visionPillars = [
  {
    icon: Layers,
    title: "Waste Conversion",
    text: "Anchored on the Positronics Plasma Energy System (PPES) — an engineered platform for converting difficult waste streams.",
  },
  {
    icon: Wind,
    title: "Energy & Syngas Recovery",
    text: "Designed around syngas generation and energy recovery as core outputs of the process.",
  },
  {
    icon: GitBranch,
    title: "Downstream Product Pathways",
    text: "Structured to remain open to downstream product pathways rather than a single end use.",
  },
];

export function TechnologyVision() {
  return (
    <section id="vision" className="scroll-mt-28 relative overflow-hidden bg-navy py-20 sm:py-24">
      <div className="absolute inset-0 bg-grid-dark opacity-40" aria-hidden />
      <div
        className="absolute -top-24 -right-24 size-[28rem] rounded-full bg-green/20 blur-3xl"
        aria-hidden
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our Technology Vision"
              title="Positioning Industrial Technology at the Centre of Waste-to-Value."
              tone="light"
            />
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">
              The company&apos;s focus is advanced industrial technology and waste-to-value
              solutions. Rather than treating waste purely as a disposal problem, the platform is
              designed around converting difficult waste streams into energy, syngas and reusable
              resources.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2">
              <Sparkles className="size-4 text-green-2" aria-hidden />
              <span className="text-[12.5px] font-medium text-white/80">
                Same stream. Multiple value pathways.
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {visionPillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 90}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm">
                  <span className="grid size-11 place-items-center rounded-xl bg-green/20 text-green-2">
                    <pillar.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-[15px] font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-white/60">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
