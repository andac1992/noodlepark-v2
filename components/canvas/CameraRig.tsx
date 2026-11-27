"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { createPose, getPoses, samplePose } from "@/lib/poses";
import { rig } from "@/lib/rig";
import { scrollState } from "@/lib/scrollState";
import ContactShadow from "./ContactShadow";
import NoodleBowl from "./NoodleBowl";
import SteamParticles from "./SteamParticles";

const damp = THREE.MathUtils.damp;
const TARGET = createPose();
const LOOK = new THREE.Vector3(0, 0.2, 0);

/**
 * Scroll zaman çizelgesindeki pozu (kamera + kase) her karede yumuşatarak uygular.
 * Mouse parallax ve Customizer'daki sürükle-döndür bunun üstüne eklenir.
 * Öncelik -1: kase parçaları aynı karede güncel rig değerlerini okur.
 */
export default function CameraRig({ detail }: { detail: "high" | "low" }) {
  const bowlRef = useRef<THREE.Group>(null);
  const orientRef = useRef<THREE.Group>(null);
  const initialized = useRef(false);
  const size = useThree((s) => s.size);
  const poses = useMemo(
    () => getPoses(size.width / Math.max(size.height, 1)),
    [size.width, size.height],
  );

  useFrame((state, delta) => {
    const bowl = bowlRef.current;
    const orient = orientRef.current;
    if (!bowl || !orient) return;
    const dt = Math.min(delta, 1 / 20);
    samplePose(poses, scrollState.t, TARGET);
    const cam = state.camera;

    if (!initialized.current) {
      // İlk karede doğrudan hedef poza otur (sayfa ortasından yenilenirse kase uçmasın)
      cam.position.set(...TARGET.camPos);
      LOOK.set(...TARGET.camLook);
      bowl.position.set(...TARGET.bowlPos);
      bowl.scale.setScalar(TARGET.bowlScale);
      orient.rotation.set(...TARGET.bowlRot);
      rig.explode = TARGET.explode;
      rig.noodleLift = TARGET.noodleLift;
      rig.steam = TARGET.steam;
      rig.glow = TARGET.glow;
      rig.interact = TARGET.interact;
      initialized.current = true;
    }

    const lambda = scrollState.reducedMotion ? 12 : 3.2;

    cam.position.set(
      damp(cam.position.x, TARGET.camPos[0], lambda, dt),
      damp(cam.position.y, TARGET.camPos[1], lambda, dt),
      damp(cam.position.z, TARGET.camPos[2], lambda, dt),
    );
    LOOK.set(
      damp(LOOK.x, TARGET.camLook[0], lambda, dt),
      damp(LOOK.y, TARGET.camLook[1], lambda, dt),
      damp(LOOK.z, TARGET.camLook[2], lambda, dt),
    );
    cam.lookAt(LOOK);

    bowl.position.set(
      damp(bowl.position.x, TARGET.bowlPos[0], lambda, dt),
      damp(bowl.position.y, TARGET.bowlPos[1], lambda, dt),
      damp(bowl.position.z, TARGET.bowlPos[2], lambda, dt),
    );
    bowl.scale.setScalar(damp(bowl.scale.x, TARGET.bowlScale, lambda, dt));

    rig.explode = damp(rig.explode, TARGET.explode, lambda * 0.85, dt);
    rig.noodleLift = damp(rig.noodleLift, TARGET.noodleLift, lambda * 0.85, dt);
    rig.steam = damp(rig.steam, TARGET.steam, 2, dt);
    rig.glow = damp(rig.glow, TARGET.glow, 2.5, dt);
    rig.interact = damp(rig.interact, TARGET.interact, 4, dt);

    // Poz dönüşü + fare parallax'ı (gecikmeli) + sürükleme + hafif boşta salınım
    const time = state.clock.elapsedTime;
    const still = scrollState.reducedMotion;
    const parallax = still ? 0 : TARGET.parallax;
    const { pointer, drag } = scrollState;
    const rx = TARGET.bowlRot[0] - pointer.y * 0.16 * parallax + drag.pitch * rig.interact;
    const ry =
      TARGET.bowlRot[1] +
      pointer.x * 0.32 * parallax +
      drag.yaw * rig.interact +
      (still ? 0 : Math.sin(time * 0.35) * 0.05);
    const rz = TARGET.bowlRot[2] + pointer.x * 0.05 * parallax;
    orient.rotation.set(
      damp(orient.rotation.x, rx, 3.5, dt),
      damp(orient.rotation.y, ry, 3.5, dt),
      damp(orient.rotation.z, rz, 3.5, dt),
    );
    orient.position.y = still ? 0 : Math.sin(time * 0.9) * 0.025;
    rig.orientInverse.copy(orient.quaternion).invert();
  }, -1);

  return (
    <group ref={bowlRef} name="BowlRig">
      <group ref={orientRef} name="BowlOrient">
        <NoodleBowl detail={detail} />
      </group>
      <SteamParticles count={detail === "high" ? 140 : 60} />
      <ContactShadow />
    </group>
  );
}
