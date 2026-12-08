import { ArrowRight, Lightbulb, Target, TrendingUp } from "lucide-react";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudies } from "@/content/projects";
import { img, imgAlt } from "@/content/images";

const parts = [
  { key: "challenge" as const, label: "Challenge", Icon: Target },
  { key: "solution" as const, label: "Solution", Icon: Lightbulb },
  { key: "outcome" as const, label: "Outcome", Icon: TrendingUp },
];

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-green-light via-white to-green-light py-20 sm:py-24"
    >
      {/* Green glow spots */}
      <div className="pointer-events-none absolute left-[12%] top-24 size-72 rounded-full bg-green/35 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute right-[8%] top-1/3 size-80 rounded-full bg-green/30 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute left-1/4 top-1/2 size-64 rounded-full bg-green-2/35 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 size-72 rounded-full bg-green/30 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute left-[6%] bottom-10 size-80 rounded-full bg-green-2/30 blur-3xl" aria-hidden />

      <div className="relative z-10 px-14 sm:px-24 lg:px-28">
        <SectionHeading
          eyebrow="Case Studies"
          align="center"
          className="max-w-none lg:[&_h2]:whitespace-nowrap"
          title={
            <>
              Applied Engineering, <span className="text-green">Documented</span> Outcomes
            </>
          }
          description="Selected implementations described in the company's technology presentation, presented as Challenge → Solution → Outcome."
        />

        <div className="mt-14 space-y-16 lg:space-y-20">
          {caseStudies.map((study, i) => (
            <Reveal key={study.id}>
              <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-green">
                    {study.client}
                  </p>
                  <h3 className="mt-3 text-2xl leading-tight font-bold text-navy sm:text-3xl">
                    {study.headline}
                  </h3>
                  <dl className="mt-8 space-y-6">
                    {parts.map(({ key, label, Icon }) => (
                      <div key={key} className="flex gap-4">
                        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-navy text-green-2">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <div>
                          <dt className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
                            {label}
                          </dt>
                          <dd className="mt-1 text-[14px] leading-relaxed text-ink">{study[key]}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                  <a
                    href="/contact#enquiry"
                    className="group mt-8 inline-flex items-center gap-2 text-[13.5px] font-semibold text-green hover:text-navy"
                  >
                    Explore project opportunities
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </a>
                </div>

                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="overflow-hidden rounded-2xl border border-green/30 shadow-[0_0_45px_-8px_rgba(36,134,90,0.55)]">
                    <div className="aspect-[4/3]">
                      <Img src={img(study.imageKey)} alt={imgAlt(study.imageKey)} />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
