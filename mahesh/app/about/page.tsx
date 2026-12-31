import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Img } from "@/components/ui/Img";
import { ContactSection } from "@/components/sections/ContactSection";

type IconName = "leaf" | "recycle" | "zap" | "globe" | "lightbulb" | "shield" | "users" | "arrow";

const iconPaths: Record<IconName, ReactNode> = {
  leaf: (<><path d="M20 4C11 4 5 8 5 15a5 5 0 0 0 5 5c7 0 11-7 10-16Z" /><path d="M4 21c3-6 7-9 13-12" /></>),
  recycle: (<><path d="m7 7 3-4 3 4" /><path d="M10 3h5l3 5" /><path d="m18 8 3 5-5 1" /><path d="m21 13-3 5h-6" /><path d="m12 18-3 4-3-4" /><path d="M9 22H5l-3-5" /><path d="m2 17 3-5 5 2" /><path d="M5 12V7h5" /></>),
  zap: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
  globe: (<><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></>),
  lightbulb: <path d="M9 18h6M10 22h4M8 14a7 7 0 1 1 8 0c-1 1-1 2-1 4h-6c0-2 0-3-1-4Z" />,
  shield: (<><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>),
  users: (<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>),
  arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
};

function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {iconPaths[name]}
    </svg>
  );
}

const values: { icon: IconName; title: string; description: string }[] = [
  { icon: "lightbulb", title: "Innovation", description: "Advancing technology to transform waste into valuable resources." },
  { icon: "leaf", title: "Sustainability", description: "Reducing waste and supporting a more resource-efficient future." },
  { icon: "shield", title: "Integrity", description: "Building trust through responsible practices and transparency." },
  { icon: "users", title: "Collaboration", description: "Working together with industries and communities for lasting impact." },
];

