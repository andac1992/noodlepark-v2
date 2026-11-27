"use client";

/** İki ahşap yemek çubuğu: incelen gövde ve laklı arka uç. Uçlar birbirine yaklaşır. */
export default function Chopsticks() {
  return (
    <group name="ChopstickPair">
      {[-1, 1].map((side) => (
        <group key={side} position={[0, 0, side * 0.045]} rotation={[0, -side * 0.025, 0]}>
          {/* Silindirin ince ucu -X yönüne bakar */}
          <mesh rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.012, 0.024, 2.4, 14]} />
            <meshStandardMaterial color="#BF8A55" roughness={0.55} />
          </mesh>
          <mesh rotation-z={Math.PI / 2} position-x={0.92}>
            <cylinderGeometry args={[0.0222, 0.0248, 0.56, 14]} />
            <meshPhysicalMaterial color="#2A1610" roughness={0.3} clearcoat={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
