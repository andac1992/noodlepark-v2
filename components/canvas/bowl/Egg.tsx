"use client";

import { getEggCutTexture } from "./textures";

/** Yarım ajitama yumurta: soya marineli dış kubbe ve kıvamlı sarılı kesit yüzü. */
export default function Egg() {
  return (
    <group name="EggHalf">
      {/* Kubbe aşağı bakar, et suyunun içinde kalır */}
      <mesh scale={[0.19, 0.14, 0.26]} rotation-x={Math.PI}>
        <sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#C98A4B"
          roughness={0.36}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
        />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} scale={[0.19, 0.26, 1]} position-y={0.002}>
        <circleGeometry args={[1, 48]} />
        <meshPhysicalMaterial
          map={getEggCutTexture()}
          roughness={0.3}
          clearcoat={0.8}
          clearcoatRoughness={0.15}
        />
      </mesh>
    </group>
  );
}
