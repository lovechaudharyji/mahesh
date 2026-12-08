import {
  Atom,
  Blocks,
  Factory,
  Flame,
  Gem,
  GitBranch,
  Layers,
  Network,
  Wind,
  Zap,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { advantages } from "@/content/technology";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Flame,
  Wind,
  Zap,
  Atom,
  Gem,
  Blocks,
  Factory,
  GitBranch,
  Network,
};

export function AdvantagesGrid() {
  return (
    <section id="advantages" className="scroll-mt-28 bg-page py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Positronics"
          title="Beyond Waste Disposal. Towards Resource Independence."
          description="Ten capability themes that define the technology platform — grounded in the company's stated engineering approach."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Layers;
            return (
              <Reveal key={item.title} delay={(i % 3) * 70}>
                <div className="group relative h-full overflow-hidden rounded-xl border border-line bg-white p-6 shadow-sm transition-all hover:border-green/40 hover:shadow-md">
                  <span
                    className="pointer-events-none absolute -top-3 right-4 font-heading text-6xl font-extrabold text-navy/[0.05] select-none"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative grid size-11 place-items-center rounded-xl bg-green-light text-green transition-colors group-hover:bg-green group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="relative mt-5 text-[15.5px] font-bold text-navy">{item.title}</h3>
                  <p className="relative mt-2 text-[13.5px] leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
