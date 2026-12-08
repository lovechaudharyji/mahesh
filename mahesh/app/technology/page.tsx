import type { Metadata } from "next";
import { Atom, Cog, Flame, Gem, GitBranch, Recycle, Wind, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { CTASection } from "@/components/ui/CTASection";
import { PlasmaStates } from "@/components/diagrams/PlasmaStates";
import { ProcessFlow } from "@/components/diagrams/ProcessFlow";
import { SystemArchitecture } from "@/components/diagrams/SystemArchitecture";
import { FeedstockCategories } from "@/components/sections/FeedstockCategories";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { PerformanceDashboard, SyngasSection } from "@/components/sections/Performance";
import { ContactSection } from "@/components/sections/ContactSection";
import { plasmaFundamentals, plasmaGasification, architecture, products } from "@/content/technology";
import { img, imgAlt } from "@/content/images";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Explore Positronics plasma gasification technology: plasma fundamentals, the Plasma Energy System (PPES), process flow, syngas conditioning, energy conversion, system architecture, performance data and technology comparison.",
  alternates: { canonical: "/technology" },
};

const outputIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Syngas (H₂ + CO)": Atom,
  "Vitrified Slag": Gem,
  "Recyclable Metals": Recycle,
};

const ppesThemes: {
  title: string;
  text: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    title: "Waste Conversion",
    text: "Diverse and difficult waste streams are converted through ultra-high-temperature plasma processing.",
    icon: Recycle,
  },
  {
    title: "Syngas Generation",
    text: "The process yields a hydrogen (H₂) and carbon-monoxide (CO) rich intermediate gas.",
    icon: Wind,
  },
  {
    title: "Energy Recovery",
    text: "Clean syngas is used for power generation, with electricity generation as the primary application.",
    icon: Zap,
  },
  {
    title: "Downstream Product Pathways",
    text: "Depending on the plant configuration, syngas can be routed towards hydrogen, synthetic fuels and chemicals.",
    icon: GitBranch,
  },
];

const torchMechanism =
  plasmaGasification.mechanisms.find((m) => m.title === "Plasma Torch Technology") ??
  plasmaGasification.mechanisms[0];
const syngasStage =
  architecture.components.find((c) => c.title === "Syngas Conditioning") ??
  architecture.components[2];
