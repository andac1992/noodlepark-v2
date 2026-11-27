"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createRng } from "@/lib/rng";
import { BROTH_R } from "./geometry";

/**
 * Dalgalı (chijire) ramen erişteleri. Her tel bir CatmullRom eğrisinden TubeGeometry ile
 * üretilir; tüm teller tek geometride birleştirildiği için tek draw call'dır.
 * Teller et suyu yüzeyinin biraz altından ve üstünden geçerek "suyun içinde" görünür.
 */
function buildNoodles(strands: number, segments: number) {
  const rng = createRng(7);
  const parts: THREE.BufferGeometry[] = [];
  const maxR = BROTH_R - 0.09;
  const steps = 16;

  for (let s = 0; s < strands; s++) {
    const pts: THREE.Vector3[] = [];
    const phase = rng() * Math.PI * 2;
    const phaseY = rng() * Math.PI * 2;
    const surfaceY = (k: number) => 0.012 + Math.sin(k * 1.3 + phaseY) * 0.034;

    if (rng() < 0.3) {
      // Kaseyi çapraz geçen tel
      const a0 = rng() * Math.PI * 2;
      const a1 = a0 + Math.PI + (rng() - 0.5) * 1.2;
      const p0 = new THREE.Vector2(Math.cos(a0), Math.sin(a0)).multiplyScalar(maxR * (0.7 + rng() * 0.3));
      const p1 = new THREE.Vector2(Math.cos(a1), Math.sin(a1)).multiplyScalar(maxR * (0.7 + rng() * 0.3));
      const normal = new THREE.Vector2(-(p1.y - p0.y), p1.x - p0.x).normalize();
      for (let k = 0; k < steps; k++) {
        const f = k / (steps - 1);
        const p = p0.clone().lerp(p1, f);
        const wave = Math.sin(f * Math.PI * 3 + phase) * 0.09 + (k % 2 === 0 ? 1 : -1) * 0.016;
        p.addScaledVector(normal, wave);
        if (p.length() > maxR) p.setLength(maxR);
        pts.push(new THREE.Vector3(p.x, surfaceY(k), p.y));
      }
    } else {
      // Kasede kıvrılarak dönen tel
      const theta0 = rng() * Math.PI * 2;
      const r0 = 0.12 + rng() * (maxR - 0.2);
      const dir = rng() > 0.5 ? 1 : -1;
      const stepAngle = 0.2 + rng() * 0.08;
      for (let k = 0; k < steps; k++) {
        const theta = theta0 + dir * k * stepAngle;
        const wiggle = (k % 2 === 0 ? 1 : -1) * 0.016;
        const r = Math.min(Math.max(r0 + Math.sin(k * 0.8 + phase) * 0.12 + wiggle, 0.04), maxR);
        pts.push(new THREE.Vector3(Math.cos(theta) * r, surfaceY(k), Math.sin(theta) * r));
      }
    }

    const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
    parts.push(new THREE.TubeGeometry(curve, segments, 0.017, 6, false));
  }

  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  return merged ?? new THREE.BufferGeometry();
}

export default function Noodles({ strands, segments }: { strands: number; segments: number }) {
  const geometry = useMemo(() => buildNoodles(strands, segments), [strands, segments]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} name="NoodleStrands">
      <meshPhysicalMaterial
        color="#F1C76A"
        roughness={0.4}
        clearcoat={0.35}
        clearcoatRoughness={0.35}
        sheen={0.6}
        sheenColor="#FFE4A3"
        sheenRoughness={0.5}
      />
    </mesh>
  );
}
