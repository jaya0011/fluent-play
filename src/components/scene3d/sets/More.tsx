"use client";

import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Buildings } from "../city";
import { Beam, Box, Confetti, Instances, Motes, Neon, Pbr, Plant, Pop, ReflectiveFloor, Sign, type Item, type Vec } from "../kit";
import { looks, Person } from "../Person";
import { Sun } from "../Stage";
import { random } from "../textures";

type Props = { goalsMet: string[]; done: boolean; character: string };

/** Click the floor to walk there. */
function useWalk(start: [number, number]) {
  const [at, setAt] = useState(start);
  const walk = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return;
    setAt([THREE.MathUtils.clamp(e.point.x, -2.6, 2.6), THREE.MathUtils.clamp(e.point.z, 0.4, 1.9)]);
  };
  return [at, walk] as const;
}

/** One light dot for each goal reached. */
function Score({ count, position }: { count: number; position: Vec }) {
  return (
    <group position={position}>
      {Array.from({ length: count }, (_, i) => (
        <Pop key={i} position={[i * 0.17, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.05, 16, 12]} />
            <meshBasicMaterial color={[0.6, 4, 1.8]} toneMapped={false} />
          </mesh>
        </Pop>
      ))}
    </group>
  );
}

export function Restaurant({ goalsMet, done }: Props) {
  const [at, walk] = useWalk([-0.8, 0.6]);
  const dishes: Vec[] = [[0.75, 0.8, 0.15], [1.25, 0.8, -0.05], [1.3, 0.8, 0.3], [0.8, 0.8, -0.2]];
  return (
    <>
      <ambientLight intensity={0.35} color="#ffd9b0" />
      <Sun position={[-2, 4, 3]} color="#ffcf9a" intensity={1.3} />
      <ReflectiveFloor surface="wood" repeat={4} mirror={0.5} onClick={walk} />
      <mesh position={[0, 1.75, -2.2]} receiveShadow>
        <planeGeometry args={[8, 3.5]} />
        <Pbr surface="brick" repeat={[5, 2]} color="#b98d86" />
      </mesh>
      <Sign text="SPICE GARDEN" size={[2.2, 0.36]} position={[0, 2.6, -2.16]} color="#ffb4a0" glow={2.2} />
      <Neon color="#ff5d73" points={[[-1.3, 2.38, -2.16], [1.3, 2.38, -2.16]]} />
      {[[1.05, 0.05], [-2, -1.1]].map(([x, z]) => (
        <group key={x} position={[x, 0, z]}>
          <mesh position-y={0.76} castShadow receiveShadow>
            <cylinderGeometry args={[0.66, 0.66, 0.05, 40]} />
            <Pbr surface="fabric" repeat={3} color="#f3e3d3" />
          </mesh>
          <mesh position-y={0.38} castShadow>
            <cylinderGeometry args={[0.2, 0.5, 0.74, 32, 1, true]} />
            <Pbr surface="fabric" repeat={4} color="#8f2f3f" />
          </mesh>
          <mesh position-y={0.86}>
            <cylinderGeometry args={[0.028, 0.028, 0.14, 12]} />
            <meshStandardMaterial color="#fdf3dc" />
          </mesh>
          <mesh position-y={0.96} scale={[1, 1.8, 1]}>
            <sphereGeometry args={[0.016, 10, 8]} />
            <meshBasicMaterial color={[8, 4.5, 1.4]} toneMapped={false} />
          </mesh>
          <pointLight position-y={1.05} intensity={0.9} distance={2.5} color="#ffaa55" />
        </group>
      ))}
      {/* food arrives as the order goes well */}
      {dishes.slice(0, goalsMet.length).map((p, i) => (
        <Pop key={i} position={p}>
          <mesh castShadow>
            <cylinderGeometry args={[0.14, 0.1, 0.03, 28]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.15} />
          </mesh>
          <mesh position-y={0.025} scale={[1, 0.45, 1]}>
            <sphereGeometry args={[0.085, 20, 12]} />
            <meshStandardMaterial color={["#d97706", "#b91c1c", "#eab308", "#65a30d"][i]} roughness={0.6} />
          </mesh>
        </Pop>
      ))}
      <Score count={goalsMet.length} position={[-0.45, 2.1, -2.1]} />

      <Person look={looks.player} from={[-3, 1.6]} at={at} face={1.9} pose={done ? "cheer" : "idle"} />
      <Person look={looks.arjun} at={[0.25, -0.65]} face={-0.6} speaks reacts pose={done ? "wave" : "idle"} />
      {done && <Confetti position={[0, 1.5, 0.5]} />}
      {[-1.2, 1.2].map((x) => (
        <group key={x} position={[x, 2.5, -0.4]}>
          <mesh>
            <sphereGeometry args={[0.13, 20, 14]} />
            <meshBasicMaterial color={[4, 2.2, 1]} toneMapped={false} />
          </mesh>
          <Beam length={1.7} top={0.12} bottom={0.8} strength={0.14} />
        </group>
      ))}
      <Plant position={[2.7, 0, -1.4]} scale={1.7} seed={15} />
      <Motes />
    </>
  );
}

