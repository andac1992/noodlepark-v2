"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { RAMEN } from "@/data/menu";
import { rig } from "@/lib/rig";
import { createRng } from "@/lib/rng";
import { useNoodleStore } from "@/store/useNoodleStore";
import { BROTH_R, BROTH_Y } from "./geometry";
import { getRippleNormalMap } from "./textures";

interface BrothLook {
  color: THREE.Color;
  oil: THREE.Color;
  roughness: number;
}

/** Her çorba tabanının 3D görünümü (menü verisinden bir kez üretilir). */
const LOOKS = new Map<string, BrothLook>(
  RAMEN.map((r) => [
    r.id,
    {
      color: new THREE.Color(r.broth.color),
      oil: new THREE.Color(r.broth.oil),
      roughness: r.broth.roughness,
    },
  ]),
);

const FALLBACK: BrothLook = {
  color: new THREE.Color("#E6CDA0"),
  oil: new THREE.Color("#F4E3BE"),
  roughness: 0.3,
};

// Yüzeyde yavaşça süzülen yağ damlaları (tek bir örnek olduğundan modül düzeyinde tutulur)
const DROPLET_COUNT = 24;
const rng = createRng(5);
const DROPLETS = Array.from({ length: DROPLET_COUNT }, () => ({
  r: Math.sqrt(rng()) * (BROTH_R - 0.12),
  a: rng() * Math.PI * 2,
  size: 0.015 + rng() * 0.035,
  speed: (rng() - 0.5) * 0.12,
  squash: 0.75 + rng() * 0.5,
}));
const dummy = new THREE.Object3D();

export default function Broth() {
  const surface = useRef<THREE.MeshPhysicalMaterial>(null);
  const oilMaterial = useRef<THREE.MeshPhysicalMaterial>(null);
  const oil = useRef<THREE.InstancedMesh>(null);
  const glow = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const look = LOOKS.get(useNoodleStore.getState().baseId) ?? FALLBACK;
    const k = 1 - Math.exp(-4.5 * dt);

    const m = surface.current;
    if (m) {
      m.color.lerp(look.color, k);
      m.roughness += (look.roughness - m.roughness) * k;
      // Adım 2'de (kemik suyu) parlama artar
      m.clearcoat = 0.55 + rig.glow * 0.45;
      m.envMapIntensity = 0.7 + rig.glow * 1.5;
      if (m.normalMap) {
        m.normalMap.offset.x += dt * 0.012;
        m.normalMap.offset.y += dt * 0.006;
      }
    }
    oilMaterial.current?.color.lerp(look.oil, k);
    if (glow.current) glow.current.intensity = 0.15 + rig.glow * 0.9;

    const inst = oil.current;
    if (inst) {
      for (let i = 0; i < DROPLETS.length; i++) {
        const d = DROPLETS[i];
        d.a += d.speed * dt;
        dummy.position.set(Math.cos(d.a) * d.r, 0.003, Math.sin(d.a) * d.r);
        dummy.scale.set(d.size, 0.005, d.size * d.squash);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }
  });

  const first = RAMEN[0]?.broth;

  return (
    <group name="Broth" position={[0, BROTH_Y, 0]}>
      <mesh name="BrothSurface" rotation-x={-Math.PI / 2}>
        <circleGeometry args={[BROTH_R, 72]} />
        <meshPhysicalMaterial
          ref={surface}
          color={first?.color ?? "#E6CDA0"}
          roughness={first?.roughness ?? 0.3}
          clearcoat={0.7}
          clearcoatRoughness={0.12}
          sheen={0.35}
          sheenColor="#FFF2D6"
          normalMap={getRippleNormalMap()}
          normalScale={[0.22, 0.22]}
        />
      </mesh>
      <instancedMesh
        ref={oil}
        args={[undefined, undefined, DROPLET_COUNT]}
        name="OilDroplets"
        frustumCulled={false}
      >
        <sphereGeometry args={[1, 14, 8]} />
        <meshPhysicalMaterial
          ref={oilMaterial}
          color={first?.oil ?? "#F4E3BE"}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.05}
          transparent
          opacity={0.55}
        />
      </instancedMesh>
      <pointLight
        ref={glow}
        position={[0.35, 0.75, 0.25]}
        intensity={0.3}
        distance={2.5}
        decay={2}
        color="#FFE0B0"
      />
    </group>
  );
}
