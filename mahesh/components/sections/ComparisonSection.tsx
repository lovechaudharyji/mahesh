import { Check, Minus, Wind } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { comparison, emissions } from "@/content/technology";

export function ComparisonSection() {
  return (
    <section id="comparison" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="px-14 sm:px-24 lg:px-28">
        <SectionHeading eyebrow="Technology Comparison" title={comparison.headline} align="center" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-line shadow-sm">
              <div className="grid grid-cols-[1fr_1.1fr_1fr] bg-navy text-white">
                <div className="px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60 sm:px-6">
                  Criteria
                </div>
                <div className="bg-green px-4 py-4 text-[12px] font-bold sm:px-6">Plasma Gasification</div>
                <div className="px-4 py-4 text-[12px] font-bold sm:px-6">Incineration</div>
              </div>
              <div className="divide-y divide-line">
                {comparison.criteria.map((row) => (
                  <div key={row.criterion} className="grid grid-cols-[1fr_1.1fr_1fr] items-stretch">
                    <div className="flex items-center px-4 py-5 text-[13px] font-semibold text-navy sm:px-6">
                      {row.criterion}
                    </div>
                    <div className="flex items-start gap-2.5 bg-green-light/50 px-4 py-5 text-[13px] leading-relaxed text-ink sm:px-6">
                      <Check className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                      <span>{row.plasma}</span>
                    </div>
                    <div className="flex items-start gap-2.5 px-4 py-5 text-[13px] leading-relaxed text-muted sm:px-6">
                      <Minus className="mt-0.5 size-4 shrink-0 text-muted/60" aria-hidden />
                      <span>{row.incineration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-blue-light/60 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-navy text-green-2">
                  <Wind className="size-5" aria-hidden />
                </span>
                <h3 className="text-lg font-bold text-navy">Emissions Reference</h3>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">{emissions.note}</p>

              <dl className="mt-5 divide-y divide-line/80">
                {emissions.rows.map((row) => (
                  <div key={row.pollutant} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-[13px] font-medium text-ink">{row.pollutant}</dt>
                    <dd className="shrink-0 text-[13px] font-bold text-green">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-auto border-t border-line pt-4 text-[11.5px] leading-relaxed text-muted">
                {emissions.sourceLabel}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