const energyStage =
  architecture.components.find((c) => c.title === "Energy Conversion") ??
  architecture.components[3];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        title="Plasma Gasification Technology"
        description="An ultra-high-temperature waste conversion platform that transforms difficult waste streams into syngas, vitrified slag and recyclable metals — designed around the Positronics Plasma Energy System (PPES)."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Technology" }]}
      />

      {/* 1 — Plasma Fundamentals */}
      <section id="plasma" className="scroll-mt-28 bg-page py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Plasma Fundamentals"
            title={plasmaFundamentals.headline}
            description={plasmaFundamentals.intro}
          />
          <Reveal className="mt-10">
            <PlasmaStates />
          </Reveal>
        </Container>
      </section>

      {/* 2 — Plasma Energy System (PPES) */}
      <section id="ppes" className="scroll-mt-28 bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Plasma Energy System (PPES)"
                title={architecture.headline}
                description={architecture.intro}
              />
              <p className="mt-6 text-[14.5px] leading-relaxed text-muted">
                Waste conversion, syngas generation, energy recovery and downstream product pathways
                are designed as one connected system. Depending on the plant configuration, syngas can
                be routed towards energy, hydrogen and a range of downstream products.
              </p>
            </div>

            <div className="relative">
              <div className="absolute top-4 bottom-4 left-[19px] w-px bg-line" aria-hidden />
              <ul className="space-y-7">
                {ppesThemes.map((theme, i) => {
                  const Icon = theme.icon;
                  return (
                    <Reveal key={theme.title} delay={i * 80}>
                      <li className="relative flex gap-5">
                        <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white text-green shadow-sm">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <div className="pt-1">
                          <h3 className="text-[15px] font-bold text-navy">{theme.title}</h3>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{theme.text}</p>
                        </div>
                      </li>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 3 — Plasma Gasification */}
      <section id="plasma-gasification" className="scroll-mt-28 bg-page py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Plasma Gasification"
                title={plasmaGasification.headline}
                description={plasmaGasification.description}
              />

              <div className="mt-8 inline-flex flex-col rounded-2xl border border-green/30 bg-green-light/60 px-6 py-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-green">
                  Plasma torch temperature range
                </span>
                <span className="mt-1 font-heading text-3xl font-extrabold text-navy">
                  {plasmaGasification.temperature.min} – {plasmaGasification.temperature.max}
                </span>
                <span className="mt-1 text-[11.5px] text-muted">
                  {plasmaGasification.temperature.label}
                </span>
              </div>

              <div className="mt-8">
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Main outputs
                </p>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {plasmaGasification.outputs.map((output) => {
                    const Icon = outputIcons[output] ?? Atom;
                    return (
                      <li
                        key={output}
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-navy"
                      >
                        <Icon className="size-4 text-green" aria-hidden />
                        {output}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
                Conversion mechanisms
              </p>
              <ol className="mt-4 divide-y divide-line">
                {plasmaGasification.mechanisms.map((mechanism, i) => (
                  <Reveal key={mechanism.title} delay={i * 60}>
                    <li className="flex gap-4 py-4">
                      <span className="font-heading text-[15px] font-extrabold text-green/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-[14px] font-bold text-navy">{mechanism.title}</h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted">{mechanism.text}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* 4 — Plasma Torch Technology */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-line shadow-lg">
                <div className="aspect-[4/3]">
                  <Img src={img("reactor")} alt={imgAlt("reactor")} />
                </div>
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="Plasma Torch Technology"
                title="Electric-Arc Torches at Ultra-High Temperature."
                description={torchMechanism.text}
              />
              <p className="mt-6 text-[14.5px] leading-relaxed text-muted">
                Electric-arc plasma torches generate an ultra-high-temperature plasma field. Within the
                reactor, waste is broken down at a molecular level rather than simply burned. The
                plasma torch temperature range is stated as {plasmaGasification.temperature.min} –{" "}
                {plasmaGasification.temperature.max} in the company&apos;s presentation.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-page p-5">
                  <span className="grid size-9 place-items-center rounded-lg bg-navy text-green-2">
                    <Flame className="size-4" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-[14px] font-bold text-navy">Ultra-high temperature</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    Electric arc torches generate an ultra-high-temperature plasma field.
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-page p-5">
                  <span className="grid size-9 place-items-center rounded-lg bg-navy text-green-2">
                    <Zap className="size-4" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-[14px] font-bold text-navy">Molecular decomposition</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    Waste is deconstructed at a molecular level rather than simply burned.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5 — Feedstock Flexibility */}
      <FeedstockCategories />

      {/* 6 — Process Flow */}
      <section id="process-flow" className="scroll-mt-28 bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Process Flow"
            title="From Waste Intake to Resource Recovery."
            description="A five-stage process timeline — feed intake, plasma decomposition, gas purification, energy generation and inert by-product recovery."
          />
          <div className="mt-14">
            <ProcessFlow />
          </div>
        </Container>
      </section>

      {/* 7 — Syngas Conditioning */}
      <section className="bg-page py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Syngas Conditioning"
                title="Cleaning and Cooling Raw Syngas."
                description="Raw syngas is cleaned and cooled to remove particulates before it is routed to energy conversion."
              />
              <ul className="mt-8 grid gap-3">
                {syngasStage.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-[14px] font-semibold text-navy shadow-sm"
                  >
                    <span className="grid size-8 place-items-center rounded-lg bg-green-light text-green">
                      <Wind className="size-4" aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-2xl border border-line shadow-lg">
                <div className="aspect-[4/3]">
                  <Img src={img("syngas")} alt={imgAlt("syngas")} />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 8 — Energy Conversion */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-line shadow-lg">
                <div className="aspect-[4/3]">
                  <Img src={img("power")} alt={imgAlt("power")} />
                </div>
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="Energy Conversion"
                title="From Clean Syngas to Power Generation."
                description="Clean syngas is used for power generation. Electricity generation is the primary application of the PPES platform."
              />
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {energyStage.items.map((item, i) => {
                  const Icon = i === 0 ? Cog : Zap;
                  return (
                    <li
                      key={item}
                      className="flex flex-col items-start gap-3 rounded-xl border border-line bg-page p-5"
                    >
                      <span className="grid size-10 place-items-center rounded-lg bg-navy text-green-2">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="text-[14.5px] font-bold text-navy">{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 9 — System Architecture */}
      <section id="architecture" className="scroll-mt-28 bg-page py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="System Architecture"
            title={architecture.headline}
            description={architecture.intro}
          />
          <div className="mt-14">
            <SystemArchitecture />
          </div>
        </Container>
      </section>

      {/* 10 — Performance Data */}
      <PerformanceDashboard />
      <SyngasSection />

      {/* 11 — By-product Recovery */}
      <section className="relative overflow-hidden bg-navy py-20 sm:py-24">
        <div className="absolute inset-0 bg-grid-dark opacity-40" aria-hidden />
        <div
          className="absolute -top-24 -right-24 size-96 rounded-full bg-green/20 blur-3xl"
          aria-hidden
        />
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-xl">
                <div className="aspect-[4/3]">
                  <Img src={img("slag")} alt={imgAlt("slag")} />
                </div>
              </div>
            </Reveal>

            <div>
              <SectionHeading
                tone="light"
                eyebrow="By-product Recovery"
                title="Vitrified Slag and Material Recovery."
                description="Molten slag is quenched, recovered and prepared for potential reuse as an inert, glass-like material."
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {products.coProduct.applications.map((application) => (
                  <li
                    key={application}
                    className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-[13px] leading-snug text-white/85"
                  >
                    <Recycle className="mt-0.5 size-4 shrink-0 text-green-2" aria-hidden />
                    {application}
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-[13px] font-semibold text-white">
                <Gem className="size-4 text-green-2" aria-hidden />
                Featured product: <span className="text-green-2">{products.coProduct.featuredProduct}</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 12 — Technology Comparison */}
      <ComparisonSection />

      {/* 13 — Technical Enquiry */}
      <CTASection
        title="Have a Technical Question About Plasma Gasification?"
        text="Share your waste stream, feedstock analysis or plant requirements — our team can discuss the technical fit for your project."
        buttonLabel="Talk to Our Team"
        buttonHref="/contact#enquiry"
      />
      <ContactSection />
    </>
  );
}
