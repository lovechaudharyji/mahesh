"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Info } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { facilityCapacity } from "@/content/performance";

type Stat = {
  value?: number;
  prefix?: string;
  suffix?: string;
  display?: string;
  label: string;
};

const stats: Stat[] = [
  { value: 100, suffix: " TPD", label: facilityCapacity.stats[0].label },
  { value: 500, suffix: " TPD", label: facilityCapacity.stats[1].label },
  { prefix: "Up to ", value: 95, suffix: "%", label: facilityCapacity.stats[2].label },
  { display: "4–6%", label: facilityCapacity.stats[3].label },
];

export function StatsBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-linked parallax for background layers
  const gridY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.15, 1]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-navy-dark py-10 sm:py-12"
    >
      {/* Engineering grid — drifts on scroll */}
      <motion.div
        className="absolute inset-0 bg-grid-dark opacity-50"
        style={reduce ? undefined : { y: gridY }}
        aria-hidden
      />

      {/* Green glow orb — parallax drift + subtle scale */}
      <motion.div
        className="absolute -bottom-32 -left-24 size-[30rem] rounded-full bg-green/15 blur-3xl"
        style={reduce ? undefined : { y: glowY, scale: glowScale }}
        aria-hidden
      />

      {/* Secondary green glow — opposite drift */}
      <motion.div
        className="absolute -top-24 -right-24 size-[26rem] rounded-full bg-green-2/15 blur-3xl"
        style={reduce ? undefined : { y: glowY, scale: glowScale }}
        aria-hidden
      />

      <div className="relative px-5 sm:px-24 lg:px-28">
        <div className="flex flex-col gap-2 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-green-2">
            Facility Concept Capacity
          </p>
          <h2 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--color-green)" }}>
            Designed to Scale with Industrial Requirements
          </h2>
        </div>

        {/* Stats cards — horizontal snap scroller on phones, grid from sm up */}
        <motion.div
          className="-mx-5 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
          style={reduce ? undefined : { y: cardsY }}
        >
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 90}
              className="w-[74%] shrink-0 snap-start sm:w-auto sm:shrink"
            >
              <div className="border-l-2 border-green/50 pl-4">
                <p className="font-heading text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
                  {stat.display ?? (
                    <Counter value={stat.value ?? 0} prefix={stat.prefix} suffix={stat.suffix} />
                  )}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-white/65">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </motion.div>

        <div className="mt-7 flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 sm:items-center">
          <Info className="mt-0.5 size-3.5 shrink-0 text-green-2 sm:mt-0" aria-hidden />
          <p className="text-[12px] leading-snug text-white/70">{facilityCapacity.note}</p>
        </div>
      </div>
    </section>
  );
}
