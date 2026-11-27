"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import type { Vec3 } from "@/lib/poses";
import BowlShell from "./bowl/BowlShell";
import Broth from "./bowl/Broth";
import Chashu from "./bowl/Chashu";
import Chopsticks from "./bowl/Chopsticks";
import Corn from "./bowl/Corn";
import Egg from "./bowl/Egg";
import { AppearGroup, applyExplode, ExplodeGroup, type ExplodeConfig } from "./bowl/Explode";
import { BROTH_Y, RIM_Y } from "./bowl/geometry";
import Noodles from "./bowl/Noodles";
import Nori from "./bowl/Nori";
import Scallions from "./bowl/Scallions";

// ─── Hazır model geçiş noktası ──────────────────────────────────────────────────────
// `public/models/noodle.glb` dosyasını ekledikten sonra aşağıdaki satırda `null` yerine
// "/models/noodle.glb" yazmanız yeterli; prosedürel kase yerine model yüklenir.
// Model yaklaşık 2 birim çapında ve tabanı y=0'da olmalı. İçindeki node adları
// Noodles, Chopsticks, Egg, Scallions, Nori ise scroll'daki patlatma animasyonuna bağlanır.
const MODEL_URL: string | null = null;
// ────────────────────────────────────────────────────────────────────────────────────

/** Malzemelerin kasedeki yerleri */
const PLACE = {
  noodles: { position: [0, BROTH_Y, 0] },
  chopsticks: { position: [0.05, RIM_Y + 0.026, -0.32], rotation: [0, -0.35, 0] },
  egg: { position: [0.42, BROTH_Y + 0.03, 0.28], rotation: [0.38, 0.4, 0.1] },
  scallions: { position: [0, BROTH_Y, 0] },
  nori: { position: [-0.3, BROTH_Y + 0.24, -0.6], rotation: [-0.3, 0.45, 0.04] },
  extraEgg: { position: [-0.12, BROTH_Y + 0.03, 0.5], rotation: [0.42, -0.5, -0.1] },
  chashu: { position: [-0.45, BROTH_Y + 0.035, 0.1], rotation: [0, 0.3, 0] },
  extraNori: { position: [0.28, BROTH_Y + 0.24, -0.66], rotation: [-0.3, -0.35, -0.04] },
  corn: { position: [0.42, BROTH_Y + 0.035, -0.22] },
} satisfies Record<string, { position: Vec3; rotation?: Vec3 }>;

/**
 * Patlatılmış görünümde (scroll adım 1–2) her malzemenin hareketi.
 * Ofsetler sahne uzayındadır: malzemeler kasenin etrafına halka gibi dağılır,
 * böylece üstten bakışta (adım 2) et suyunun üstünü kapatmazlar.
 */
const EXPLODE = {
  noodles: { offset: [0, 0.42, 0], channel: "noodleLift", bob: 0.02 },
  chopsticks: { offset: [-0.1, 1.45, -0.6], rot: [0, 0.35, 0.14], delay: 0 },
  nori: { offset: [-0.8, 1.05, -0.5], rot: [-0.3, 0.25, 0], delay: 0.08 },
  extraNori: { offset: [0.7, 1.2, -0.65], rot: [-0.3, -0.2, 0], delay: 0.1 },
  chashu: { offset: [-0.9, 1.0, 0.5], rot: [0.4, 0.2, 0.3], delay: 0.12 },
  egg: { offset: [0.95, 0.85, 0.1], rot: [0.5, 0.3, -0.25], delay: 0.14 },
  extraEgg: { offset: [0.85, 1.1, 0.45], rot: [0.4, 0, 0.2], delay: 0.18 },
  scallions: { offset: [-1.0, 0.75, 0.15], rot: [0, 0.6, 0], delay: 0.2 },
  corn: { offset: [1.05, 0.55, 0.5], delay: 0.22 },
} satisfies Record<string, ExplodeConfig>;

function ProceduralBowl({ detail }: { detail: "high" | "low" }) {
  const high = detail === "high";
  return (
    <group name="NoodleBowl">
      <group name="Bowl">
        <BowlShell />
      </group>
      <Broth />

      <ExplodeGroup name="Noodles" {...PLACE.noodles} config={EXPLODE.noodles}>
        <Noodles strands={high ? 46 : 30} segments={high ? 90 : 56} />
      </ExplodeGroup>
      <ExplodeGroup name="Chopsticks" {...PLACE.chopsticks} config={EXPLODE.chopsticks}>
        <Chopsticks />
      </ExplodeGroup>
      <ExplodeGroup name="Egg" {...PLACE.egg} config={EXPLODE.egg}>
        <Egg />
      </ExplodeGroup>
      <ExplodeGroup name="Scallions" {...PLACE.scallions} config={EXPLODE.scallions}>
        <Scallions count={high ? 30 : 22} />
      </ExplodeGroup>
      <ExplodeGroup name="Nori" {...PLACE.nori} config={EXPLODE.nori}>
        <Nori />
      </ExplodeGroup>

      {/* Ekstra malzemeler: Customizer'daki seçimlere göre görünür/gizlenir */}
      <group name="Extras">
        <ExplodeGroup name="ExtraEgg" {...PLACE.extraEgg} config={EXPLODE.extraEgg}>
          <AppearGroup model="egg">
            <Egg />
          </AppearGroup>
        </ExplodeGroup>
        <ExplodeGroup name="Chashu" {...PLACE.chashu} config={EXPLODE.chashu}>
          <AppearGroup model="chashu">
            <Chashu />
          </AppearGroup>
        </ExplodeGroup>
        <ExplodeGroup name="ExtraNori" {...PLACE.extraNori} config={EXPLODE.extraNori}>
          <AppearGroup model="nori">
            <Nori />
          </AppearGroup>
        </ExplodeGroup>
        <ExplodeGroup name="Corn" {...PLACE.corn} config={EXPLODE.corn}>
          <AppearGroup model="corn">
            <Corn count={high ? 40 : 28} />
          </AppearGroup>
        </ExplodeGroup>
      </group>
    </group>
  );
}

const GLB_PARTS: { node: string; config: ExplodeConfig }[] = [
  { node: "Noodles", config: EXPLODE.noodles },
  { node: "Chopsticks", config: EXPLODE.chopsticks },
  { node: "Egg", config: EXPLODE.egg },
  { node: "Scallions", config: EXPLODE.scallions },
  { node: "Nori", config: EXPLODE.nori },
];

/** Hazır .glb modeli: adlandırılmış node'lar prosedürel kaseyle aynı patlatma hareketini yapar. */
function GlbBowl({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const root = useMemo(() => scene.clone(true), [scene]);
  const parts = useMemo(
    () =>
      GLB_PARTS.flatMap(({ node, config }, i) => {
        const obj = root.getObjectByName(node);
        return obj
          ? [{ obj, config, pos: obj.position.clone(), rot: obj.rotation.clone(), phase: i * 1.7 }]
          : [];
      }),
    [root],
  );

  useFrame((state) => {
    for (const p of parts) {
      applyExplode(p.obj, p.pos, p.rot, p.config, state.clock.elapsedTime, p.phase);
    }
  });

  return <primitive object={root} name="GlbBowl" />;
}

export default function NoodleBowl({ detail }: { detail: "high" | "low" }) {
  return MODEL_URL ? <GlbBowl url={MODEL_URL} /> : <ProceduralBowl detail={detail} />;
}
