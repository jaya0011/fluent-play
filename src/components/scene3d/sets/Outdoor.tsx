"use client";

import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Buildings, StreetLamp, Tree } from "../city";
import { Box, Confetti, Instances, Motes, Neon, Pbr, Plant, Pop, ReflectiveFloor, Sign, type Item, type Vec } from "../kit";
import { looks, Person } from "../Person";
import { Sun } from "../Stage";
import { random } from "../textures";

type Props = { goalsMet: string[]; done: boolean };

/** Click the ground to walk there. */
function useWalk(start: [number, number]) {
  const [at, setAt] = useState(start);
  const walk = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return;
    setAt([THREE.MathUtils.clamp(e.point.x, -3, 3), THREE.MathUtils.clamp(e.point.z, -0.6, 2)]);
  };
  return [at, walk] as const;
}

/** Ask a passer-by the way to the office. */
export function Street({ goalsMet, done }: Props) {
  const [at, walk] = useWalk([-0.7, 0.6]);
  return (
    <>
      <hemisphereLight args={["#cfe4ff", "#6b5648", 1]} />
      <Sun position={[-4, 5, 3]} color="#ffe4bd" intensity={2.2} />
      <ReflectiveFloor surface="paving" repeat={7} size={[18, 6]} mirror={0.35} position={[0, 0, 0.5]} onClick={walk} />
      <Box size={[18, 0.04, 2]} position={[0, -0.01, -3.4]}>
        <Pbr surface="asphalt" repeat={[10, 1]} />
      </Box>
      <Buildings z={-5.6} seed={9} length={20} />

      <group position={[2.4, 0, -2.1]}>
        <Box size={[1.7, 3, 0.6]} position={[0, 1.5, 0]} color="#2b4a63" metal={0.85} rough={0.12} />
        <Sign text="OFFICE" size={[1.3, 0.36]} position={[0, 2.35, 0.31]} color="#8ff0ff" glow={2.4} />
        <Box size={[0.6, 1.1, 0.04]} position={[0, 0.55, 0.31]} color="#ffd08a" glow={done ? 3.5 : 0.6} />
        {done && <Neon color="#3dffa0" points={[[-0.4, 0.02, 0.36], [-0.4, 1.2, 0.36], [0.4, 1.2, 0.36], [0.4, 0.02, 0.36]]} />}
      </group>

      {goalsMet.includes("way") && (
        <Pop position={[1.25, 0, -0.6]}>
          <mesh position-y={0.65} castShadow>
            <cylinderGeometry args={[0.025, 0.03, 1.3, 10]} />
            <meshStandardMaterial color="#374151" metalness={0.8} />
          </mesh>
          <Box size={[0.75, 0.24, 0.05]} position={[0.1, 1.38, 0]} color="#0f766e" />
          <Sign text="OFFICE →" size={[0.7, 0.2]} position={[0.1, 1.38, 0.03]} color="#fff" glow={1.3} />
        </Pop>
      )}
      {/* a glowing path to follow once you know the way */}
      {goalsMet.includes("way") && <Neon color="#38e1ff" width={5} points={[[-0.2, 0.02, 0.9], [1.4, 0.02, 0.2], [2.4, 0.02, -1.7]]} />}

      <Person look={looks.player} from={[-3.4, 1.2]} at={done ? [2.4, -1.3] : at} face={1.2} />
      <Person look={looks.priya} at={[0.5, 0.35]} face={-0.75} speaks reacts pose={done ? "wave" : "idle"} />
      {done && <Confetti position={[0.2, 1.4, 0.6]} />}

      <StreetLamp position={[-2.7, 0, -1.4]} />
      <Tree position={[-1.4, 0, -2]} seed={4} />
      <Tree position={[4.1, 0, -1.3]} seed={6} />
      <Plant position={[1.45, 0, -1.6]} scale={1.1} seed={8} />
      <Motes color="#fff6d8" />
    </>
  );
}

