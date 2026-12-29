"use client";

import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Buildings } from "../city";
import { Beam, Box, Confetti, Instances, Motes, Neon, Pbr, Plant, Pop, ReflectiveFloor, Sign, type Item, type Vec } from "../kit";
import { looks, Person, type Look } from "../Person";
import { Sun } from "../Stage";
import { random } from "../textures";

type Props = { goalsMet: string[]; done: boolean };

/** Click the floor to walk there. */
function useWalk(start: [number, number]) {
  const [at, setAt] = useState(start);
  const walk = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return;
    setAt([THREE.MathUtils.clamp(e.point.x, -2.6, 2.6), THREE.MathUtils.clamp(e.point.z, 0.45, 2)]);
  };
  return [at, walk] as const;
}

/** Buy milk at the corner shop. */
export function Shop({ goalsMet, done }: Props) {
  const [at, walk] = useWalk([-0.9, 0.65]);
  const stock = useMemo(() => {
    const rnd = random(31);
    const packets: Item[] = [];
    const bottles: Item[] = [];
    const colors = ["#e11d48", "#f59e0b", "#059669", "#2563eb", "#7c3aed", "#f8fafc"];
    [0.75, 1.3, 1.85, 2.4].forEach((y, row) => {
      for (let x = -2.2; x < 2.4; x += 0.19) {
        const c = colors[Math.floor(rnd() * colors.length)];
        if (row % 2) bottles.push({ p: [x, y + 0.16, -1.85], c });
        else packets.push({ p: [x, y + 0.14, -1.85], s: [0.15, 0.24 + rnd() * 0.08, 0.1], r: [0, (rnd() - 0.5) * 0.2, 0], c });
      }
    });
    return { packets, bottles };
  }, []);
  return (
    <>
      <ambientLight intensity={0.55} color="#fff1dc" />
      <Sun position={[2, 4, 4]} />
      <ReflectiveFloor surface="tile" repeat={5} onClick={walk} />
      <mesh position={[0, 1.75, -2.05]} receiveShadow>
        <planeGeometry args={[8, 3.5]} />
        <Pbr surface="plaster" repeat={3} color="#7fb6a4" />
      </mesh>
      {[0.72, 1.27, 1.82, 2.37].map((y) => (
        <Box key={y} size={[4.8, 0.05, 0.3]} position={[0.1, y, -1.87]}>
          <Pbr surface="wood" />
        </Box>
      ))}
      <Instances items={stock.packets}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.45} />
      </Instances>
      <Instances items={stock.bottles}>
        <capsuleGeometry args={[0.055, 0.18, 6, 14]} />
        <meshPhysicalMaterial roughness={0.1} clearcoat={1} />
      </Instances>
      <Sign text="GUPTA STORE" size={[2.2, 0.36]} position={[0, 2.85, -1.8]} color="#ffe9a8" glow={2} />
      <Neon color="#ffb347" points={[[-1.2, 2.66, -1.8], [1.2, 2.66, -1.8]]} />

      <Box size={[2.6, 1, 0.55]} position={[0.9, 0.5, -0.1]}>
        <Pbr surface="wood" />
      </Box>
      <Box size={[2.72, 0.06, 0.66]} position={[0.9, 1.03, -0.1]}>
        <Pbr surface="marble" />
      </Box>

      {goalsMet.includes("milk") && (
        <Pop position={[0.15, 1.06, 0]}>
          <Box size={[0.14, 0.26, 0.12]} position={[0, 0.13, 0]} color="#f8fafc" rough={0.35} />
          <Box size={[0.142, 0.08, 0.122]} position={[0, 0.11, 0]} color="#2563eb" />
          <mesh position-y={0.29} rotation-y={Math.PI / 4} castShadow>
            <coneGeometry args={[0.095, 0.07, 4]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </Pop>
      )}
      {goalsMet.includes("price") && (
        <Pop position={[0.55, 1.2, 0.1]}>
          <Box size={[0.3, 0.18, 0.02]} color="#fde047" />
          <Sign text="₹ 32" size={[0.28, 0.14]} position={[0, 0, 0.012]} color="#111" />
        </Pop>
      )}
      {goalsMet.includes("pay") && (
        <Pop position={[1, 1.07, 0.1]}>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[(i % 2) * 0.07, i * 0.012, 0]} castShadow>
              <cylinderGeometry args={[0.05, 0.05, 0.011, 24]} />
              <meshStandardMaterial color="#f5c542" metalness={1} roughness={0.25} />
            </mesh>
          ))}
        </Pop>
      )}

      <Person look={looks.player} from={[-3, 1.7]} at={at} face={2.1} pose={done ? "cheer" : "idle"} />
      <Person look={looks.gupta} at={[0.6, -0.75]} face={-0.55} speaks reacts pose={done ? "wave" : "idle"} />
      {done && <Confetti position={[0, 1.4, 0.5]} />}
      <Plant position={[-2.7, 0, -1.3]} scale={1.5} seed={3} />
      <pointLight position={[0, 2.6, 0.2]} intensity={5} distance={5} color="#ffdca8" />
      <Motes />
    </>
  );
}

