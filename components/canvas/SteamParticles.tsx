"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { rig } from "@/lib/rig";
import { createRng } from "@/lib/rng";
import { scrollState } from "@/lib/scrollState";
import { useNoodleStore } from "@/store/useNoodleStore";
import { BROTH_Y } from "./bowl/geometry";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uScale;
  uniform float uHeight;
  uniform float uMaxSize;
  attribute float aSeed;
  attribute float aSpeed;
  varying float vLife;
  varying float vNear;

  void main() {
    float life = fract(uTime * aSpeed + aSeed);
    vec3 p = position;
    // Yükselirken dışa açılır, kıvrılarak savrulur
    p.xz *= 1.0 + life * 0.7;
    p.y += life * uHeight;
    float swirl = aSeed * 6.2831 + uTime * 0.35;
    p.x += sin(life * 4.0 + aSeed * 13.0) * 0.16 * life + cos(swirl) * 0.06 * life;
    p.z += cos(life * 3.2 + aSeed * 7.0) * 0.12 * life;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    // Kameraya çok yaklaşan parçacık ekranı kaplamasın: boyutu sınırla ve soldur
    gl_PointSize = min(uSize * (0.35 + life * 1.25) * uScale / -mv.z, uMaxSize);
    vLife = life;
    vNear = smoothstep(1.2, 2.8, -mv.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying float vLife;
  varying float vNear;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float soft = smoothstep(0.5, 0.0, d);
    soft *= soft;
    float fade = smoothstep(0.0, 0.15, vLife) * (1.0 - smoothstep(0.5, 1.0, vLife));
    float alpha = soft * fade * vNear * 0.11 * uIntensity;
    if (alpha < 0.002) discard;
    gl_FragColor = vec4(uColor, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const STEAM_WHITE = new THREE.Color("#F4ECE2");
const STEAM_EMBER = new THREE.Color("#FF9C7A");
const tmpColor = new THREE.Color();

/** Kaseden yükselen yarı saydam 3D buhar: tek Points + ShaderMaterial, tek draw call. */
export default function SteamParticles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const camera = useThree((s) => s.camera);

  const geometry = useMemo(() => {
    const rng = createRng(99);
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    const speed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(rng()) * 0.55;
      const a = rng() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = 0;
      pos[i * 3 + 2] = Math.sin(a) * r;
      seed[i] = rng();
      speed[i] = 0.09 + rng() * 0.08;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    g.setAttribute("aSpeed", new THREE.BufferAttribute(speed, 1));
    return g;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0.7 },
          uColor: { value: STEAM_WHITE.clone() },
          uSize: { value: 0.42 },
          uScale: { value: 800 },
          uHeight: { value: 2.0 },
          uMaxSize: { value: 160 },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame((_, delta) => {
    const p = points.current;
    if (!p) return;
    const u = (p.material as THREE.ShaderMaterial).uniforms;
    const dt = Math.min(delta, 0.05);
    u.uTime.value += dt * (scrollState.reducedMotion ? 0.4 : 1);

    // Acılık arttıkça buhar yoğunlaşır ve kor kırmızısına döner
    const spice = (useNoodleStore.getState().spice - 1) / 4;
    u.uIntensity.value = rig.steam * (0.9 + spice * 0.35);
    tmpColor.copy(STEAM_WHITE).lerp(STEAM_EMBER, spice * 0.8);
    (u.uColor.value as THREE.Color).lerp(tmpColor, 1 - Math.exp(-4 * dt));

    // Nokta boyutu: ekran yüksekliği, DPR ve kasenin ölçeğine göre
    const fov = camera instanceof THREE.PerspectiveCamera ? camera.fov : 35;
    const parentScale = p.parent?.scale.x ?? 1;
    u.uScale.value = (size.height / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2))) * dpr * parentScale;
    u.uMaxSize.value = size.height * dpr * 0.2;
  });

  return (
    <points
      ref={points}
      geometry={geometry}
      material={material}
      position={[0, BROTH_Y, 0]}
      name="Steam"
      frustumCulled={false}
    />
  );
}
