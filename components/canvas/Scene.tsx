"use client";

import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { isMobileViewport } from "@/lib/device";
import CameraRig from "./CameraRig";
import Lights from "./Lights";
import ReadySignal, { ProgressReporter } from "./ReadySignal";

/**
 * Sabit (fixed) tam ekran WebGL sahnesi. Tüm etkileşim DOM üzerinden gelir,
 * bu yüzden canvas pointer olaylarını yakalamaz.
 */
export default function Scene() {
  const [dpr, setDpr] = useState<number | [number, number]>([1, 2]);
  const [detail] = useState<"high" | "low">(() => (isMobileViewport() ? "low" : "high"));

  return (
    <>
      <ProgressReporter />
      <Canvas
        dpr={dpr}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 35, near: 0.1, far: 50, position: [0, 2.05, 6.4] }}
        style={{ pointerEvents: "none" }}
      >
        {/* Kare hızı düşerse çözünürlüğü düşür, toparlanınca geri al */}
        <PerformanceMonitor
          flipflops={3}
          onDecline={() => setDpr(1)}
          onIncline={() => setDpr([1, 2])}
          onFallback={() => setDpr(1)}
        />
        <Suspense fallback={null}>
          <Lights />
          {/* Dışarıdan HDRI indirmeden, ışık panelleriyle üretilen sıcak yansıma ortamı */}
          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={2.4} color="#FFD7A3" position={[0, 5, 3]} scale={[7, 2.5, 1]} target={[0, 0, 0]} />
            <Lightformer form="ring" intensity={1.6} color="#FF9A52" position={[-5, 2, 1]} scale={2.5} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={0.9} color="#FFFFFF" position={[5, 1.5, -2]} scale={[3, 3, 1]} target={[0, 0, 0]} />
          </Environment>
          <CameraRig detail={detail} />
          <ReadySignal />
        </Suspense>
      </Canvas>
    </>
  );
}
