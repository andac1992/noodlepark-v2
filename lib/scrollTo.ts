import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { prefersReducedMotion } from "./device";

gsap.registerPlugin(ScrollToPlugin);

/** Bölüme sinematik, yumuşak kaydırma (GSAP ScrollToPlugin). */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  gsap.to(window, {
    duration: prefersReducedMotion() ? 0 : 1.6,
    ease: "power3.inOut",
    scrollTo: { y: el, autoKill: true },
    overwrite: "auto",
  });
}