/** Tell the manager you will be late. */
export function Office({ goalsMet, done, meeting, host = looks.anita }: Props & { meeting?: boolean; host?: Look }) {
  const [at, walk] = useWalk([-0.7, 0.8]);
  return (
    <>
      <ambientLight intensity={0.5} color="#dcebff" />
      <Sun position={[-3, 5, 3]} color="#eaf3ff" />
      <ReflectiveFloor surface="tile" repeat={3} mirror={0.75} onClick={walk} />
      {/* glass wall with the city behind it */}
      <Buildings z={-6.5} seed={21} length={18} />
      {[-4, -2.4, -0.8, 0.8, 2.4, 4].map((x) => (
        <Box key={x} size={[0.06, 3.2, 0.08]} position={[x, 1.6, -2.3]} color="#2a3240" metal={0.9} rough={0.3} />
      ))}
      <mesh position={[0, 1.6, -2.3]}>
        <planeGeometry args={[8, 3.2]} />
        <meshPhysicalMaterial color="#bfdcff" transparent opacity={0.12} roughness={0.02} metalness={0.6} />
      </mesh>

      <Clock position={[-1.5, 2.3, -2.2]} />
      <Desk position={[1.35, 0, -0.35]} />
      <Desk position={[-2.2, 0, -1.4]} />

      {goalsMet.includes("when") && (
        <Pop position={[0.2, 2.35, -0.6]}>
          <Box size={[1.05, 0.36, 0.03]} color="#111827" />
          <Sign text="ETA 10:30" size={[0.95, 0.28]} position={[0, 0, 0.02]} color="#4ade80" glow={2} />
        </Pop>
      )}

      <Person look={looks.player} from={[-3, 1.6]} at={at} face={1.4} pose={done ? "cheer" : meeting ? "idle" : "phone"} />
      <Person look={host} at={[0.65, 0.15]} face={-0.8} speaks reacts />
      {done && <Confetti position={[0, 1.4, 0.6]} />}
      <Plant position={[2.7, 0, -1.6]} scale={1.8} seed={6} />
      <Neon color="#6ea8ff" width={3} points={[[-3.5, 3, -2.2], [3.5, 3, -2.2]]} />
      <Motes color="#dbeafe" />
    </>
  );
}

function Desk({ position }: { position: Vec }) {
  return (
    <group position={position}>
      <Box size={[1.25, 0.05, 0.6]} position={[0, 0.76, 0]}>
        <Pbr surface="wood" color="#d8bfa6" />
      </Box>
      {[-0.55, 0.55].map((x) => (
        <Box key={x} size={[0.05, 0.75, 0.5]} position={[x, 0.37, 0]} color="#374151" metal={0.8} />
      ))}
      <Box size={[0.55, 0.34, 0.03]} position={[0, 1.08, -0.12]} color="#111827" metal={0.6} rough={0.25} />
      <Box size={[0.5, 0.29, 0.005]} position={[0, 1.08, -0.1]} color="#3b82f6" glow={1.3} />
      <Box size={[0.05, 0.14, 0.05]} position={[0, 0.85, -0.13]} color="#1f2937" metal={0.8} />
      <Box size={[0.4, 0.02, 0.14]} position={[0, 0.8, 0.13]} color="#e5e7eb" />
    </group>
  );
}

function Clock({ position }: { position: Vec }) {
  const hand = useRef<THREE.Group>(null);
  useFrame(({ clock }) => (hand.current!.rotation.z = -clock.elapsedTime * 0.5));
  return (
    <group position={position}>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.34, 0.34, 0.05, 48]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.34, 0.028, 12, 48]} />
        <meshStandardMaterial color="#1f2937" metalness={0.9} roughness={0.25} />
      </mesh>
      <group ref={hand} position-z={0.04}>
        <Box size={[0.022, 0.27, 0.008]} position={[0, 0.11, 0]} color="#dc2626" />
      </group>
      <Box size={[0.03, 0.18, 0.008]} position={[0.07, 0.04, 0.032]} rotation={[0, 0, -1]} color="#111827" />
    </group>
  );
}

