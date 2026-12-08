import { Droplets, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DataTable } from "@/components/ui/DataTable";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PowerComparisonChart } from "@/components/charts/PowerComparisonChart";
import { SyngasCompositionChart } from "@/components/charts/SyngasCompositionChart";
import { performanceMetrics, syngasComposition } from "@/content/performance";

export function PerformanceDashboard() {
  const maxWater = Math.max(
    ...performanceMetrics.rows.map((r) => Number.parseInt(r.water, 10) || 0),
  );

  return (
    <section id="performance" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Performance & Technical Data"
          title={performanceMetrics.headline}
          description={performanceMetrics.unitNote}
        />

        <div className="mt-10">
          <DataTable
            caption="Performance metrics per 1 TPD material feed"
            headerTone="navy"
            columns={performanceMetrics.columns}
            rows={performanceMetrics.rows.map((r) => [
              r.feedstock,
              r.total.toLocaleString("en-IN"),
              r.required.toLocaleString("en-IN"),
              <span key="net" className="font-semibold text-green">
                {r.net.toLocaleString("en-IN")}
              </span>,
              r.water,
            ])}
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12.5px] text-muted">{performanceMetrics.qualification}</p>
          <p className="max-w-xl text-[12px] leading-relaxed text-muted">{performanceMetrics.powerUnitNote}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <PowerComparisonChart className="h-full" />
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col rounded-xl border border-line bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center gap-2.5">
                <Droplets className="size-5 text-green" aria-hidden />
                <h3 className="text-[15px] font-bold text-navy">Water Requirement per Day</h3>
              </div>
              <div className="space-y-5">
                {performanceMetrics.rows.map((row) => {
                  const litres = Number.parseInt(row.water, 10) || 0;
                  return (
                    <div key={row.feedstock}>
                      <div className="mb-2 flex items-baseline justify-between gap-4">
                        <span className="text-[13.5px] font-semibold text-navy">{row.feedstock}</span>
                        <span className="text-[12.5px] font-semibold text-green">{row.water}</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-page">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-green-2 to-green"
                          style={{ width: `${(litres / maxWater) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-6 flex items-start gap-2 border-t border-line pt-4 text-[12px] leading-relaxed text-muted">
                <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                Water figures preserved exactly as presented. Actual requirements depend on feedstock
                analysis and plant configuration.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function SyngasSection() {
  return (
    <section id="syngas" className="scroll-mt-28 bg-page py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Syngas Data"
          title={syngasComposition.headline}
          description="Gas generation and H₂ / CO composition across feedstock types, preserved exactly as presented in the company's technology documentation."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <DataTable
              caption="Syngas generation and composition by feedstock"
              headerTone="green"
              columns={syngasComposition.columns}
              rows={syngasComposition.rows.map((r) => [
                r.feedstock,
                r.gas,
                `${r.h2}%`,
                `${r.co}%`,
                r.water,
              ])}
            />
          </Reveal>
          <Reveal delay={120}>
            <SyngasCompositionChart className="h-full" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
