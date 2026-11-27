"use client";

import { AnimatePresence, motion } from "framer-motion";
import { STORY_STEPS, type StoryStep } from "@/data/site";
import { useStoryStep } from "@/lib/scrollState";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * 3 adımlı scroll hikâyesi. Bölüm 300vh uzunluğunda; içindeki sahne `sticky` kalır.
 * 3D kase sabit canvas'ta scroll'a göre hareket eder, burada yalnızca cam kartlar değişir.
 */
export default function StoryScroll() {
  const step = useStoryStep();

  return (
    <section id="hikaye" aria-labelledby="hikaye-baslik" className="relative h-[300vh]">
      <h2 id="hikaye-baslik" className="sr-only">
        NoodlePark kasesinin hikâyesi
      </h2>
      {/* Ekran okuyucular için tüm adımlar */}
      <ol className="sr-only">
        {STORY_STEPS.map((s) => (
          <li key={s.title}>
            {s.title}: {s.body}
          </li>
        ))}
      </ol>

      <div className="sticky top-0 flex h-svh items-end pb-8 md:items-center md:pb-0" aria-hidden>
        <div className="mx-auto flex w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {step >= 0 && <StoryCard key={step} step={STORY_STEPS[step]} index={step} />}
          </AnimatePresence>
        </div>
        <StepRail active={step} />
      </div>
    </section>
  );
}

function StoryCard({ step, index }: { step: StoryStep; index: number }) {
  const right = step.side === "right";
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`glass w-full max-w-md rounded-3xl p-6 sm:p-8 ${right ? "md:ml-auto" : "md:mr-auto"}`}
    >
      <div className="flex items-center justify-between">
        <span className="kicker">{step.kicker}</span>
        <span className="font-display text-sm text-cream/45">
          0{index + 1} / 0{STORY_STEPS.length}
        </span>
      </div>
      <h3 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
        {step.title}
      </h3>
      <p className="mt-4 leading-relaxed text-cream/70">{step.body}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {step.chips.map((chip) => (
          <li
            key={chip}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-cream/80"
          >
            {chip}
          </li>
        ))}
      </ul>
      <div className="mt-7 flex gap-1.5">
        {STORY_STEPS.map((s, i) => (
          <span
            key={s.title}
            className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
              i <= index ? "bg-amber" : "bg-white/10"
            }`}
          />
        ))}
      </div>
    </motion.article>
  );
}

/** Sağ kenarda dikey adım göstergesi (masaüstü) */
function StepRail({ active }: { active: number }) {
  return (
    <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
      {STORY_STEPS.map((s, i) => (
        <span
          key={s.title}
          className={`w-1 rounded-full transition-all duration-500 ${
            i === active ? "h-8 bg-amber" : "h-3 bg-white/20"
          }`}
        />
      ))}
    </div>
  );
}