/** Phone the cab company from the living room. */
export function Home({ goalsMet, done }: Props) {
  const [at, walk] = useWalk([-0.3, 0.6]);
  const books = useMemo<Item[]>(() => {
    const rnd = random(51);
    return Array.from({ length: 34 }, (_, i) => ({
      p: [-2.75 + (i % 17) * 0.065, i < 17 ? 1.62 : 2.12, -1.92],
      s: [0.05, 0.24 + rnd() * 0.1, 0.18],
      c: ["#7c2d12", "#1e3a8a", "#14532d", "#a16207", "#581c87"][Math.floor(rnd() * 5)],
    }));
  }, []);
  return (
    <>
      <ambientLight intensity={0.4} color="#ffe8cc" />
      <Sun position={[3, 4, 3]} color="#ffd9a8" />
      <ReflectiveFloor surface="wood" repeat={4} mirror={0.4} onClick={walk} />
      <mesh position={[0, 1.75, -2.1]} receiveShadow>
        <planeGeometry args={[8, 3.5]} />
        <Pbr surface="plaster" repeat={3} color="#d9c2e8" />
      </mesh>
      {/* window onto the street, where the cab arrives */}
      <group position={[1.3, 1.6, -2.07]}>
        <mesh>
          <planeGeometry args={[2, 1.4]} />
          <meshBasicMaterial color="#6f9fd8" toneMapped={false} />
        </mesh>
        {done && <ArrivingCab />}
        {[-1, 0, 1].map((x) => (
          <Box key={x} size={[0.07, 1.5, 0.1]} position={[x, 0, 0.05]} color="#f8fafc" />
        ))}
        {[-0.72, 0.72].map((y) => (
          <Box key={y} size={[2.1, 0.07, 0.1]} position={[0, y, 0.05]} color="#f8fafc" />
        ))}
      </group>
      <Beam position={[1.3, 2.3, -1.8]} rotation={[-0.8, 0, -0.3]} length={2.8} top={0.4} bottom={1.1} strength={0.12} />

      {[1.47, 1.97].map((y) => (
        <Box key={y} size={[1.3, 0.04, 0.25]} position={[-2.23, y, -1.93]}>
          <Pbr surface="wood" />
        </Box>
      ))}
      <Instances items={books}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.6} />
      </Instances>
      {/* sofa */}
      <group position={[-1.6, 0, -1.25]}>
        <Box size={[1.9, 0.3, 0.75]} radius={0.12} position={[0, 0.3, 0]}>
          <Pbr surface="fabric" repeat={4} color="#4b6cb7" />
        </Box>
        <Box size={[1.9, 0.6, 0.25]} radius={0.12} position={[0, 0.62, -0.3]}>
          <Pbr surface="fabric" repeat={4} color="#4b6cb7" />
        </Box>
        {[-0.95, 0.95].map((x) => (
          <Box key={x} size={[0.24, 0.55, 0.75]} radius={0.11} position={[x, 0.42, 0]}>
            <Pbr surface="fabric" repeat={2} color="#3f5ba0" />
          </Box>
        ))}
      </group>
      {/* floor lamp */}
      <group position={[-0.35, 0, -1.6]}>
        <mesh position-y={0.8} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 1.6, 10]} />
          <meshStandardMaterial color="#111827" metalness={0.9} />
        </mesh>
        <mesh position-y={1.65}>
          <cylinderGeometry args={[0.13, 0.22, 0.28, 28, 1, true]} />
          <meshStandardMaterial color="#ffd9a0" emissive="#ffb45e" emissiveIntensity={1.6} side={THREE.DoubleSide} />
        </mesh>
        <pointLight position-y={1.55} intensity={4} distance={4} color="#ffbe70" />
        <Beam position-y={1.52} length={1.5} top={0.18} bottom={0.75} strength={0.14} />
      </group>

      {["cab", "pickup", "when"].map((id, i) =>
        goalsMet.includes(id) ? (
          <Pop key={id} position={[-1.7, 2.55 - i * 0.32, -0.9]}>
            <Box size={[0.95, 0.27, 0.03]} color="#111827" />
            <Sign text={["🚕 Cab", "📍 Pickup", "🕒 Time"][i] + " ✓"} size={[0.88, 0.22]} position={[0, 0, 0.02]} color="#4ade80" glow={1.6} />
          </Pop>
        ) : null,
      )}

      <Person look={looks.player} from={[-3, 1.6]} at={at} face={0.25} pose={done ? "cheer" : "phone"} speaks reacts />
      {done && <Confetti position={[0, 1.4, 0.6]} />}
      <Plant position={[2.7, 0, -1.3]} scale={1.6} seed={9} />
      <Motes />
    </>
  );
}

function ArrivingCab() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    group.current!.position.x = THREE.MathUtils.damp(group.current!.position.x, 0, 1.4, delta);
  });
  return (
    <group ref={group} position={[0.65, -0.38, 0.02]}>
      <Box size={[0.62, 0.17, 0.02]} radius={0.01} color="#f5b301" />
      <Box size={[0.36, 0.14, 0.02]} radius={0.01} position={[-0.02, 0.15, 0]} color="#f5b301" />
      {[-0.19, 0.19].map((x) => (
        <mesh key={x} position={[x, -0.1, 0.02]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.075, 0.075, 0.02, 20]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      ))}
    </group>
  );
}
