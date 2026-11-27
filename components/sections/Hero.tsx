"use client";

import { motion, type Variants } from "framer-motion";
import { HERO } from "@/data/site";
import { scrollToSection } from "@/lib/scrollTo";
import { useNoodleStore } from "@/store/useNoodleStore";
import { ArrowRightIcon } from "../ui/icons";

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export default function Hero() {
  const ready = useNoodleStore((s) => s.sceneReady);

  return (
    <section
      id="hero"
      aria-labelledby="hero-baslik"
      className="relative flex min-h-svh items-start pt-24 md:items-center md:pt-0"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
          className="max-w-xl"
        >
          <motion.p
            variants={item}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-amber"
          >
            <span className="size-1.5 rounded-full bg-amber shadow-[0_0_12px_#ffb347]" />
            {HERO.eyebrow}
          </motion.p>

          <motion.h1
            id="hero-baslik"
            variants={item}
            className="mt-6 font-display text-[clamp(2.6rem,7vw,5.75rem)] font-semibold leading-[0.95] tracking-tight"
          >
            {HERO.titleTop}
            <br />
            {HERO.titleMiddle} <em className="text-amber">{HERO.titleAccent}</em>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-cream/70 md:mt-6 md:text-lg"
          >
            {HERO.lead}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3 md:mt-9">
            <button
              type="button"
              onClick={() => scrollToSection("tasarla")}
              className="btn-primary px-6 py-3.5 text-[0.95rem]"
            >
              Kendi Kaseni Tasarla
              <ArrowRightIcon className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("menu")}
              className="btn-ghost px-6 py-3.5 text-[0.95rem]"
            >
              Hemen Sipariş Ver
            </button>
          </motion.div>

          <motion.dl variants={item} className="mt-12 hidden gap-10 sm:flex">
            {HERO.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-semibold text-cream">{stat.value}</dd>
                <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-cream/50">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      {/* Kaydırma ipucu */}
      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-cream/40">
          Kaydır
        </span>
        <span className="relative h-12 w-px overflow-hidden bg-white/10">
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-amber" />
        </span>
      </div>
    </section>
  );
}
