"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, type ReactNode } from "react";
import { isMobileViewport } from "@/lib/device";
import { scrollState } from "@/lib/scrollState";
import { useScrollTimeline } from "@/lib/useScrollTimeline";
import { useNoodleStore } from "@/store/useNoodleStore";

// Three.js yalnızca tarayıcıda çalışır
const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** Acılık 1–5 için arka plan ışıması */
const GLOW = ["#E8892F", "#EC7A2A", "#F06326", "#EE4A22", "#E5311C"];

/** WebGL açılamazsa site 3D'siz çalışmaya devam etsin ve yükleme ekranı kapansın. */
class SceneBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Sayfanın arkasında sabit duran 3D sahne + scroll/pointer bağlantıları. */
export default function Experience() {
  useScrollTimeline();
  const spice = useNoodleStore((s) => s.spice);
  const setSceneReady = useNoodleStore((s) => s.setSceneReady);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      scrollState.reducedMotion = motionQuery.matches;
      scrollState.isMobile = isMobileViewport();
    };
    const onPointerMove = (e: PointerEvent) => {
      // Dokunmatik kaydırma sırasında kase sallanmasın: parallax yalnızca fareyle
      if (e.pointerType !== "mouse") return;
      scrollState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    sync();
    motionQuery.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      motionQuery.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#1d1512_0%,#0e0e10_70%)]" />
      <div
        className="absolute left-1/2 top-[55%] size-[110vmax] -translate-x-1/2 -translate-y-1/2 opacity-25 transition-colors duration-1000 [mask-image:radial-gradient(closest-side,#000,transparent)]"
        style={{ backgroundColor: GLOW[spice - 1] }}
      />
      <SceneBoundary onError={setSceneReady}>
        <Scene />
      </SceneBoundary>
    </div>
  );
}
