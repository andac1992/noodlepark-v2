"use client";

import { getShadowTexture } from "./bowl/textures";

/** Gerçek gölge haritası yerine kasenin altına yumuşak bir gölge lekesi (çok ucuz). */
export default function ContactShadow() {
  return (
    <mesh name="ContactShadow" rotation-x={-Math.PI / 2} position-y={-0.004} renderOrder={-1}>
      <planeGeometry args={[2.9, 2.9]} />
      <meshBasicMaterial
        map={getShadowTexture()}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
