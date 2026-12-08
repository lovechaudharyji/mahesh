import { CheckCircle2, Clock, Globe2, Landmark } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { internationalProjects } from "@/content/projects";
import { cn } from "@/lib/utils";

export function InternationalProjects() {
  return (
    <section id="international" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Large-Scale & International Projects"
          title="Scaling from Industrial Applications to Large-Scale Municipal Projects"
          description="Municipal and international references described in the company's presentation, with completed and under-execution status clearly distinguished."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {internationalProjects.map((project, i) => (
            <Reveal key={project.id} delay={i * 70}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-navy text-green-2">
                    <Globe2 className="size-5" aria-hidden />
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold",
                      project.status === "Completed" ? "bg-green-light text-green" : "bg-amber-100 text-amber-700",
                    )}
                  >
                    {project.status === "Completed" ? (
                      <CheckCircle2 className="size-3.5" aria-hidden />
                    ) : (
                      <Clock className="size-3.5" aria-hidden />
                    )}
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-navy">{project.location}</h3>

                {project.funding && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold text-green">
                    <Landmark className="size-3.5" aria-hidden />
                    {project.funding}
                  </p>
                )}

                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5 text-[13px]">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">Capacity</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{project.capacity}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">Feedstock</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{project.feedstock}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">Purpose</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{project.purpose}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-[12.5px] leading-relaxed text-muted">
          Funding details are shown only where stated in the company&apos;s presentation. No funding
          is attributed to references where it was not provided.
        </p>
      </Container>
    </section>
  );
}
