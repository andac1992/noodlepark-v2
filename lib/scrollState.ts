import { useSyncExternalStore } from "react";
import type { RootState } from "@react-three/fiber";

/**
 * React dışında tutulan, her karede okunan paylaşımlı durum.
 * GSAP ScrollTrigger ve pointer olayları buraya yazar, R3F `useFrame` buradan okur.
 * Bu sayede kaydırma ve fare hareketi React'i yeniden render etmez.
 */
export const scrollState = {
  /** Sürekli zaman çizelgesi: 0 Hero · 1 Adım 1 · 2 Adım 2 · 3 Adım 3 · 4 Customizer · 5 Çıkış */
  t: 0,
  /** Normalize fare konumu (-1..1) */
  pointer: { x: 0, y: 0 },
  /** Customizer'da sürükleyerek verilen hedef dönüş (radyan) */
  drag: { yaw: 0, pitch: 0 },
  customizerActive: false,
  /** Aktif hikâye kartı (-1: yok, 0..2) */
  storyStep: -1,
  reducedMotion: false,
  isMobile: false,
  /** Sahne ilk karesini çizdi mi */
  ready: false,
  /** Kase görünür alanda mı (değilse render durdurulur) */
  running: true,
  setFrameloop: null as RootState["setFrameloop"] | null,
};

type Listener = () => void;
const listeners = new Set<Listener>();

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setStoryStep(step: number) {
  if (step === scrollState.storyStep) return;
  scrollState.storyStep = step;
  listeners.forEach((l) => l());
}

/** Hikâye kartları için: yalnızca aktif adım değişince yeniden render eder. */
export function useStoryStep() {
  return useSyncExternalStore(
    subscribe,
    () => scrollState.storyStep,
    () => -1,
  );
}

export function stepFromT(t: number) {
  if (t < 0.55) return -1;
  if (t < 1.5) return 0;
  if (t < 2.5) return 1;
  if (t < 3.55) return 2;
  return -1;
}

/** Kase görünürlüğüne göre render döngüsünü açıp kapatır (menü bölümünde GPU boşta kalır). */
export function applyFrameloop() {
  if (!scrollState.ready || !scrollState.setFrameloop) return;
  scrollState.setFrameloop(scrollState.running ? "always" : "never");
}