/** A friend's message, read on a park bench. */
export function Park({ goalsMet, done }: Props) {
  const [at, walk] = useWalk([0, 0.5]);
  const grass = useMemo<Item[]>(() => {
    const rnd = random(41);
    return Array.from({ length: 1400 }, () => {
      let x = (rnd() - 0.5) * 12;
      const z = -3.5 + rnd() * 5.5;
      if (Math.abs(x) < 1.3 && z > -0.6) x += x < 0 ? -1.6 : 1.6;
      return {
        p: [x, 0.06, z] as Vec,
        r: [(rnd() - 0.5) * 0.5, rnd() * 3, (rnd() - 0.5) * 0.5] as Vec,
        s: 0.6 + rnd() * 0.9,
        c: ["#5e9b45", "#7ab556", "#4b8238"][Math.floor(rnd() * 3)],
      };
    });
  }, []);
  const bubbles = [
    { goal: "answer", text: "Yes, I'm coming!", p: [-1.05, 1.95, 0.2] as Vec },
    { goal: "time", text: "7 o'clock?", p: [1.1, 2.15, 0.2] as Vec },
    { goal: "place", text: "See you there!", p: [1.15, 1.55, 0.4] as Vec },
  ];
  return (
    <>
      <hemisphereLight args={["#d6ecff", "#4c6b34", 1.1]} />
      <Sun position={[3, 5, 3]} color="#ffe8b8" intensity={2.1} />
      <mesh rotation-x={-Math.PI / 2} position-y={-0.01} receiveShadow onClick={walk}>
        <planeGeometry args={[24, 14]} />
        <Pbr surface="grass" repeat={[10, 6]} />
      </mesh>
      <Instances items={grass} shadow={false}>
        <coneGeometry args={[0.018, 0.16, 4]} />
        <meshStandardMaterial roughness={0.8} />
      </Instances>
      {/* pond */}
      <group position={[-2.2, 0, -0.6]}>
        <ReflectiveFloor surface="plaster" size={[2.4, 2.4]} mirror={0.95} position-y={0.012} scale={[1, 0.65, 1]} />
        <mesh rotation-x={-Math.PI / 2} position-y={0.03} scale={[1, 0.65, 1]} receiveShadow>
          <ringGeometry args={[0.98, 1.75, 48]} />
          <Pbr surface="paving" repeat={3} />
        </mesh>
      </group>

      <group position={[0, 0, -0.45]}>
        <Box size={[1.6, 0.07, 0.45]} position={[0, 0.45, 0]}>
          <Pbr surface="wood" />
        </Box>
        <Box size={[1.6, 0.35, 0.06]} position={[0, 0.82, -0.22]} rotation={[-0.15, 0, 0]}>
          <Pbr surface="wood" />
        </Box>
        {[-0.7, 0.7].map((x) => (
          <Box key={x} size={[0.07, 0.45, 0.4]} position={[x, 0.22, 0]} color="#1f2937" metal={0.8} />
        ))}
      </group>

      {done ? (
        <Person look={looks.player} from={[0, -0.2]} at={at} pose="cheer" />
      ) : (
        <Person look={looks.player} at={[0, -0.35]} pose="sit" speaks reacts />
      )}

      {bubbles.map((b) =>
        goalsMet.includes(b.goal) ? (
          <Pop key={b.goal} position={b.p}>
            <Floating>
              <Box size={[1.05, 0.34, 0.04]} radius={0.02} color="#25d366" />
              <Sign text={b.text} size={[0.98, 0.26]} position={[0, 0, 0.025]} color="#04230f" />
            </Floating>
          </Pop>
        ) : null,
      )}
      {done && <Confetti position={[0, 1.6, 0.5]} />}

      <Tree position={[-3, 0, -2.6]} seed={12} />
      <Tree position={[-1, 0, -3.3]} seed={13} />
      <Tree position={[2, 0, -2.4]} seed={14} />
      <Tree position={[3.8, 0, -3]} seed={15} />
      <Buildings z={-7.5} seed={17} length={22} />
      <StreetLamp position={[1.8, 0, -1]} />
      <Motes count={160} color="#fff3b0" />
    </>
  );
}

function Floating({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => (group.current!.position.y = Math.sin(clock.elapsedTime * 1.8 + group.current!.id) * 0.04));
  return <group ref={group}>{children}</group>;
}