export function Clinic({ goalsMet, done }: Props) {
  const [at, walk] = useWalk([-0.9, 0.6]);
  const bottles = useMemo<Item[]>(() => {
    const rnd = random(61);
    return Array.from({ length: 36 }, (_, i) => ({
      p: [1.35 + (i % 12) * 0.11, 1.33 + Math.floor(i / 12) * 0.36, -1.9],
      c: ["#f8fafc", "#0ea5e9", "#f59e0b", "#22c55e"][Math.floor(rnd() * 4)],
    }));
  }, []);
  return (
    <>
      <ambientLight intensity={0.6} color="#eaf6ff" />
      <Sun position={[-3, 5, 3]} color="#f4fbff" />
      <ReflectiveFloor surface="tile" repeat={5} mirror={0.55} onClick={walk} />
      <mesh position={[0, 1.75, -2.05]} receiveShadow>
        <planeGeometry args={[8, 3.5]} />
        <Pbr surface="plaster" repeat={3} color="#b9dbd6" />
      </mesh>
      {/* green cross */}
      <Box size={[0.5, 0.17, 0.05]} position={[0, 2.45, -2]} color="#22c55e" glow={2.6} />
      <Box size={[0.17, 0.5, 0.05]} position={[0, 2.45, -2]} color="#22c55e" glow={2.6} />
      {[1.22, 1.58, 1.94].map((y) => (
        <Box key={y} size={[1.45, 0.035, 0.24]} position={[1.95, y, -1.92]} color="#f1f5f9" />
      ))}
      <Instances items={bottles}>
        <cylinderGeometry args={[0.035, 0.035, 0.17, 16]} />
        <meshPhysicalMaterial roughness={0.15} clearcoat={1} />
      </Instances>
      {/* examination bed */}
      <group position={[-2, 0, -1.35]}>
        <Box size={[1.6, 0.18, 0.65]} radius={0.07} position={[0, 0.62, 0]}>
          <Pbr surface="fabric" repeat={3} color="#7cc4d6" />
        </Box>
        <Box size={[0.36, 0.1, 0.5]} radius={0.05} position={[-0.55, 0.76, 0]} color="#f8fafc" />
        {[-0.7, 0.7].map((x) => (
          <Box key={x} size={[0.06, 0.52, 0.55]} position={[x, 0.27, 0]} color="#94a3b8" metal={0.9} rough={0.25} />
        ))}
      </group>
      {/* heart monitor */}
      <group position={[-0.95, 1.65, -1.95]}>
        <Box size={[0.8, 0.5, 0.05]} color="#0f172a" />
        <Neon color="#34d399" width={2.5} points={[[-0.33, 0, 0.04], [-0.12, 0, 0.04], [-0.07, 0.15, 0.04], [0, -0.13, 0.04], [0.06, 0, 0.04], [0.33, 0, 0.04]]} />
      </group>
      <Box size={[1.3, 0.05, 0.6]} position={[1.15, 0.76, -0.15]}>
        <Pbr surface="wood" color="#e2cdb5" />
      </Box>
      <Box size={[1.15, 0.73, 0.5]} position={[1.15, 0.37, -0.2]}>
        <Pbr surface="wood" />
      </Box>
      {goalsMet.includes("medicine") && (
        <Pop position={[0.7, 0.79, 0]}>
          <Box size={[0.14, 0.2, 0.09]} position={[0, 0.1, 0]} color="#f8fafc" />
          <Box size={[0.142, 0.06, 0.092]} position={[0, 0.1, 0]} color="#ef4444" />
        </Pop>
      )}
      <Score count={goalsMet.length} position={[-0.35, 2.05, -1.98]} />

      <Person look={looks.player} from={[-3, 1.6]} at={at} face={1.8} pose={done ? "cheer" : "idle"} />
      <Person look={looks.sen} at={[0.45, -0.55]} face={-0.6} speaks reacts pose={done ? "wave" : "idle"} />
      {done && <Confetti position={[0, 1.5, 0.5]} />}
      <Plant position={[2.7, 0, -0.9]} scale={1.3} seed={18} />
      <Motes color="#e0f2fe" />
    </>
  );
}

