import { Atom, Flame, Gem, Recycle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { plasmaFundamentals, plasmaGasification } from "@/content/technology";

const outputIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Syngas (H₂ + CO)": Atom,
  "Vitrified Slag": Gem,
  "Recyclable Metals": Recycle,
};

export function PlasmaFocus() {
  return (
    <section id="plasma-focus" className="scroll-mt-28 bg-page py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Plasma Gasification Focus"
          title={plasmaGasification.headline}
          description={plasmaGasification.description}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <h3 className="text-[15px] font-bold text-navy">Plasma — the fourth state of matter</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                {plasmaFundamentals.intro}
              </p>
              <ol className="mt-6 space-y-3">
                {plasmaFundamentals.states.map((state, i) => (
                  <li
                    key={state.name}
                    className="flex items-center gap-4 rounded-xl border border-line bg-white px-4 py-3"
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-lg text-[12px] font-bold ${
                        i === plasmaFundamentals.states.length - 1
                          ? "bg-green text-white"
                          : "bg-page text-navy"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13.5px] font-semibold text-navy">
                        {state.name}
                      </span>
                      <span className="block text-[12px] text-muted">{state.note}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <div className="rounded-2xl border border-green/30 bg-green-light/60 px-6 py-5">
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-green">
                  <Flame className="size-3.5" aria-hidden />
                  Plasma torch temperature range
                </span>
                <span className="mt-2 block font-heading text-3xl font-extrabold text-navy">
                  {plasmaGasification.temperature.min} – {plasmaGasification.temperature.max}
                </span>
                <span className="mt-1 block text-[11.5px] text-muted">
                  {plasmaGasification.temperature.label}
                </span>
              </div>

              <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
                Main outputs
              </p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {plasmaGasification.outputs.map((output) => {
                  const Icon = outputIcons[output] ?? Atom;
                  return (
                    <li
                      key={output}
                      className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-navy"
                    >
                      <Icon className="size-4 text-green" aria-hidden />
                      {output}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {plasmaGasification.mechanisms.map((mechanism, i) => (
              <div key={mechanism.title} className="flex gap-4 border-t border-line pt-5">
                <span className="font-heading text-sm font-extrabold text-green/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-[13.5px] font-bold text-navy">{mechanism.title}</span>
                  <span className="mt-1 block text-[12.5px] leading-relaxed text-muted">
                    {mechanism.text}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
