import { ArrowRight, Beaker, Gem, Recycle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/content/technology";
import { img, imgAlt } from "@/content/images";

export function ProductsEcosystem() {
  const { primary, coProduct, wasteDiversion } = products;

  return (
    <section className="bg-page py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="From Waste to Wealth" title={products.headline} description={products.intro} />

        {/* Primary product — Syngas */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-green text-white">
              <Beaker className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Primary Product
              </p>
              <h3 className="text-xl font-bold text-navy">{primary.name}</h3>
            </div>
          </div>
          <p className="text-[13.5px] text-muted">
            Core composition: <span className="font-semibold text-ink">{primary.composition}</span>
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {primary.pathways.map((pathway, i) => (
            <Reveal key={pathway.group} delay={i * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Img
                    src={img(pathway.imageKey)}
                    alt={imgAlt(pathway.imageKey)}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" aria-hidden />
                  <h4 className="absolute bottom-3 left-4 text-[15px] font-bold text-white">
                    {pathway.group}
                  </h4>
                </div>
                <ul className="flex flex-1 flex-col gap-2 p-4">
                  {pathway.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[13px] text-ink">
                      <ArrowRight className="size-3.5 shrink-0 text-green" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Co-product + diversion */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-navy text-green-2">
                  <Gem className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Co-product
                  </p>
                  <h3 className="text-xl font-bold text-navy">{coProduct.name}</h3>
                </div>
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {coProduct.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-2.5 rounded-lg border border-line bg-page px-4 py-3 text-[13px] leading-snug text-ink"
                  >
                    <Recycle className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                    {app}
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-light px-4 py-2.5 text-[13px] font-semibold text-navy">
                Featured product: <span className="text-green">{coProduct.featuredProduct}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-8">
              <div className="relative overflow-hidden rounded-xl">
                <div className="aspect-[16/10]">
                  <Img src={img("slag")} alt={imgAlt("slag")} />
                </div>
              </div>
              <div className="mt-6">
                <p className="font-heading text-5xl font-extrabold tracking-tight text-green-2 lg:text-6xl">
                  {wasteDiversion.value}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-white/70">{wasteDiversion.label}</p>
                <Button
                  href="/solutions#downstream-products"
                  variant="outlineLight"
                  className="mt-6"
                  icon={<ArrowRight className="size-4" />}
                >
                  Explore Downstream Products
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 text-[12.5px] text-muted">
          Downstream products depend on plant configuration. Not every pathway is produced
          simultaneously by every system.
        </p>
      </Container>
    </section>
  );
}
