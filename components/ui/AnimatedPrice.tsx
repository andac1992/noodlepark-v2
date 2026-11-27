"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import { formatPrice } from "@/lib/format";

/** Fiyat değiştikçe sayıyı yumuşakça yeni değere taşır. */
export default function AnimatedPrice({ value, className }: { value: number; className?: string }) {
  const amount = useMotionValue(value);
  const text = useTransform(amount, (v) => formatPrice(v));

  useEffect(() => {
    const controls = animate(amount, value, { duration: 0.6, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [amount, value]);

  return (
    <>
      <motion.span aria-hidden className={className}>
        {text}
      </motion.span>
      {/* Ekran okuyucu yalnızca son fiyatı duyurur */}
      <span className="sr-only" aria-live="polite">
        {formatPrice(value)}
      </span>
    </>
  );
}
