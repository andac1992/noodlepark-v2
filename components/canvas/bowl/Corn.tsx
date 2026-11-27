"use client";

import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { createRng } from "@/lib/rng";

const KERNEL_COLORS = ["#F6C945", "#F0B429", "#FFD966"].map((c) => new THREE.Color(c));

/** Tatlı mısır taneleri: küçük bir tepecik hâlinde tek InstancedMesh. */
export default function Corn({ count = 40 }: { count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const rng = createRng(33);
    const dummy = new THREE.Object3D();
    const radius = 0.15;
    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(rng()) * radius;
      const a = rng() * Math.PI * 2;
      dummy.position.set(Math.cos(a) * r, (1 - r / radius) * 0.075 + rng() * 0.012, Math.sin(a) * r);
      dummy.rotation.set(rng() * Math.PI, rng() * Math.PI, rng() * Math.PI);
      const s = 0.85 + rng() * 0.3;
      dummy.scale.set(0.026 * s, 0.02 * s, 0.03 * s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, KERNEL_COLORS[Math.floor(rng() * KERNEL_COLORS.length)]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count]);

  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, count]}
      name="CornKernels"
      frustumCulled={false}
    >
      <sphereGeometry args={[1, 10, 8]} />
      <meshPhysicalMaterial roughness={0.35} clearcoat={0.5} />
    </instancedMesh>
  );
}
