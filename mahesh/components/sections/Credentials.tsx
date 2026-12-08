import { Building2, Factory, GraduationCap, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { institutions, researchIntro } from "@/content/partners";
import { coalProducerGas } from "@/content/projects";

const institutionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  csir: Building2,
  drdo: ShieldCheck,
  "iit-roorkee": GraduationCap,
  "iit-delhi": GraduationCap,
};

export function InstitutionsShowcase() {
  return (
    <section id="research" className="scroll-mt-28 relative overflow-hidden bg-navy py-12 sm:py-14">
      <div className="absolute inset-0 bg-grid-dark opacity-40" aria-hidden />
      <div className="relative px-5 sm:px-24 lg:px-28">
        <SectionHeading
          eyebrow="Research & Institutional Credentials"
          title={<span style={{ color: "#24865A" }}>Vetted by Experts. Driven by Research.</span>}
          description={researchIntro}
          tone="light"
          align="center"
        />

        <div className="mt-8 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {institutions.map((inst, i) => {
            const Icon = institutionIcons[inst.id] ?? Building2;
            return (
              <Reveal
                key={inst.id}
                delay={i * 80}
                className="w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none"
              >
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <span className="grid size-11 place-items-center rounded-xl bg-green/20 text-green-2">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <p className="mt-4 font-heading text-lg font-extrabold tracking-tight text-white">
                    {inst.abbr}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-white/60">{inst.name}</p>
                  <p className="mt-3 border-t border-white/10 pt-3 text-[12px] leading-relaxed text-white/50">
                    {inst.note}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 max-w-3xl text-[12px] leading-relaxed text-white/45">
          Institution names are shown as textual references described in the company&apos;s
          presentation. No institutional logos are used, and no endorsement beyond the described
          engagements is implied.
        </p>
      </div>
    </section>
  );
}

export function CoalGasExperience() {
  return (
    <section id="coal-gas" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="px-5 sm:px-24 lg:px-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Implementation Experience" title={coalProducerGas.headline} />
            <p className="mt-6 text-[15px] leading-relaxed text-muted">{coalProducerGas.intro}</p>

            <div className="mt-8 rounded-2xl border border-line bg-blue-light/60 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Stated capacity range
              </p>
              <p className="mt-2 font-heading text-2xl font-extrabold text-navy">
                {coalProducerGas.capacityRange}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {coalProducerGas.sectors.map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink"
                  >
                    <Factory className="size-3.5 text-green" aria-hidden />
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Reveal delay={100}>
            <div className="rounded-2xl border border-line bg-page p-6 sm:p-8">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
                Named Implementation References
              </h3>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {coalProducerGas.references.map((ref) => (
                  <li key={ref} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-green" aria-hidden />
                    {ref}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-4 text-[12px] leading-relaxed text-muted">
                References as listed in the company&apos;s presentation. Additional capacities or
                project descriptions are not inferred beyond what is stated.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
