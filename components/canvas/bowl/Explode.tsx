"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { getExtra, type ExtraModel } from "@/data/menu";
import type { Vec3 } from "@/lib/poses";
import { rig } from "@/lib/rig";
import { useNoodleStore } from "@/store/useNoodleStore";

export interface ExplodeConfig {
  /** Tam patlatmada eklenecek konum farkı (sahne uzayında: x sağ, y yukarı, z kameraya doğru) */
  offset: Vec3;
  /** Tam patlatmada eklenecek dönüş farkı (radyan) */
  rot?: Vec3;
  /** 0..1: sıralı (kademeli) ayrılma için gecikme */
  delay?: number;
  /** Hangi rig değerini izler */
  channel?: "explode" | "noodleLift";
  /** Havada süzülürken salınım genliği */
  bob?: number;
}

const ZERO: Vec3 = [0, 0, 0];
const offsetLocal = new THREE.Vector3();
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Bir nesneyi rig'deki patlatma değerine göre taban konumundan ayırır. */
export function applyExplode(
  obj: THREE.Object3D,
  basePos: THREE.Vector3,
  baseRot: THREE.Euler,
  config: ExplodeConfig,
  time: number,
  phase: number,
) {
  const raw = config.channel === "noodleLift" ? rig.noodleLift : rig.explode;
  const delay = config.delay ?? 0;
  const e = easeInOutCubic(clamp01((raw - delay) / (1 - delay)));
  const bob = e * Math.sin(time * 1.3 + phase) * (config.bob ?? 0.035);
  // Sahne uzayındaki yönü kasenin yerel uzayına çevir
  offsetLocal.set(...config.offset).applyQuaternion(rig.orientInverse);
  const [rx, ry, rz] = config.rot ?? ZERO;
  obj.position.set(
    basePos.x + offsetLocal.x * e,
    basePos.y + offsetLocal.y * e + bob,
    basePos.z + offsetLocal.z * e,
  );
  obj.rotation.set(baseRot.x + rx * e, baseRot.y + ry * e, baseRot.z + rz * e);
}

/** Patlatılmış görünümde bağımsız hareket eden malzeme grubu. */
export function ExplodeGroup({
  name,
  position = ZERO,
  rotation = ZERO,
  config,
  children,
}: {
  name: string;
  position?: Vec3;
  rotation?: Vec3;
  config: ExplodeConfig;
  children: ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  const base = useMemo(
    () => ({
      pos: new THREE.Vector3(...position),
      rot: new THREE.Euler(...rotation),
      phase: Math.abs(position[0] * 7.3 + position[2] * 3.1) % (Math.PI * 2),
    }),
    [position, rotation],
  );

  useFrame((state) => {
    if (ref.current) {
      applyExplode(ref.current, base.pos, base.rot, config, state.clock.elapsedTime, base.phase);
    }
  });

  return (
    <group ref={ref} name={name} position={position} rotation={rotation}>
      {children}
    </group>
  );
}

/** Ekstra malzeme: seçilince yukarıdan süzülerek kaseye düşer, kaldırılınca küçülerek kaybolur. */
export function AppearGroup({ model, children }: { model: ExtraModel; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const amount = useRef(0);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const active = useNoodleStore.getState().extras.some((id) => getExtra(id)?.model === model);
    amount.current = THREE.MathUtils.damp(amount.current, active ? 1 : 0, 7, Math.min(delta, 0.05));
    const eased = 1 - Math.pow(1 - amount.current, 3);
    g.visible = amount.current > 0.004;
    g.scale.setScalar(Math.max(eased, 0.0001));
    g.position.y = (1 - eased) * 0.5;
  });

  return (
    <group ref={ref} name={`Extra:${model}`} visible={false}>
      {children}
    </group>
  );
}
