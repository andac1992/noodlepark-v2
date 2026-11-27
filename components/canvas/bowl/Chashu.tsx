"use client";

import * as THREE from "three";
import type { Vec3 } from "@/lib/poses";
import { getChashuTexture } from "./textures";

let chashuMaterials: THREE.Material[] | null = null;

/** Silindir grupları: 0 yan yüz, 1 üst kapak, 2 alt kapak */
function getChashuMaterials() {
  if (chashuMaterials) return chashuMaterials;
  const top = getChashuTexture();
  chashuMaterials = [
    new THREE.MeshStandardMaterial({ color: "#6E3418", roughness: 0.6 }),
    new THREE.MeshPhysicalMaterial({ map: top, roughness: 0.45, clearcoat: 0.4 }),
    new THREE.MeshStandardMaterial({ map: top, roughness: 0.6 }),
  ];
  return chashuMaterials;
}

const SLICES: { position: Vec3; rotation: Vec3 }[] = [
  { position: [0, 0, 0], rotation: [0.25, 0.2, 0.1] },
  { position: [0.16, 0.025, 0.14], rotation: [0.32, -0.4, 0.05] },
];

/** Dana chashu: spiral dokulu rulo et dilimleri. */
export default function Chashu() {
  return (
    <group name="ChashuSlices">
      {SLICES.map((s, i) => (
        <mesh
          key={i}
          position={s.position}
          rotation={s.rotation}
          material={getChashuMaterials()}
          dispose={null}
        >
          <cylinderGeometry args={[0.2, 0.2, 0.04, 40]} />
        </mesh>
      ))}
    </group>
  );
}
