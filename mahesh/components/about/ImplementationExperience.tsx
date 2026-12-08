import { Factory } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DataTable } from "@/components/ui/DataTable";
import { coalProducerGas, plasmaProjects } from "@/content/projects";

const industrialProjects = plasmaProjects.filter((project) => project.category === "Industrial");

export function ImplementationExperience() {
  return (
    <section id="implementation" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Industrial Implementation Experience"
          title="Delivered Across Industry and Institutions."
          description="Commissioned plasma implementations and gasification experience across industrial sectors, as described in the company's presentation."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <Reveal>
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
                Plasma Gasification Implementations
              </h3>
              <div className="mt-5">
                <DataTable
                  columns={["Client", "Capacity", "Application"]}
                  rows={industrialProjects.map((project) => [
                    project.client,
                    project.capacity,
                    project.purpose,
                  ])}
                  caption="Named industrial plasma gasification implementations"
                />
              </div>
              <p className="mt-5 text-[12px] leading-relaxed text-muted">
                Named references and capacities are as listed in the company&apos;s presentation.
                Additional capacities or descriptions are not inferred beyond what is stated.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-2xl border border-line bg-page p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
                <Factory className="size-4 text-green" aria-hidden />
                Coal Producer Gas Experience
              </h3>
              <p className="mt-4 text-[13.5px] leading-relaxed text-ink">
                {coalProducerGas.intro}
              </p>

              <div className="mt-6 rounded-xl border border-line bg-white px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Stated capacity range
                </p>
                <p className="mt-1.5 font-heading text-2xl font-extrabold text-navy">
                  {coalProducerGas.capacityRange}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {coalProducerGas.sectors.map((sector) => (
                    <span
                      key={sector}
                      className="inline-flex items-center rounded-md border border-line bg-page px-2.5 py-1 text-[12px] font-medium text-ink"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {coalProducerGas.references.map((reference) => (
                  <li
                    key={reference}
                    className="flex items-start gap-2 text-[12.5px] leading-snug text-ink"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-green" aria-hidden />
                    {reference}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
