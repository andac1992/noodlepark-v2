"use client";

import { useProgress } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { applyFrameloop, scrollState } from "@/lib/scrollState";
import { useNoodleStore } from "@/store/useNoodleStore";

/**
 * Sahne ilk karelerini çizince yükleme ekranını kapatır ve render döngüsü kontrolünü
 * scroll zaman çizelgesine bağlar.
 */
export default function ReadySignal() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  const setSceneReady = useNoodleStore((s) => s.setSceneReady);
  const frames = useRef(0);

  useEffect(() => {
    scrollState.setFrameloop = setFrameloop;
    return () => {
      scrollState.setFrameloop = null;
    };
  }, [setFrameloop]);

  useFrame(() => {
    if (frames.current > 2) return;
    frames.current += 1;
    if (frames.current === 2) {
      scrollState.ready = true;
      setSceneReady();
      applyFrameloop();
    }
  });

  return null;
}

/** GLB gibi varlıklar yüklenirken yüzdeyi store'a aktarır (Loader gösterir). */
export function ProgressReporter() {
  const active = useProgress((s) => s.active);
  const progress = useProgress((s) => s.progress);
  const setLoadProgress = useNoodleStore((s) => s.setLoadProgress);

  useEffect(() => {
    setLoadProgress(active ? progress : null);
  }, [active, progress, setLoadProgress]);

  return null;
}
