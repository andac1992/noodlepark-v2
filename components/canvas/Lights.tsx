"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useNoodleStore } from "@/store/useNoodleStore";

// Acılık 1 (sıcak kehribar) → 5 (kor kırmızısı)
const KEY_WARM = new THREE.Color("#FFD9A6");
const KEY_HOT = new THREE.Color("#FF9466");
const RIM_WARM = new THREE.Color("#FF9A45");
const RIM_HOT = new THREE.Color("#FF2A12");
const SKY_WARM = new THREE.Color("#FFE2BD");
const SKY_HOT = new THREE.Color("#FFA088");
const tmp = new THREE.Color();

/** Sıcak gastronomi ışığı: key, rim ve dolgu. Renkleri acılık seviyesine göre yumuşakça kayar. */
export default function Lights() {
  const hemi = useRef<THREE.HemisphereLight>(null);
  const key = useRef<THREE.DirectionalLight>(null);
  const rim = useRef<THREE.SpotLight>(null);
  const fill = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    const s = (useNoodleStore.getState().spice - 1) / 4;
    const k = 1 - Math.exp(-3 * Math.min(delta, 0.05));
    if (key.current) key.current.color.lerp(tmp.copy(KEY_WARM).lerp(KEY_HOT, s), k);
    if (hemi.current) hemi.current.color.lerp(tmp.copy(SKY_WARM).lerp(SKY_HOT, s * 0.8), k);
    if (rim.current) {
      rim.current.color.lerp(tmp.copy(RIM_WARM).lerp(RIM_HOT, s), k);
      rim.current.intensity += (40 + s * 70 - rim.current.intensity) * k;
    }
    if (fill.current) fill.current.intensity += (5 + s * 6 - fill.current.intensity) * k;
  });

  return (
    <>
      <hemisphereLight ref={hemi} args={["#FFE2BD", "#1A0F0B", 0.6]} />
      <directionalLight ref={key} position={[3.5, 6, 4]} intensity={2.1} color="#FFD9A6" />
      {/* Arkadan gelen ışık: koyu kasenin silueti zeminden ayrılsın */}
      <directionalLight position={[5, 2.5, -4]} intensity={1.4} color="#FFE2C4" />
      <spotLight
        ref={rim}
        position={[-4.5, 3.2, -3.5]}
        angle={0.75}
        penumbra={1}
        intensity={40}
        decay={2}
        color="#FF9A45"
      />
      <pointLight ref={fill} position={[0.5, 1.6, 3.2]} intensity={5} decay={2} color="#FFB37A" />
    </>
  );
}
