"use client";

import * as THREE from "three";
import { getNoriTexture } from "./textures";

let noriGeometry: THREE.BufferGeometry | null = null;

/** Hafif kıvrık nori yaprağı geometrisi (paylaşılır). */
function getNoriGeometry() {
  if (noriGeometry) return noriGeometry;
  const g = new THREE.PlaneGeometry(0.5, 0.64, 10, 2);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    pos.setZ(i, Math.sin((x / 0.5) * Math.PI) * 0.02 + x * x * 0.14);
  }
  g.computeVertexNormals();
  noriGeometry = g;
  return g;
}

export default function Nori() {
  return (
    <mesh geometry={getNoriGeometry()} name="NoriSheet" dispose={null}>
      <meshStandardMaterial map={getNoriTexture()} roughness={0.7} side={THREE.DoubleSide} />
    </mesh>
  );
}
