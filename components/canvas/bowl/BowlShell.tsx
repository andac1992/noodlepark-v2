"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { BAND_HEIGHTS, bandRadius, INNER_POINTS, OUTER_POINTS } from "./geometry";

/** Seramik kase: koyu sırlı dış yüzey, krem iç yüzey ve iki dekoratif sır bandı. */
export default function BowlShell() {
  const outer = useMemo(() => new THREE.LatheGeometry(OUTER_POINTS, 96), []);
  const inner = useMemo(() => new THREE.LatheGeometry(INNER_POINTS, 96), []);

  useEffect(
    () => () => {
      outer.dispose();
      inner.dispose();
    },
    [outer, inner],
  );

  return (
    <group name="BowlShell">
      <mesh geometry={outer} name="BowlOuter">
        <meshPhysicalMaterial
          color="#2A2830"
          roughness={0.34}
          clearcoat={1}
          clearcoatRoughness={0.16}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={inner} name="BowlInner">
        <meshPhysicalMaterial
          color="#EFE5D3"
          roughness={0.32}
          clearcoat={0.7}
          clearcoatRoughness={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>
      {BAND_HEIGHTS.map((y, i) => (
        <mesh key={y} position-y={y} rotation-x={Math.PI / 2} name={`GlazeBand${i}`}>
          <torusGeometry args={[bandRadius(y), i === 0 ? 0.008 : 0.004, 8, 128]} />
          <meshStandardMaterial color="#C2461F" roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}
