import { ArrowRight, Biohazard, Building2, Sprout } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wasteCategories, feedstockFlexibility } from "@/content/waste";

const localImageMap: Record<string, string> = {
  "hazardous-industrial": "/images/a.png",
  "municipal-bulky": "/images/b.png",
  "agricultural-carbonaceous": "/images/c.png",
};

const localAltMap: Record<string, string> = {
  "hazardous-industrial": "Hazardous and industrial waste handling",
  "municipal-bulky": "Municipal and bulky waste facility",
  "agricultural-carbonaceous": "Agricultural and carbonaceous feedstock",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "hazardous-industrial": Biohazard,
  "municipal-bulky": Building2,
  "agricultural-carbonaceous": Sprout,
};

export function FeedstockCategories() {
  return (
    <section className="bg-page py-20 sm:py-24">
      <div className="px-5 sm:px-24 lg:px-28">
        <SectionHeading
          eyebrow="Feedstock Flexibility"
          title={
            <span className="sm:whitespace-nowrap">
              One Technology. <span className="text-green">Multiple Waste</span> Streams.
            </span>
          }
          description={feedstockFlexibility.supporting}
          align="center"
        />

        <div className="mt-12 -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {wasteCategories.map((category, i) => {
            const Icon = iconMap[category.id] ?? Biohazard;
            return (
              <Reveal
                key={category.id}
                delay={i * 90}
                className="w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-lg">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Img
                      src={localImageMap[category.id]}
                      alt={localAltMap[category.id]}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0" aria-hidden />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                      {category.tag}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-green text-white shadow-lg">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="inline-flex items-center rounded-full bg-white/95 px-4 py-1.5 text-[13px] font-bold text-navy shadow-lg">
                        {category.label}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[13.5px] leading-relaxed text-muted">{category.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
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
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-green/25 bg-green-light/60 p-6 sm:flex-row sm:p-7">
          <p className="max-w-2xl text-[14.5px] leading-relaxed text-ink">
            Not sure whether your waste stream is suitable? Share its composition and quantity — our
            team will help evaluate the technical fit.
          </p>
          <Button
            href={feedstockFlexibility.cta.href}
            size="lg"
            className="shrink-0"
            icon={<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
          >
            Let&apos;s Evaluate Your Waste Stream
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
