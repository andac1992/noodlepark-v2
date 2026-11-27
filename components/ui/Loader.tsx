"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNoodleStore } from "@/store/useNoodleStore";
import { Wordmark } from "./Logo";

const EASE = [0.16, 1, 0.3, 1] as const;

/** 3D sahne ilk karesini çizene kadar görünen yükleme ekranı. */
export default function Loader() {
  const ready = useNoodleStore((s) => s.sceneReady);
  const progress = useNoodleStore((s) => s.loadProgress);
  const [timedOut, setTimedOut] = useState(false);

  // Güvenlik ağı: bir şey ters giderse site yine de açılır
  useEffect(() => {
    const id = window.setTimeout(() => setTimedOut(true), 10000);
    return () => window.clearTimeout(id);
  }, []);

  const visible = !ready && !timedOut;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[60] grid place-items-center bg-coal"
          exit={{ opacity: 0, transition: { duration: 0.9, ease: EASE } }}
        >
          <motion.div
            className="flex flex-col items-center"
            exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.6, ease: EASE } }}
          >
            <svg viewBox="0 0 120 100" className="w-28" aria-hidden>
              <g stroke="#FFB347" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.75">
                <path className="steam-line" d="M44 34c-6-7 6-11 0-19" />
                <path className="steam-line" d="M60 30c-6-7 6-11 0-19" />
                <path className="steam-line" d="M76 34c-6-7 6-11 0-19" />
              </g>
              <path d="M16 46h88a44 38 0 0 1-88 0z" fill="#FFB347" />
              <path d="M44 92h32" stroke="#FFB347" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <Wordmark className="mt-6 text-3xl" />
            <div className="relative mt-5 h-px w-44 overflow-hidden bg-white/10">
              {progress === null ? (
                <span className="loader-indeterminate" />
              ) : (
                <span
                  className="absolute inset-y-0 left-0 bg-amber transition-[width] duration-300"
                  style={{ width: `${progress}%` }}
                />
              )}
            </div>
            <p className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-cream/50">
              {progress === null ? "Kase hazırlanıyor" : `Yükleniyor %${Math.round(progress)}`}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
