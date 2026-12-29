"use client";

import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Beam, Box, Confetti, Instances, Motes, Neon, Pbr, Plant, Pop, ReflectiveFloor, Sign, type Item, type Vec } from "../kit";
import { looks, Person } from "../Person";
import { Sun } from "../Stage";
import { random } from "../textures";

export function Cafe({ goalsMet, done }: { goalsMet: string[]; done: boolean }) {
  const drink = goalsMet.includes("drink");
  const [served, setServed] = useState(drink);
  const [walkTo, setWalkTo] = useState<[number, number]>([-0.75, 0.55]);
  // Meera goes to the machine to make the drink, then brings it back.
  const making = drink && !served;
  useEffect(() => {
    if (!drink) return;
    const timer = setTimeout(() => setServed(true), 3400);
    return () => clearTimeout(timer);
  }, [drink]);

  const walk = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return; // a drag to look around, not a click
    setWalkTo([THREE.MathUtils.clamp(e.point.x, -2.6, 2.4), THREE.MathUtils.clamp(e.point.z, 0.5, 2)]);
  };

  return (
    <>
      <ambientLight intensity={0.35} color="#ffe8cc" />
      <Sun position={[-3, 4, 3]} />
      <ReflectiveFloor surface="tile" repeat={5} onClick={walk} />
      <Room />
      <Counter />
      <BackBar brewing={making} />

      <Person look={looks.player} from={[-3, 1.6]} at={walkTo} face={2.1} pose={done ? "cheer" : "idle"} />
      <Person look={looks.meera} at={making ? [1.55, -1.3] : [0.55, -0.62]} face={making ? Math.PI : -0.55} speaks reacts pose={done ? "wave" : "idle"} />

      {served && <Order big={goalsMet.includes("size")} where={goalsMet.includes("where")} done={done} />}
      {done && <Confetti position={[0, 1.4, 0.4]} />}

      <Table position={[-2.2, 0, -0.7]} />
      <Table position={[2.6, 0, 1.1]} />
      <Plant position={[-2.9, 0, -1.9]} scale={1.7} seed={2} />
      <Plant position={[2.75, 0, -0.4]} scale={1.3} seed={5} />
      <Motes />
    </>
  );
}

function Room() {
  const skyline = useMemo(() => {
    const rnd = random(11);
    return Array.from({ length: 16 }, (_, i) => {
      const h = 0.35 + rnd() * 1.1;
      return { p: [-2.75 + i * 0.115, 0.75 + h / 2, -2.33] as Vec, s: [0.1, h, 0.02] as Vec, c: ["#8aa0c8", "#a99bc4", "#c2a7b4"][i % 3] };
    });
  }, []);
  return (
    <>
      {/* brick wall behind the bar, plaster to the left */}
      <mesh position={[1.4, 1.75, -2.4]} receiveShadow>
        <planeGeometry args={[4.8, 3.5]} />
        <Pbr surface="brick" repeat={[3, 2]} />
      </mesh>
      <mesh position={[-2.75, 1.75, -2.42]} receiveShadow>
        <planeGeometry args={[3.5, 3.5]} />
        <Pbr surface="plaster" repeat={2} color="#e8cfae" />
      </mesh>
      {/* evening window */}
      <mesh position={[-1.9, 1.65, -2.36]}>
        <planeGeometry args={[1.9, 1.8]} />
        <meshBasicMaterial color={[1.5, 1.15, 0.85]} toneMapped={false} />
      </mesh>
      <Instances items={skyline} shadow={false}>
        <boxGeometry />
        <meshBasicMaterial />
      </Instances>
      {[-2.87, -2.23, -1.57, -0.93].map((x) => (
        <Box key={x} size={[0.05, 1.9, 0.08]} position={[x, 1.65, -2.3]} color="#4a3327" />
      ))}
      {[0.72, 1.65, 2.58].map((y) => (
        <Box key={y} size={[2, 0.06, 0.1]} position={[-1.9, y, -2.3]} color="#4a3327" />
      ))}
      <Beam position={[-2.1, 2.5, -2]} rotation={[-0.75, 0, 0.35]} length={3} top={0.35} bottom={1.1} strength={0.12} color="#ffd29a" />

      <Sign text="COFFEE" size={[1.7, 0.45]} position={[1.3, 2.35, -2.36]} color="#ffd08a" glow={2.2} />
      <Neon color="#ff9d45" points={[[0.35, 2.05, -2.35], [2.25, 2.05, -2.35], [2.25, 2.65, -2.35], [0.35, 2.65, -2.35], [0.35, 2.05, -2.35]]} />
      {/* menu board */}
      <Box size={[0.8, 0.95, 0.05]} position={[-0.25, 1.9, -2.37]} color="#5a3b28" />
      <Sign
        text={"MENU\nLatte\nCappuccino\nMocha\nTea"}
        size={[0.72, 0.87]}
        position={[-0.25, 1.9, -2.33]}
        background="#1f2a24"
        color="#f4ead2"
      />

      {[-0.2, 1.1, 2.2].map((x) => (
        <group key={x} position={[x, 2.35, -0.35]}>
          <mesh position-y={0.6}>
            <cylinderGeometry args={[0.006, 0.006, 1.2]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <mesh castShadow>
            <coneGeometry args={[0.17, 0.2, 28, 1, true]} />
            <meshStandardMaterial color="#1f2937" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} />
          </mesh>
          <mesh position-y={-0.07}>
            <sphereGeometry args={[0.055, 16, 12]} />
            <meshBasicMaterial color={[7, 4.4, 2.2]} toneMapped={false} />
          </mesh>
          <pointLight position-y={-0.15} intensity={1.6} distance={3.5} color="#ffbe70" />
          <Beam position-y={-0.08} length={1.25} bottom={0.55} strength={0.16} />
        </group>
      ))}
    </>
  );
}

