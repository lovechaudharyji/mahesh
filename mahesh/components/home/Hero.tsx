"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowRight, Atom, FlaskConical, Leaf, Recycle } from "lucide-react";
import { Img } from "@/components/ui/Img";

const featureCards = [
  {
    icon: Recycle,
    title: "Turning Waste into Value",
    subtitle: "Advanced Resource Recovery",
  },
  {
    icon: Leaf,
    title: "Supporting Clean Energy",
    subtitle: "Sustainable Tomorrow",
  },
  {
    icon: FlaskConical,
    title: "Enabling Hydrogen Pathways",
    subtitle: "For a Greener Planet",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked parallax: background drifts + zooms, feature strip lifts slightly.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const stripY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
  };

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-white pt-20 pb-10 sm:pt-12 lg:pt-16"
    >
      {/* Full-bleed background image with scroll parallax */}
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10"
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
      >
        <Img
          src="/images/hero4.png"
          alt=""
          priority
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent"
          aria-hidden
        />
      </motion.div>

      <div className="relative z-10 px-5 sm:px-24 lg:px-28">
        <motion.div className="max-w-2xl" variants={container} initial="hidden" animate="show">
          {/* Eyebrow */}
          <motion.span
            variants={item}
            className="mt-4 mb-3 inline-flex items-center gap-2 rounded-full border border-green/30 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-green"
          >
            <Atom className="size-3.5" aria-hidden />
            Advanced Plasma Gasification Technology
          </motion.span>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="font-heading text-4xl leading-[1.08] font-extrabold tracking-tight text-navy sm:text-5xl xl:text-6xl"
          >
            Transforming Waste,{" "}
            <span className="text-green">Powering the Future.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={item}
            className="mt-5 max-w-lg text-lg leading-snug font-bold text-navy sm:text-xl"
          >
            Advanced Waste-to-Energy, Waste-to-Hydrogen and Resource Recovery Solutions.
          </motion.p>

          {/* Divider */}
          <motion.div variants={item} className="mt-5 h-1 w-12 rounded-full bg-green" aria-hidden />

          {/* Description */}
          <motion.p
            variants={item}
            className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink sm:text-base"
          >
            Positronics Innovation is focused on advanced plasma gasification technology that
            transforms diverse and challenging waste streams into valuable energy, syngas, hydrogen
            pathways and reusable industrial resources.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact#enquiry"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-green px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green/25 transition-all hover:scale-[1.03] hover:bg-green-2"
            >
              Discuss Your Project
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
            <Link
              href="/technology"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white/80 px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:border-green"
            >
              Explore Our Technology
              <ArrowRight
                className="size-4 text-green transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom feature strip */}
        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          className="relative mt-12 sm:mt-14 mx-auto max-w-5xl"
        >
          <motion.div style={reduce ? undefined : { y: stripY }}>
            <div className="animate-[float_6s_ease-in-out_infinite] rounded-2xl border border-line/60 bg-white/80 py-3 px-5 shadow-xl sm:py-4 sm:px-7">
              <div className="grid gap-6 sm:grid-cols-3">
                {featureCards.map((card, i) => (
                  <div
                    key={card.title}
                    className={`flex items-center gap-4 ${
                      i > 0 ? "sm:border-l sm:border-line/60 sm:pl-7" : ""
                    }`}
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-green-light text-green">
                      <card.icon className="size-6" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-[14px] font-bold text-navy sm:text-[15px] sm:whitespace-nowrap">
                        {card.title}
                      </h3>
                      <p className="text-[12.5px] text-muted">{card.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
