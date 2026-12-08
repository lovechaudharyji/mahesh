import type { Metadata } from "next";
import { ArrowRight, Biohazard, Factory, Flame, Recycle, Sprout } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { CTASection } from "@/components/ui/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";
import { applications } from "@/content/applications";
import { wasteCategories, feedstockFlexibility } from "@/content/waste";
import { img, imgAlt } from "@/content/images";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "Explore the waste streams Positronics plasma gasification is designed to process — municipal, industrial, medical, agricultural and hazardous waste — with minimal pre-sorting requirements.",
  alternates: { canonical: "/applications" },
};

const applicationIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "municipal-waste": Recycle,
  "industrial-waste": Factory,
  "medical-waste": Biohazard,
  "agricultural-waste": Sprout,
  "hazardous-waste": Flame,
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Applications"
        title="Waste Streams We Process"
        description="Plasma gasification is designed to handle diverse and difficult waste streams — from municipal and industrial waste to medical, agricultural and hazardous materials — with minimal pre-sorting requirements."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Applications" }]}
      >
        <div className="flex flex-wrap gap-2.5">
          {applications.map((application) => (
            <a
              key={application.id}
              href={`#${application.id}`}
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[12.5px] font-medium text-white/80 transition-colors hover:border-white hover:bg-white/10 hover:text-white"
            >
              {application.name}
            </a>
          ))}
        </div>
      </PageHero>

      {applications.map((application, i) => {
        const Icon = applicationIcons[application.id] ?? Recycle;
        const onWhite = i % 2 === 0;
        const num = String(i + 1).padStart(2, "0");

        const media = (
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-line shadow-lg">
              <div className="aspect-[4/3]">
                <Img src={img(application.imageKey)} alt={imgAlt(application.imageKey)} />
              </div>
            </div>
            <span className="absolute top-4 left-4 grid h-9 min-w-9 place-items-center rounded-full bg-navy/90 px-3 font-heading text-[13px] font-bold text-white">
              {num}
            </span>
          </div>
        );

        const content = (
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-green-2">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
                Application {num}
              </span>
            </div>
            <h2 className="mt-5 text-2xl leading-tight font-bold text-navy sm:text-3xl">
              {application.name}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              {application.summary}
            </p>
            <p className="mt-7 text-[12px] font-semibold uppercase tracking-[0.18em] text-green">
              Typical Streams
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {application.streams.map((stream) => (
                <li
                  key={stream}
                  className={cn(
                    "rounded-full border border-line px-3.5 py-1.5 text-[12.5px] font-medium text-ink",
                    onWhite ? "bg-page" : "bg-white",
                  )}
                >
                  {stream}
                </li>
              ))}
            </ul>
          </div>
        );

        return (
          <section
            key={application.id}
            id={application.id}
            className={cn("scroll-mt-28 py-20 sm:py-24", onWhite ? "bg-white" : "bg-page")}
          >
            <Container>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                {onWhite ? (
                  <>
                    <Reveal>{media}</Reveal>
                    <Reveal delay={80}>{content}</Reveal>
                  </>
                ) : (
                  <>
                    <Reveal delay={80}>{content}</Reveal>
                    <Reveal>{media}</Reveal>
                  </>
                )}
              </div>
            </Container>
          </section>
        );
      })}

      {/* Feedstock Flexibility — condensed overview */}
      <section id="feedstock-flexibility" className="scroll-mt-28 bg-page py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Feedstock Flexibility"
              title={feedstockFlexibility.headline}
              description={feedstockFlexibility.supporting}
              className="lg:max-w-2xl"
            />
            <Button
              href={feedstockFlexibility.cta.href}
              size="lg"
              className="shrink-0"
              icon={<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
            >
              {feedstockFlexibility.cta.label}
            </Button>
          </div>

          <div className="mt-12 space-y-4">
            {wasteCategories.map((category, i) => (
              <Reveal key={category.id} delay={i * 70}>
                <div className="grid gap-6 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-7 lg:grid-cols-[minmax(0,0.85fr)_1.15fr] lg:gap-10">
                  <div>
                    <span className="inline-flex items-center rounded-full border border-green/25 bg-green-light px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-green">
                      {category.tag}
                    </span>
                    <h3 className="mt-4 text-lg leading-tight font-bold text-navy">
                      {category.label}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{category.summary}</p>
                  </div>
                  <ul className="flex flex-wrap content-start gap-2 lg:border-l lg:border-line lg:pl-10">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-line bg-page px-2.5 py-1 text-[12px] font-medium text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Discuss an Industrial Application"
        text="Speak with our team about your specific waste stream, expected volumes and site conditions to evaluate the technical fit."
        buttonLabel="Discuss an Industrial Application"
        buttonHref="/contact#enquiry"
      />

      <ContactSection />
    </>
  );
}