function Counter() {
  const slats = useMemo<Item[]>(() => Array.from({ length: 27 }, (_, i) => ({ p: [-0.36 + i * 0.1, 0.52, 0.335], s: [0.06, 0.92, 0.03] })), []);
  return (
    <group>
      <Box size={[2.75, 1.02, 0.6]} position={[0.95, 0.51, 0]}>
        <Pbr surface="wood" color="#8b6a55" />
      </Box>
      <Instances items={slats}>
        <boxGeometry />
        <Pbr surface="wood" />
      </Instances>
      <Box size={[2.9, 0.07, 0.72]} position={[0.95, 1.055, 0]}>
        <Pbr surface="marble" metalness={0.15} />
      </Box>
      <Neon color="#ffb45e" width={3} points={[[-0.42, 1.0, 0.36], [2.32, 1.0, 0.36]]} />
      {/* till */}
      <Box size={[0.3, 0.06, 0.22]} position={[1.1, 1.12, -0.08]} color="#1f2937" metal={0.7} rough={0.3} />
      <Box size={[0.34, 0.24, 0.025]} position={[1.1, 1.29, -0.14]} rotation={[-0.2, 0, 0]} color="#111827" metal={0.6} rough={0.2} />
      {/* pastry dome */}
      <mesh position={[1.85, 1.09, 0]}>
        <sphereGeometry args={[0.24, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial transparent opacity={0.22} roughness={0.03} clearcoat={1} />
      </mesh>
      {[-0.08, 0.08, 0].map((x, i) => (
        <mesh key={i} position={[1.85 + x, 1.13 + (i === 2 ? 0.07 : 0), i === 2 ? 0 : 0.03]} rotation-x={Math.PI / 2} castShadow>
          <torusGeometry args={[0.055, 0.03, 12, 24]} />
          <meshStandardMaterial color={["#c98a47", "#e58fa4", "#7a4a2b"][i]} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

function BackBar({ brewing }: { brewing: boolean }) {
  const { cups, jars, beans } = useMemo(() => {
    const rnd = random(23);
    const cups: Item[] = Array.from({ length: 18 }, (_, i) => ({
      p: [0.35 + (i % 9) * 0.14, i < 9 ? 1.62 : 1.32, -2.22],
      c: ["#f8f4ee", "#c2603f", "#2f5d62"][Math.floor(rnd() * 3)],
    }));
    const jars: Item[] = [0, 1, 2, 3].map((i) => ({ p: [2.05 + i * 0.22, 1.65, -2.22], c: "#c9a57a" }));
    const beans: Item[] = Array.from({ length: 90 }, () => ({
      p: [0.4 + rnd() * 0.24, 1.0 + rnd() * 0.03, -1.75 + rnd() * 0.2],
      r: [rnd() * 3, rnd() * 3, 0],
      s: [0.018, 0.012, 0.013],
      c: "#4a2b18",
    }));
    return { cups, jars, beans };
  }, []);
  return (
    <group>
      <Box size={[2.8, 0.92, 0.5]} position={[1.5, 0.46, -2.05]}>
        <Pbr surface="wood" color="#7a5a48" />
      </Box>
      <Box size={[2.85, 0.05, 0.56]} position={[1.5, 0.945, -2.02]}>
        <Pbr surface="marble" />
      </Box>
      {[1.24, 1.54].map((y) => (
        <Box key={y} size={[2.6, 0.035, 0.24]} position={[1.5, y, -2.26]}>
          <Pbr surface="wood" />
        </Box>
      ))}
      <Instances items={cups}>
        <cylinderGeometry args={[0.05, 0.038, 0.11, 20]} />
        <meshStandardMaterial roughness={0.15} />
      </Instances>
      <Instances items={jars}>
        <cylinderGeometry args={[0.075, 0.075, 0.18, 20]} />
        <meshPhysicalMaterial roughness={0.08} clearcoat={1} />
      </Instances>
      <Instances items={beans}>
        <sphereGeometry args={[1, 8, 6]} />
        <meshStandardMaterial roughness={0.35} />
      </Instances>
      {/* espresso machine */}
      <Box size={[0.66, 0.42, 0.38]} radius={0.06} position={[1.55, 1.19, -1.95]} color="#c7ccd4" metal={0.95} rough={0.18} />
      <Box size={[0.5, 0.05, 0.02]} position={[1.55, 1.31, -1.75]} color="#ff8a3d" glow={brewing ? 5 : 0.6} />
      {[-0.13, 0.13].map((x) => (
        <mesh key={x} position={[1.55 + x, 1.1, -1.72]} castShadow>
          <cylinderGeometry args={[0.04, 0.03, 0.07, 16]} />
          <meshStandardMaterial color="#111" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
      {brewing && <Steam position={[1.55, 1.42, -1.85]} />}
    </group>
  );
}

function Steam({ position }: { position: Vec }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    group.current!.children.forEach((puff, i) => {
      const k = (clock.elapsedTime * 0.45 + i / 7) % 1;
      puff.position.set(Math.sin(k * 7 + i) * 0.035, k * 0.3, 0);
      puff.scale.setScalar(0.015 + k * 0.035);
      ((puff as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.28;
    });
  });
  return (
    <group ref={group} position={position}>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[1, 12, 10]} />
          <meshBasicMaterial color="#fff" transparent depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/** The drink on the counter: it grows with the size and gets a lid or a saucer. */
function Order({ big, where, done }: { big: boolean; where: boolean; done: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const g = group.current!;
    g.position.x = THREE.MathUtils.damp(g.position.x, done ? -0.28 : 0.15, 2, delta);
    g.position.z = THREE.MathUtils.damp(g.position.z, done ? 0.26 : 0.12, 2, delta);
  });
  return (
    <group ref={group} position={[0.15, 1.09, 0.12]}>
      <Pop>
        <group scale={big ? 1.35 : 1}>
          <mesh position-y={0.085} castShadow>
            <cylinderGeometry args={[0.062, 0.047, 0.17, 32]} />
            <meshStandardMaterial color="#fbf7f0" roughness={0.25} />
          </mesh>
          <mesh position-y={0.085}>
            <cylinderGeometry args={[0.0585, 0.0525, 0.07, 32, 1, true]} />
            <meshStandardMaterial color="#a4603c" roughness={0.8} />
          </mesh>
          <mesh position-y={0.172}>
            <cylinderGeometry args={[0.055, 0.055, 0.003, 32]} />
            <meshStandardMaterial color="#7a4a2b" roughness={0.2} />
          </mesh>
          {where && (
            <mesh position-y={0.18}>
              <cylinderGeometry args={[0.05, 0.066, 0.022, 32]} />
              <meshStandardMaterial color="#2b1a12" roughness={0.3} />
            </mesh>
          )}
        </group>
        <Steam position={[0, big ? 0.26 : 0.2, 0]} />
      </Pop>
    </group>
  );
}

function Table({ position }: { position: Vec }) {
  return (
    <group position={position}>
      <mesh position-y={0.72} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.045, 36]} />
        <Pbr surface="wood" />
      </mesh>
      <mesh position-y={0.36} castShadow>
        <cylinderGeometry args={[0.035, 0.05, 0.72, 14]} />
        <meshStandardMaterial color="#1f2937" metalness={0.85} roughness={0.3} />
      </mesh>
      {[-0.62, 0.62].map((x) => (
        <group key={x} position-x={x}>
          <Box size={[0.36, 0.06, 0.36]} position={[0, 0.45, 0]}>
            <Pbr surface="fabric" color="#b0603f" />
          </Box>
          <Box size={[0.05, 0.45, 0.36]} position={[Math.sign(x) * 0.16, 0.72, 0]}>
            <Pbr surface="wood" />
          </Box>
          <Box size={[0.3, 0.43, 0.3]} position={[0, 0.21, 0]} color="#3b2a20" />
        </group>
      ))}
    </group>
  );
}
