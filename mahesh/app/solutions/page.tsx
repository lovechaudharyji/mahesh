import type { Metadata } from "next";
import { ArrowRight, Check, Factory, Flame, ListOrdered, Sparkles, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { CTASection } from "@/components/ui/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";
import { solutions } from "@/content/solutions";
import { img, imgAlt } from "@/content/images";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Positronics plasma gasification solutions — waste-to-electricity, waste-to-hydrogen, syngas generation, industrial waste processing, downstream product recovery and integrated waste-to-value facilities.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Waste-to-Value Solutions"
        description="From waste-to-electricity and waste-to-hydrogen to syngas generation, industrial waste processing and downstream product recovery — configurable pathways built on the Positronics Plasma Energy System."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
      />

      {solutions.map((solution, index) => {
        const reversed = index % 2 === 1;
        const cardBg = reversed ? "bg-white" : "bg-page";
        const step = String(index + 1).padStart(2, "0");

        return (
          <section
            key={solution.id}
            id={solution.id}
            className={cn("scroll-mt-28 py-20 sm:py-24", reversed ? "bg-page" : "bg-white")}
          >
            <Container>
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn("relative", reversed && "lg:order-2")}>
                  <div className="overflow-hidden rounded-2xl border border-line shadow-lg">
                    <div className="aspect-[4/3]">
                      <Img src={img(solution.imageKey)} alt={imgAlt(solution.imageKey)} />
                    </div>
                  </div>
                </Reveal>

                <div className={cn(reversed && "lg:order-1")}>
                  <SectionHeading
                    eyebrow={`Solution ${step}`}
                    title={solution.name}
                    description={solution.summary}
                  />

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className={cn("rounded-xl border border-line p-5 shadow-sm", cardBg)}>
                      <div className="flex items-center gap-2">
                        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-green-light text-green">
                          <Target className="size-4" aria-hidden />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                          Problem
                        </span>
                      </div>
                      <p className="mt-3 text-[13px] leading-relaxed text-muted">{solution.problem}</p>
                    </div>

                    <div className={cn("rounded-xl border border-line p-5 shadow-sm", cardBg)}>
                      <div className="flex items-center gap-2">
                        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-green-light text-green">
                          <Flame className="size-4" aria-hidden />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                          Technology
                        </span>
                      </div>
                      <p className="mt-3 text-[13px] leading-relaxed text-muted">{solution.technology}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 grid gap-6 lg:grid-cols-3">
                <Reveal className="h-full">
                  <div className={cn("h-full rounded-xl border border-line p-6 shadow-sm", cardBg)}>
                    <div className="flex items-center gap-2">
                      <ListOrdered className="size-4 text-green" aria-hidden />
                      <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-green">
                        Process
                      </h3>
                    </div>
                    <ol className="mt-4 space-y-2.5">
                      {solution.process.map((item, i) => (
                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-ink">
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-green-light text-[11px] font-bold text-green">
                            {i + 1}
                          </span>
                          {item}
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>

                <Reveal delay={70} className="h-full">
                  <div className={cn("h-full rounded-xl border border-line p-6 shadow-sm", cardBg)}>
                    <div className="flex items-center gap-2">
                      <Factory className="size-4 text-green" aria-hidden />
                      <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-green">
                        Potential Applications
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {solution.applications.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-ink">
                          <Check className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={140} className="h-full">
                  <div className={cn("h-full rounded-xl border border-line p-6 shadow-sm", cardBg)}>
                    <div className="flex items-center gap-2">
                      <Sparkles className="size-4 text-green" aria-hidden />
                      <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-green">
                        Technical Highlights
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {solution.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-ink">
                          <Check className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>

              <div className="mt-10">
                <Button
                  href={solution.cta.href}
                  icon={<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
                >
                  {solution.cta.label}
                </Button>
              </div>
            </Container>
          </section>
        );
      })}

      <CTASection
        title="Transform Your Waste Challenges into Resource Opportunities."
        text="Connect with our team to discuss plasma gasification technology, industrial applications, plant requirements and potential waste-to-value opportunities."
        buttonLabel="Talk to Our Team"
        buttonHref="/contact#enquiry"
      />

      <ContactSection />
    </>
  );
}