const solutions = [
  "Syngas & Clean Energy",
  "Synthetic Fuels & Chemicals",
  "Vitrified Slag & Recycled Materials",
  "Commercial-Scale Solutions",
];

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Positronics Innovation Pvt. Ltd. is an industrial technology company advancing plasma gasification and waste-to-value solutions that convert difficult waste streams into energy, syngas and reusable resources.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-page text-ink">
      {/* HERO */}
      <section className="relative flex min-h-[590px] items-center overflow-hidden pt-20 pb-14 sm:pt-24 sm:pb-16 lg:min-h-[650px]">
        <div className="absolute inset-0" aria-hidden>
          <Img
            src="/images/about/aboutheroma.png"
            alt="Positronics Innovation"
            priority
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent lg:via-white/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent lg:hidden" />
        </div>

        <div className="relative px-5 sm:px-24 lg:px-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-green">
              <span className="h-px w-6 bg-green" />
              About Us
              <span className="h-px w-6 bg-green" />
            </span>

            <h1 className="mt-6 text-[clamp(2.35rem,5.4vw,4.15rem)] font-bold leading-[1.04] tracking-[-0.035em] text-navy">
              Turning Waste<br />into a{" "}
              <span className="bg-gradient-to-r from-green to-green-2 bg-clip-text text-transparent">
                Cleaner, Greener Tomorrow.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted">
              We are a clean energy and environmental solutions company committed to transforming waste into valuable resources through advanced plasma gasification technology.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a href="#who-we-are" className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-green to-green-2 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-green/20 transition-all hover:-translate-y-1 hover:shadow-xl">
                Our Mission
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <span className="text-sm font-medium text-muted">Engineering a sustainable future</span>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section id="who-we-are" className="px-5 py-20 sm:px-24 lg:px-28 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1.05fr_1.1fr_0.8fr] lg:gap-10">
          <div className="group relative">
            <div className="absolute -left-4 -top-4 h-28 w-28 rounded-tl-[40px] border-l-2 border-t-2 border-green/50" />
            <div className="relative h-[360px] overflow-hidden rounded-[22px] shadow-xl sm:h-[440px]">
              <Img src="/images/recycle.png" alt="Waste recycling and recovery" className="h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/40 to-transparent" />
              <div className="absolute bottom-6 left-6 rounded-xl border border-white/30 bg-white/15 px-5 py-4 text-white shadow-lg backdrop-blur-md">
                <p className="text-xs font-medium uppercase tracking-widest text-white/80">Our Purpose</p>
                <p className="mt-1 text-lg font-bold">Waste into Value</p>
              </div>
            </div>
          </div>
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-green" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-green">Who We Are</span>
            </div>
            <h2 className="font-heading text-[34px] font-bold leading-[1.1] tracking-tight text-navy sm:text-[40px] lg:text-[44px]">A Sustainable Future Through Innovation</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">Positronics Innovation Pvt. Ltd. is focused on developing advanced waste-to-energy solutions that support a circular economy.</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">By converting diverse waste streams into syngas, energy and valuable by-products, our approach aims to create meaningful environmental and industrial value.</p>
            <a href="#our-journey" className="group mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-green to-green-2 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1">
              Learn More
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="space-y-5 border-t border-line pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {[
              { icon: "leaf" as IconName, title: "Clean Energy", desc: "Transforming waste into useful energy." },
              { icon: "recycle" as IconName, title: "Circular Economy", desc: "Recovering value from available resources." },
              { icon: "zap" as IconName, title: "Advanced Technology", desc: "Plasma gasification-based solutions." },
              { icon: "globe" as IconName, title: "A Greener Tomorrow", desc: "Supporting a sustainable environment." },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-light text-green">
                  <Icon name={item.icon} className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-heading text-[14px] font-bold sm:text-[15px] text-navy">{item.title}</h3>
                  <p className="mt-1 text-[12.5px] text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY & SOLUTIONS */}
      <section id="our-journey" className="px-5 pb-20 sm:px-24 lg:px-28 lg:pb-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-14">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-green" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-green">Our Journey</span>
            </div>
            <h2 className="font-heading text-[34px] font-bold leading-[1.1] tracking-tight text-navy sm:text-[40px] lg:text-[44px]">Innovation. Impact.<br />A Cleaner Planet.</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">From a vision to make waste valuable, we are focused on advancing integrated clean energy solutions that help industries and communities move towards more responsible resource management.</p>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {[
                { title: "Our Vision", desc: "A resource-efficient world." },
                { title: "Our Focus", desc: "Clean energy and resource recovery." },
                { title: "Our Commitment", desc: "Sustainable industrial solutions." },
              ].map((item, index) => (
                <div key={item.title} className="relative">
                  <div className="mb-5 flex items-center">
                    <span className="h-3 w-3 rounded-full bg-green" />
                    <span className="h-[1px] flex-1 bg-green-light" />
                    {index === 2 && <span className="h-3 w-3 rounded-full bg-green" />}
                  </div>
                  <h3 className="font-heading text-[13.5px] font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-[12.5px] text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[390px] overflow-hidden rounded-[24px] bg-navy sm:min-h-[480px]">
            <Img src="/images/hero2.png" alt="Industrial plasma facility" className="h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/20 to-navy-dark/60" />
            <div className="absolute bottom-5 right-5 w-[270px] max-w-[calc(100%-40px)] rounded-2xl border border-white/50 bg-white/95 p-6 shadow-2xl backdrop-blur-md sm:bottom-8 sm:right-8">
              <h3 className="font-heading text-xl font-bold text-navy">Our Solutions</h3>
              <div className="mt-3 h-1 w-9 rounded-full bg-green" />
              <p className="mt-4 text-[15px] leading-relaxed text-muted">From syngas to valuable products, we support a waste-to-value ecosystem.</p>
              <ul className="mt-5 space-y-3">
                {solutions.map((solution) => (
                  <li key={solution} className="flex items-start gap-3 text-[13.5px] font-semibold text-ink">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green text-white">
                      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m3 8 3 3 7-7" /></svg>
                    </span>
                    {solution}
                  </li>
                ))}
              </ul>
              <a href="/products" className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-semibold text-green hover:gap-3">Explore Products<Icon name="arrow" className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="pb-20">
        <div className="overflow-hidden border-y border-green-light bg-gradient-to-r from-green-light via-page to-green-light px-6 py-10 sm:px-10 lg:py-12">
          <div className="mb-9 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-green" />
            <h2 className="font-heading text-xl font-bold sm:text-2xl text-navy">Our Impact</h2>
            <span className="h-[2px] w-8 bg-green" />
          </div>
          <div className="grid grid-cols-2 gap-y-9 lg:grid-cols-4 lg:gap-0">
            {[
              { icon: "leaf" as IconName, value: "95%", label: "Waste Diversion" },
              { icon: "recycle" as IconName, value: "Cleaner", label: "Environment" },
              { icon: "zap" as IconName, value: "Renewable", label: "Energy" },
              { icon: "globe" as IconName, value: "Sustainable", label: "Future" },
            ].map((item, i) => (
              <div key={item.label} className={`flex items-center justify-center gap-4 ${i < 3 ? "lg:border-r lg:border-green-light" : ""}`}>
                <Icon name={item.icon} className="h-10 w-10 text-green" />
                <div>
                  <p className="font-heading text-3xl font-extrabold tracking-tight text-navy lg:text-4xl">{item.value}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="px-5 pb-24 sm:px-24 lg:px-28 lg:pb-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[0.85fr_1.6fr_0.8fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-green" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-green">Our Values</span>
            </div>
            <h2 className="font-heading text-[34px] font-bold leading-[1.1] tracking-tight text-navy sm:text-[40px] lg:text-[44px]">Built on Values,<br />Driven by Purpose</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">Our values guide every decision we make — from innovation in technology to our commitment towards the environment and society.</p>
            <a href="/technology" className="mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-green to-green-2 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1">Our Approach<Icon name="arrow" className="h-4 w-4" /></a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-3">
            {values.map((value) => (
              <div key={value.title} className="group flex min-h-[215px] flex-col items-center justify-center rounded-[20px] border border-line bg-white px-4 py-7 text-center transition-all duration-300 hover:-translate-y-2 hover:border-green-light hover:shadow-xl hover:shadow-navy/5">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-light text-green transition-colors group-hover:bg-green group-hover:text-white">
                  <Icon name={value.icon} className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-[14px] font-bold sm:text-[15px] text-navy">{value.title}</h3>
                <p className="mt-3 text-[12.5px] text-muted">{value.description}</p>
              </div>
            ))}
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-[22px] shadow-lg">
            <Img src="/images/waste1.png" alt="Team collaboration" className="h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-heading text-xl font-bold text-white">Building a Better Tomorrow</p>
              <p className="mt-2 text-xs leading-5 text-white/80">Together, towards a cleaner and more sustainable future.</p>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />

    </main>
  );
}
