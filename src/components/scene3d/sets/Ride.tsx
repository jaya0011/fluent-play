"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Buildings, StreetLamp, Tree } from "../city";
import { Beam, Box, Instances, Neon, Pbr, ReflectiveFloor, Sign, type Item } from "../kit";
import { looks, Person } from "../Person";
import { Sun } from "../Stage";

const BLOCK = 24;

/** The cab stays put while the town goes past; it stops at the café when the ride is over. */
export function Ride({ done }: { done: boolean }) {
  const town = useRef<THREE.Group>(null);
  const cafe = useRef<THREE.Group>(null);
  const car = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Group>(null);
  const speed = useRef(done ? 0 : 3.2);
  const travelled = useRef(0);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    speed.current = THREE.MathUtils.damp(speed.current, done ? 0 : 3.2, 1.1, dt);
    travelled.current += speed.current * dt;
    town.current!.children.forEach((block, i) => {
      block.position.x = ((((i * BLOCK - travelled.current + BLOCK) % (BLOCK * 2)) + BLOCK * 2) % (BLOCK * 2)) - BLOCK;
    });
    wheels.current!.children.forEach((wheel) => (wheel.rotation.z -= (speed.current * dt) / 0.34));
    car.current!.position.y = Math.sin(clock.elapsedTime * 11) * 0.006 * speed.current;
    if (cafe.current) cafe.current.position.x = 1.2 + speed.current * 3;
  });

  const dashes = useMemo<Item[]>(() => Array.from({ length: 16 }, (_, i) => ({ p: [-BLOCK / 2 + i * 1.5, 0.006, 1.6], s: [0.7, 0.008, 0.09] })), []);

  return (
    <>
      <hemisphereLight args={["#ffcfb0", "#2c2b45", 0.8]} />
      <Sun position={[4, 3.5, 5]} color="#ffc08a" intensity={2} />
      <ReflectiveFloor surface="asphalt" repeat={8} size={[30, 9]} mirror={0.6} position={[0, 0, 1]} />
      {/* pavement */}
      <Box size={[30, 0.1, 1.5]} position={[0, 0.05, -2.9]}>
        <Pbr surface="paving" repeat={[16, 1]} />
      </Box>

      <group ref={town}>
        {[0, 1].map((i) => (
          <group key={i}>
            <Buildings length={BLOCK} z={-4.6} seed={i + 4} />
            <Instances items={dashes} shadow={false}>
              <boxGeometry />
              <meshStandardMaterial color="#f5f0e0" roughness={0.6} />
            </Instances>
            {[-9, -3, 3, 9].map((x) => (
              <StreetLamp key={x} position={[x, 0.1, -2.8]} />
            ))}
            {[-6, 6].map((x) => (
              <Tree key={x} position={[x, 0.1, -3.2]} seed={x + 20 + i} />
            ))}
          </group>
        ))}
      </group>

      {done && (
        <group ref={cafe} position={[10, 0, -3.3]}>
          <Box size={[2.6, 2.3, 0.5]} position={[0, 1.15, 0]}>
            <Pbr surface="wood" color="#c99a78" />
          </Box>
          <Sign text="CAFÉ" size={[1.3, 0.42]} position={[0, 1.95, 0.27]} color="#ffd08a" glow={2.6} />
          <mesh position={[0.6, 0.85, 0.26]}>
            <planeGeometry args={[0.9, 1.1]} />
            <meshBasicMaterial color={[1.8, 1.25, 0.65]} toneMapped={false} />
          </mesh>
          <Neon color="#ff5da2" points={[[-1.25, 1.62, 0.3], [1.25, 1.62, 0.3]]} />
        </group>
      )}

      <group ref={car}>
        <Car wheels={wheels} />
        <group position={[0.45, 0.22, 0]} scale={0.88}>
          <Person look={looks.ramesh} at={[0, 0]} face={Math.PI / 2 - 0.9} pose="sit" speaks reacts torsoOnly />
        </group>
        <group position={[-0.6, 0.23, 0]} scale={0.84}>
          <Person look={looks.player} at={[0, 0]} face={Math.PI / 2 - 0.9} pose="sit" torsoOnly />
        </group>
      </group>
    </>
  );
}

function Car({ wheels }: { wheels: React.RefObject<THREE.Group | null> }) {
  const paint = <meshPhysicalMaterial color="#f5b301" metalness={0.35} roughness={0.28} clearcoat={1} clearcoatRoughness={0.05} />;
  return (
    <group>
      {/* lower body */}
      <Box size={[2.9, 0.6, 1.25]} radius={0.2} position={[0, 0.6, 0]}>
        {paint}
      </Box>
      <Box size={[1.75, 0.09, 1.16]} radius={0.04} position={[-0.15, 1.68, 0]}>
        {paint}
      </Box>
      {[
        [-1.1, -0.35],
        [-0.12, 0],
        [0.86, 0.45],
      ].map(([x, lean]) =>
        [-0.56, 0.56].map((z) => (
          <Box key={`${x}:${z}`} size={[0.07, 0.96, 0.06]} position={[x, 1.2, z]} rotation={[0, 0, lean]}>
            {paint}
          </Box>
        )),
      )}
      {/* windscreen */}
      <mesh position={[0.87, 1.2, 0]} rotation={[0, 0, 0.45]}>
        <boxGeometry args={[0.015, 0.9, 1.08]} />
        <meshPhysicalMaterial color="#cfe8ff" transparent opacity={0.16} roughness={0.02} metalness={0.5} />
      </mesh>
      <Box size={[0.42, 0.14, 0.2]} position={[-0.15, 1.8, 0]} color="#111827" />
      <Sign text="TAXI" size={[0.4, 0.13]} position={[-0.15, 1.8, 0.105]} color="#ffe27a" glow={3} />
      {/* head and tail lamps */}
      {[-0.42, 0.42].map((z) => (
        <group key={z}>
          <Box size={[0.05, 0.11, 0.22]} position={[1.45, 0.57, z]} color="#fff3c4" glow={6} />
          <Box size={[0.05, 0.1, 0.2]} position={[-1.45, 0.57, z]} color="#ff2d2d" glow={4} />
          <Beam position={[1.48, 0.57, z]} rotation={[0, 0, Math.PI / 2 - 0.14]} length={2.6} top={0.07} bottom={0.55} strength={0.22} color="#fff0bd" />
        </group>
      ))}
      <Neon color="#ffdd66" width={2} power={1.6} points={[[-1.3, 0.56, 0.64], [1.3, 0.56, 0.64]]} />
      <group ref={wheels}>
        {[-0.95, 0.95].map((x) =>
          [-0.62, 0.62].map((z) => (
            <group key={`${x}:${z}`} position={[x, 0.34, z]}>
              <mesh rotation-x={Math.PI / 2} castShadow>
                <cylinderGeometry args={[0.34, 0.34, 0.2, 36]} />
                <meshStandardMaterial color="#141414" roughness={0.85} />
              </mesh>
              <mesh rotation-x={Math.PI / 2}>
                <cylinderGeometry args={[0.2, 0.2, 0.215, 28]} />
                <meshStandardMaterial color="#d5d9e0" metalness={0.95} roughness={0.2} />
              </mesh>
              {[0, 1, 2].map((i) => (
                <mesh key={i} rotation-z={(i * Math.PI) / 3} position-z={Math.sign(z) * 0.112}>
                  <boxGeometry args={[0.36, 0.045, 0.008]} />
                  <meshStandardMaterial color="#4b5563" metalness={0.9} roughness={0.3} />
                </mesh>
              ))}
            </group>
          )),
        )}
      </group>
    </group>
  );
}
