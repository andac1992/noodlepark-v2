"use client";

import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { createRng } from "@/lib/rng";

/** Taze soğan halkaları: tek InstancedMesh, açık ve koyu yeşil tonlarında. */
export default function Scallions({ count = 30 }: { count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const rng = createRng(21);
    const dummy = new THREE.Object3D();
    const light = new THREE.Color("#A8D46F");
    const dark = new THREE.Color("#4E9A3C");
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      // Çoğu halka kasenin arka-ortasında küme hâlinde, kalanı dağınık
      const clustered = i < count * 0.7;
      const a = clustered ? -1.75 + (rng() - 0.5) * 1.2 : rng() * Math.PI * 2;
      const r = clustered ? 0.22 + rng() * 0.32 : 0.12 + rng() * 0.55;
      dummy.position.set(Math.cos(a) * r, 0.014 + rng() * 0.02, Math.sin(a) * r);
      dummy.rotation.set(Math.PI / 2 + (rng() - 0.5) * 0.7, rng() * Math.PI, (rng() - 0.5) * 0.7);
      dummy.scale.setScalar(0.8 + rng() * 0.5);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.copy(light).lerp(dark, rng()));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count]);

  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, count]}
      name="ScallionRings"
      frustumCulled={false}
    >
      <torusGeometry args={[0.032, 0.009, 6, 16]} />
      <meshStandardMaterial roughness={0.5} />
    </instancedMesh>
  );
}
