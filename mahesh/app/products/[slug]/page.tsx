import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Recycle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { ALL_PRODUCTS, getProduct } from "@/content/catalog";

export function generateStaticParams() {
  return ALL_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default async function ProductDetailPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <>
      {/* Overview */}
      <section className="bg-page pt-28 pb-20 sm:pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <Reveal>
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lg">
                  <div className="aspect-[4/3]">
                    <Img src={product.image} alt={product.name} />
                  </div>
                </div>
                {product.gallery.length > 1 && (
                  <div className="grid grid-cols-3 gap-4">
                    {product.gallery.slice(0, 3).map((source, i) => (
                      <div
                        key={`${source}-${i}`}
                        className="overflow-hidden rounded-xl border border-line bg-white"
                      >
                        <div className="aspect-[4/3]">
                          <Img src={source} alt={`${product.name} — view ${i + 1}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="Overview"
                title={`${product.name} — ${product.tag}`}
                description={product.body[0]}
              />

              {product.body.slice(1).map((paragraph) => (
                <p key={paragraph} className="mt-4 text-[14.5px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}

              {product.bullets.length > 0 && (
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {product.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 rounded-lg border border-line bg-white px-4 py-3 text-[13px] leading-snug text-ink shadow-sm"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

            </div>
          </div>

          <div
            className={cn(
              "mt-12 grid gap-8",
              product.tables.length > 0
                ? "lg:grid-cols-[1.7fr_1fr] lg:gap-12"
                : "lg:max-w-[520px]",
            )}
          >
            {product.tables.length > 0 && (
              <div>
                {product.tables.map((table, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
                  >
                    <div className="flex items-center gap-3 border-b border-line bg-green-light/60 px-6 py-4">
                      <span className="h-[2px] w-6 bg-green" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-green">
                        Specifications
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[560px] border-collapse text-left">
                        <thead>
                          <tr className="border-b border-line">
                            {table.columns.map((col) => (
                              <th
                                key={col}
                                scope="col"
                                className="px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap text-navy"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                          {table.rows.map((row, r) => (
                            <tr key={r} className="transition-colors hover:bg-green-light/30">
                              {row.map((cell, c) => (
                                <td
                                  key={c}
                                  className={cn(
                                    "px-6 py-4 align-top text-[13.5px]",
                                    c === 0 ? "font-bold text-navy" : "font-normal text-muted",
                                  )}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
                <p className="mt-5 text-[13px] leading-relaxed text-muted">
                  Figures are indicative and drawn from the company&apos;s technology presentation.
                  Final specifications are confirmed against your feedstock and plant configuration.
                </p>
              </div>
            )}

            <div>
              {product.specs.length > 0 && (
                <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                    >
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {spec.label}
                      </dt>
                      <dd className="text-[14px] font-semibold text-navy sm:text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href="/contact#enquiry"
                  size="lg"
                  icon={<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
                >
                  Discuss this product
                </Button>
                <Button href="/products" variant="outline" size="lg">
                  Back to catalogue
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* By-product note */}
      {product.category === "By-products" && (
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-green/30 bg-green-light/60 px-6 py-6 sm:flex-row sm:items-center sm:gap-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-green">
                <Recycle className="size-5" aria-hidden />
              </span>
              <p className="text-[14px] leading-relaxed text-ink">
                {product.name} is recovered as part of the by-product pathway of the plasma process —
                every output is designed to be diverted from landfill and put back into productive use.
              </p>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
