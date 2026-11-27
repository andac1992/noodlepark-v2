"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { applyFrameloop, scrollState, setStoryStep, stepFromT } from "./scrollState";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Sayfa kaydırmasını tek bir sürekli değere (`scrollState.t`, 0..5) çevirir.
 * Her bölüm geçişi bir ScrollTrigger segmentidir; segment ilerlemeleri toplanır.
 *
 *   0→1  Hero kaybolurken hikâye bölümü gelir
 *   1→2  Hikâye adım 1 → adım 2 (100vh)
 *   2→3  Hikâye adım 2 → adım 3 (100vh)
 *   3→4  Hikâye biterken Customizer gelir
 *   4→5  Menü bölümü gelirken kase sahneden çıkar
 */
export function useScrollTimeline() {
  useGSAP(() => {
    const story = document.getElementById("hikaye");
    const customizer = document.getElementById("tasarla");
    const menu = document.getElementById("menu");
    if (!story || !customizer || !menu) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const progress = [0, 0, 0, 0, 0];
    const update = () => {
      const t = progress[0] + progress[1] + progress[2] + progress[3] + progress[4];
      scrollState.t = t;
      scrollState.customizerActive = t > 3.6 && t < 4.6;
      setStoryStep(stepFromT(t));
      const running = t < 4.98;
      if (running !== scrollState.running) {
        scrollState.running = running;
        applyFrameloop();
      }
    };

    const vh = () => window.innerHeight;
    const segments: ScrollTrigger.Vars[] = [
      { trigger: story, start: "top bottom", end: "top top" },
      { trigger: story, start: "top top", end: () => `+=${vh()}` },
      { trigger: story, start: () => `top top-=${vh()}`, end: () => `+=${vh()}` },
      { trigger: customizer, start: "top bottom", end: "top top" },
      { trigger: menu, start: "top bottom", end: "top 35%" },
    ];

    segments.forEach((vars, i) => {
      ScrollTrigger.create({
        ...vars,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progress[i] = self.progress;
          update();
        },
        onRefresh: (self) => {
          progress[i] = self.progress;
          update();
        },
      });
    });

    // Fontlar yüklenince metin yükseklikleri değişebilir; tetikleyicileri yeniden ölç.
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
  });
}
