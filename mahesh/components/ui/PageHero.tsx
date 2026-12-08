import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/SectionHeading";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy pt-28 pb-14 sm:pt-32 sm:pb-16">
      <div className="absolute inset-0 bg-grid-dark opacity-70" aria-hidden />
      <div
        className="absolute -top-24 -right-24 size-96 rounded-full bg-green/20 blur-3xl"
        aria-hidden
      />
      <Container className="relative">
        <Breadcrumbs items={breadcrumbs} tone="light" />
        <div className="mt-6 max-w-3xl">
          {eyebrow && <Eyebrow tone="light">{eyebrow}</Eyebrow>}
          <h1 className="mt-4 text-3xl leading-[1.1] font-bold text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">{description}</p>
          )}
        </div>
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}