export function Station({ goalsMet, done, character }: Props) {
  const [at, walk] = useWalk([-0.8, 0.7]);
  const sleepers = useMemo<Item[]>(() => Array.from({ length: 40 }, (_, i) => ({ p: [-10 + i * 0.5, -0.01, -2.25], s: [0.16, 0.05, 1], c: "#5b4636" })), []);
  return (
    <>
      <hemisphereLight args={["#ffe0c0", "#4b3f3a", 1]} />
      <Sun position={[-4, 4, 4]} color="#ffc48a" intensity={2} />
      <ReflectiveFloor surface="paving" repeat={6} size={[18, 4]} mirror={0.4} position={[0, 0, 0.5]} onClick={walk} />
      <Neon color="#ffd60a" width={4} power={1.6} points={[[-8, 0.02, -1.42], [8, 0.02, -1.42]]} />
      <Instances items={sleepers}>
        <boxGeometry />
        <Pbr surface="wood" />
      </Instances>
      {[-2.55, -1.95].map((z) => (
        <Box key={z} size={[20, 0.06, 0.06]} position={[0, 0.04, z]} color="#cbd5e1" metal={1} rough={0.2} />
      ))}
      <Buildings z={-6} seed={33} length={22} />
      <Train arriving={done} />
      {/* platform sign */}
      <group position={[-0.9, 0, -1.25]}>
        <mesh position-y={1.2} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 2.4, 12]} />
          <meshStandardMaterial color="#1f2937" metalness={0.8} />
        </mesh>
        <Box size={[1.15, 0.34, 0.06]} position={[0, 2.35, 0]} color="#1e3a8a" />
        <Sign text="PLATFORM 3" size={[1.05, 0.26]} position={[0, 2.35, 0.04]} glow={1.6} />
      </group>
      {/* counter */}
      <Box size={[1.7, 1, 0.45]} position={[1.3, 0.5, -0.15]}>
        <Pbr surface="wood" color="#9ab" />
      </Box>
      <Box size={[1.8, 0.06, 0.55]} position={[1.3, 1.03, -0.15]}>
        <Pbr surface="marble" />
      </Box>
      <Sign text={character === "Mr. Das" ? "TICKETS" : "HELP DESK"} size={[1.1, 0.26]} position={[1.3, 0.72, 0.085]} color="#ffe9a8" glow={1.8} />
      <Score count={goalsMet.length} position={[0.9, 2.15, -0.6]} />

      <Person look={looks.player} from={[-3.2, 1.5]} at={at} face={1.8} pose={done ? "cheer" : "idle"} />
      <Person look={character === "Mr. Das" ? looks.das : looks.khan} at={[0.95, -0.65]} face={-0.55} speaks reacts pose={done ? "wave" : "idle"} />
      {done && <Confetti position={[0, 1.5, 0.6]} />}
      <Motes color="#ffe1b8" />
    </>
  );
}

/** Pulls into the platform when the mission is complete. */
function Train({ arriving }: { arriving: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    group.current!.position.x = THREE.MathUtils.damp(group.current!.position.x, arriving ? 0 : -16, 0.9, delta);
  });
  return (
    <group ref={group} position={[-16, 0, -2.25]} visible>
      {[-3.3, 0, 3.3].map((x) => (
        <group key={x} position-x={x}>
          <Box size={[3.15, 1.5, 0.9]} radius={0.16} position={[0, 0.95, 0]} color="#1d4ed8" metal={0.6} rough={0.3} />
          <Box size={[3.16, 0.14, 0.91]} position={[0, 0.62, 0]} color="#fbbf24" metal={0.4} />
          {[-1.05, -0.35, 0.35, 1.05].map((w) => (
            <Box key={w} size={[0.45, 0.45, 0.02]} position={[w, 1.25, 0.46]} color="#ffe2a8" glow={1.8} />
          ))}
        </group>
      ))}
    </group>
  );
}
