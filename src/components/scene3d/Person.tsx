"use client";

import { useFrame } from "@react-three/fiber";
import { createContext, useContext, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { faceZ, human } from "./human";
import { Box, Instances } from "./kit";
import { surfaceMaps } from "./textures";

export type Reaction = { good: boolean; turn: number };

/** How the last reply landed, so characters can nod or look puzzled. */
export const ReactionContext = createContext<Reaction | undefined>(undefined);

export type Look = {
  skin: string;
  hair: string;
  top: string;
  legs: string;
  long?: boolean;
  cap?: string;
  apron?: string;
};

export const looks = {
  player: { skin: "#c68a66", hair: "#3a2116", top: "#2456d6", legs: "#2b3350" },
  meera: { skin: "#bd7f5c", hair: "#2a1710", top: "#e8e4de", legs: "#33292b", long: true, cap: "#4a2c1d", apron: "#5b3a29" },
  ramesh: { skin: "#a86d4c", hair: "#191210", top: "#b9a06a", legs: "#3b3b3b" },
  gupta: { skin: "#b47a55", hair: "#8d8a86", top: "#f1ead8", legs: "#6b6456" },
  priya: { skin: "#c48a68", hair: "#1c100c", top: "#c2415b", legs: "#2e2a44", long: true },
  anita: { skin: "#b9805e", hair: "#22140e", top: "#1f5f63", legs: "#202430", long: true },
  arjun: { skin: "#b7805d", hair: "#17100d", top: "#f5f5f4", legs: "#111827", apron: "#7f1d1d" },
  sen: { skin: "#c69270", hair: "#3b302b", top: "#f8fafc", legs: "#374151" },
  das: { skin: "#ad7451", hair: "#57534e", top: "#64748b", legs: "#1f2937", cap: "#1e3a8a" },
  rao: { skin: "#bd8462", hair: "#1b100c", top: "#44403c", legs: "#1c1917", long: true },
  tara: { skin: "#c99272", hair: "#4a2618", top: "#6d28d9", legs: "#1f2937", long: true },
  khan: { skin: "#a9714f", hair: "#14100e", top: "#a8894f", legs: "#6b5a33", cap: "#3f3720" },
} satisfies Record<string, Look>;

type Props = {
  look: Look;
  /** Where to stand; the person walks there. */
  at: [number, number];
  /** Where they start, to walk into the scene. */
  from?: [number, number];
  /** Direction faced when standing still, in radians. 0 looks at the camera. */
  face?: number;
  pose?: "idle" | "wave" | "cheer" | "phone" | "sit";
  /** Moves the mouth and hands while the voice is playing. */
  speaks?: boolean;
  /** Nods or tilts the head after each reply. */
  reacts?: boolean;
  /** Hides the legs, for someone sitting inside a car. */
  torsoOnly?: boolean;
};

const damp = THREE.MathUtils.damp;

function Skin({ color }: { color: string }) {
  return <meshPhysicalMaterial color={color} roughness={0.52} sheen={0.6} sheenRoughness={0.6} sheenColor="#ff9d7a" />;
}

function Cloth({ color }: { color: string }) {
  return <meshStandardMaterial color={color} {...surfaceMaps("fabric", 3)} roughness={1} />;
}

/** Palm, four slightly curled fingers and a thumb. `side` is -1 for the right hand, 1 for the left. */
function Hand({ skin, side }: { skin: string; side: number }) {
  return (
    <group position-y={-0.268}>
      <mesh position-y={-0.028} scale={[0.55, 1.15, 0.95]} castShadow>
        <sphereGeometry args={[0.031, 16, 12]} />
        <Skin color={skin} />
      </mesh>
      {[-0.021, -0.007, 0.007, 0.021].map((z, i) => (
        <mesh key={z} position={[-side * 0.004, -0.072 + Math.abs(i - 1.5) * 0.004, z]} rotation-z={-side * 0.16} castShadow>
          <capsuleGeometry args={[0.0066, 0.034, 4, 8]} />
          <Skin color={skin} />
        </mesh>
      ))}
      <mesh position={[-side * 0.012, -0.035, 0.03]} rotation={[-0.6, 0, -side * 0.25]} castShadow>
        <capsuleGeometry args={[0.0085, 0.028, 4, 8]} />
        <Skin color={skin} />
      </mesh>
    </group>
  );
}

function Head({ look, eyes, mouth }: { look: Look; eyes: RefObject<THREE.Group | null>; mouth: RefObject<THREE.Group | null> }) {
  const shapes = human();
  const hair = <meshPhysicalMaterial color={look.hair} roughness={0.42} sheen={1} sheenRoughness={0.3} sheenColor="#8a6a55" side={THREE.DoubleSide} />;
  // strands are tinted from the hair colour, a little lighter where they catch the light
  const strand = <meshStandardMaterial color={new THREE.Color(look.hair).offsetHSL(0, 0, 0.035)} roughness={0.35} />;
  const lips = new THREE.Color(look.skin).lerp(new THREE.Color("#8f2f37"), 0.55);
  return (
    <>
      <mesh geometry={shapes.head} castShadow receiveShadow>
        <Skin color={look.skin} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.127, -0.005, -0.006]} rotation-y={s * 0.3}>
          <mesh scale={[0.45, 1, 0.75]} castShadow>
            <torusGeometry args={[0.022, 0.011, 10, 20]} />
            <Skin color={look.skin} />
          </mesh>
          <mesh scale={[0.3, 1, 0.7]}>
            <sphereGeometry args={[0.022, 12, 10]} />
            <Skin color={look.skin} />
          </mesh>
        </group>
      ))}
      <group ref={eyes} position-y={0.014}>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.043, 0, faceZ(0.043, 0.014) - 0.008]}>
            <mesh scale={[1.2, 0.72, 0.7]}>
              <sphereGeometry args={[0.0145, 20, 14]} />
              <meshStandardMaterial color="#eee7e2" roughness={0.15} />
            </mesh>
            <mesh position-z={0.0093} scale={[1, 1, 0.35]}>
              <sphereGeometry args={[0.0074, 16, 12]} />
              <meshStandardMaterial color="#3a2012" roughness={0.04} />
            </mesh>
            <mesh position-z={0.0118} scale={[1, 1, 0.3]}>
              <sphereGeometry args={[0.0035, 12, 8]} />
              <meshStandardMaterial color="#070403" roughness={0.02} />
            </mesh>
            <mesh position={[0.0025, 0.0028, 0.0133]}>
              <sphereGeometry args={[0.0013, 8, 6]} />
              <meshBasicMaterial color="#fff" />
            </mesh>
            {/* upper lid and lashes */}
            <mesh position-z={-0.0005} scale={[1.25, 0.82, 0.78]} rotation-x={0.28}>
              <sphereGeometry args={[0.0153, 20, 8, 0, Math.PI * 2, 0, Math.PI * 0.34]} />
              <Skin color={look.skin} />
            </mesh>
            <mesh position={[0, 0.0018, 0.0046]} scale={[1.2, 0.62, 0.7]} rotation-x={0.1}>
              <torusGeometry args={[0.0132, 0.0011, 6, 20, Math.PI]} />
              <meshStandardMaterial color="#1d120d" />
            </mesh>
          </group>
        ))}
      </group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.045, 0.042, faceZ(0.045, 0.042) + 0.001]} rotation={[0, s * 0.35, Math.PI / 2 - s * 0.09]} scale={[1, 1, 0.5]}>
          <capsuleGeometry args={[0.0046, 0.03, 4, 8]} />
          <meshStandardMaterial color={look.hair} roughness={0.8} />
        </mesh>
      ))}
      {/* nose: bridge, tip and nostrils */}
      <mesh position={[0, -0.008, faceZ(0, -0.008) + 0.001]} rotation-x={-0.3} scale={[0.8, 1, 0.75]}>
        <capsuleGeometry args={[0.0082, 0.028, 6, 12]} />
        <Skin color={look.skin} />
      </mesh>
      <mesh position={[0, -0.026, faceZ(0, -0.026) + 0.005]}>
        <sphereGeometry args={[0.0105, 14, 10]} />
        <Skin color={look.skin} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.0095, -0.029, faceZ(0.0095, -0.029)]} scale={[1, 0.8, 0.9]}>
          <sphereGeometry args={[0.0078, 12, 8]} />
          <Skin color={look.skin} />
        </mesh>
      ))}
      {/* mouth: the lower lip drops while speaking */}
      <group position={[0, -0.058, faceZ(0, -0.058) - 0.002]}>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.009, 0.004, 0]} rotation={[0, s * 0.25, Math.PI / 2 - s * 0.14]} scale={[0.9, 1, 0.8]}>
            <capsuleGeometry args={[0.0048, 0.018, 4, 10]} />
            <meshPhysicalMaterial color={lips} roughness={0.35} />
          </mesh>
        ))}
        <mesh position={[0, -0.001, -0.002]} scale={[1.6, 0.35, 0.3]}>
          <sphereGeometry args={[0.012, 16, 10]} />
          <meshStandardMaterial color="#3a1214" />
        </mesh>
        <group ref={mouth}>
          <mesh position={[0, -0.0058, -0.001]} rotation-z={Math.PI / 2} scale={[1, 1, 0.8]}>
            <capsuleGeometry args={[0.0058, 0.024, 4, 10]} />
            <meshPhysicalMaterial color={lips} roughness={0.3} />
          </mesh>
        </group>
      </group>
      {/* hair */}
      <mesh geometry={shapes.hair} castShadow>
        {hair}
      </mesh>
      <Instances items={shapes.hairStrands} shadow={false}>
        <primitive object={shapes.strand} attach="geometry" />
        {strand}
      </Instances>
      {look.long && (
        <>
          <mesh geometry={shapes.longHair} castShadow>
            {hair}
          </mesh>
          <Instances items={shapes.longStrands} shadow={false}>
            <primitive object={shapes.strand} attach="geometry" />
            {strand}
          </Instances>
        </>
      )}
      {look.cap && (
        <group position={[0, 0.066, -0.004]} rotation-x={-0.16}>
          <mesh scale={[1, 0.88, 1.09]} castShadow>
            <sphereGeometry args={[0.143, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <Cloth color={look.cap} />
          </mesh>
          <mesh position={[0, 0.006, 0.12]} scale={[1, 1, 0.85]} rotation-x={0.12} castShadow>
            <cylinderGeometry args={[0.085, 0.09, 0.01, 28]} />
            <Cloth color={look.cap} />
          </mesh>
        </group>
      )}
    </>
  );
}

export function Person({ look, at, from, face = 0, pose = "idle", speaks, reacts, torsoOnly }: Props) {
  const reaction = useContext(ReactionContext);
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const hips = [useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  const knees = [useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  const shoulders = [useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  const elbows = [useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  const stride = useRef(0);
  const seen = useRef({ turn: reaction?.turn, at: -10 });
  const shapes = human();
  // only where they begin: after that the frame loop moves them, so they walk instead of jumping
  const [start] = useState(() => ({ position: from ?? at, face }));

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    const g = root.current!;
    const dx = at[0] - g.position.x;
    const dz = at[1] - g.position.z;
    const distance = Math.hypot(dx, dz);
    const walking = distance > 0.03;

    if (walking) {
      const step = Math.min(distance, dt * 1.25);
      g.position.x += (dx / distance) * step;
      g.position.z += (dz / distance) * step;
      stride.current += step * 5.2;
    }
    // turn the short way round towards the walking or resting direction
    const goal = walking ? Math.atan2(dx, dz) : face;
    const turn = Math.atan2(Math.sin(goal - g.rotation.y), Math.cos(goal - g.rotation.y));
    g.rotation.y += turn * Math.min(1, dt * 8);

    if (reaction && reaction.turn !== seen.current.turn) seen.current = { turn: reaction.turn, at: t };
    const since = reacts ? t - seen.current.at : 10;
    const puzzled = since < 2.2 && reaction?.good === false;
    const nodding = since < 1.4 && reaction?.good === true;
    const talking = speaks && typeof speechSynthesis !== "undefined" && speechSynthesis.speaking;

    const sit = pose === "sit";
    const swing = walking ? Math.sin(stride.current) * 0.55 : 0;
    [0, 1].forEach((i) => {
      const side = i === 0 ? -1 : 1;
      const hip = sit ? -1.5 : swing * side;
      const knee = sit ? 1.5 : walking ? Math.max(0, Math.sin(stride.current + (side < 0 ? Math.PI : 0) + 1.4)) * 0.9 : 0;
      hips[i].current!.rotation.x = damp(hips[i].current!.rotation.x, hip, 14, dt);
      knees[i].current!.rotation.x = damp(knees[i].current!.rotation.x, knee, 14, dt);

      let lift = -swing * side * 0.8 + Math.sin(t * 1.6 + i) * 0.03;
      let spread = side * 0.1;
      let bend = -0.18;
      if (talking && !walking && i === 1) {
        lift = -0.35 + Math.sin(t * 3.1) * 0.15;
        bend = -1.1 + Math.sin(t * 4.3) * 0.25;
      }
      if (pose === "wave" && i === 1) {
        spread = 2.4;
        lift = 0;
        bend = -0.5 + Math.sin(t * 8) * 0.4;
      }
      if (pose === "cheer") {
        spread = side * 2.6;
        lift = Math.sin(t * 7) * 0.2;
        bend = -0.4;
      }
      if ((pose === "phone" && i === 1) || (puzzled && i === 1)) {
        lift = -0.5;
        spread = side * 0.15;
        bend = puzzled ? -2.1 : -1.9;
      }
      if (sit && pose === "sit") {
        lift = -0.7;
        bend = -0.7;
      }
      const s = shoulders[i].current!;
      s.rotation.x = damp(s.rotation.x, lift, 9, dt);
      s.rotation.z = damp(s.rotation.z, spread, 9, dt);
      elbows[i].current!.rotation.x = damp(elbows[i].current!.rotation.x, bend, 9, dt);
    });

    // breathing, step bounce and a hop when cheering
    const bounce = walking ? Math.abs(Math.cos(stride.current)) * 0.035 : Math.sin(t * 2) * 0.006;
    body.current!.position.y = (sit ? -0.42 : 0) + bounce + (pose === "cheer" ? Math.abs(Math.sin(t * 6)) * 0.08 : 0);

    const h = head.current!;
    h.rotation.x = damp(h.rotation.x, nodding ? Math.sin(since * 12) * 0.22 : pose === "phone" ? 0.12 : 0, 10, dt);
    h.rotation.z = damp(h.rotation.z, puzzled ? 0.28 : 0, 8, dt);
    h.rotation.y = damp(h.rotation.y, walking ? 0 : Math.sin(t * 0.5 + at[0]) * 0.12, 3, dt);
    mouth.current!.position.y = talking ? -Math.abs(Math.sin(t * 13) * Math.sin(t * 7.3)) * 0.012 : 0;
    eyes.current!.scale.y = (t + at[0] * 1.7) % 3.7 < 0.12 ? 0.1 : 1;
  });

  return (
    <group ref={root} position={[start.position[0], 0, start.position[1]]} rotation-y={start.face}>
      <group ref={body}>
        {[0, 1].map((i) => (
          <group key={i} ref={hips[i]} position={[i === 0 ? -0.082 : 0.082, 0.9, 0]} visible={!torsoOnly}>
            <mesh geometry={shapes.thigh} castShadow>
              <Cloth color={look.legs} />
            </mesh>
            <group ref={knees[i]} position-y={-0.43}>
              <mesh geometry={shapes.shin} castShadow>
                <Cloth color={look.legs} />
              </mesh>
              {/* shoe and sole */}
              <mesh position={[0, -0.425, 0.045]} rotation-x={Math.PI / 2} scale={[1.15, 1, 0.82]} castShadow>
                <capsuleGeometry args={[0.042, 0.1, 6, 16]} />
                <meshPhysicalMaterial color="#231a17" roughness={0.35} clearcoat={0.6} />
              </mesh>
              <Box size={[0.085, 0.018, 0.17]} radius={0.008} position={[0, -0.452, 0.045]} color="#3f3a37" />
            </group>
          </group>
        ))}
        <mesh geometry={shapes.hips} scale={[1, 1, 0.7]} castShadow>
          <Cloth color={look.legs} />
        </mesh>
        <mesh geometry={shapes.torso} scale={[look.long ? 0.93 : 1, 1, 0.64]} castShadow receiveShadow>
          <Cloth color={look.top} />
        </mesh>
        <mesh position-y={1.005} rotation-x={Math.PI / 2} scale={[1, 0.68, 1]}>
          <torusGeometry args={[0.138, 0.012, 8, 40]} />
          <meshStandardMaterial color="#1c1512" roughness={0.4} />
        </mesh>
        {[-1, 1].map((s) => (
          <Box
            key={s}
            size={[0.07, 0.028, 0.012]}
            radius={0.005}
            position={[s * 0.038, 1.448, 0.082]}
            rotation={[-0.75, s * 0.35, s * 0.5]}
          >
            <Cloth color={look.top} />
          </Box>
        ))}
        {look.apron && (
          <mesh position-y={1.01} scale={[1, 1, 0.72]} castShadow>
            <cylinderGeometry args={[0.152, 0.168, 0.34, 24, 1, true, -0.75, 1.5]} />
            <meshStandardMaterial color={look.apron} {...surfaceMaps("fabric", 2)} roughness={1} side={THREE.DoubleSide} />
          </mesh>
        )}
        {[0, 1].map((i) => (
          <group key={i} ref={shoulders[i]} position={[i === 0 ? -0.178 : 0.178, 1.375, 0]}>
            <mesh scale={[1, 1, 0.95]} castShadow>
              <sphereGeometry args={[0.051, 20, 14]} />
              <Cloth color={look.top} />
            </mesh>
            <mesh geometry={shapes.upperArm} castShadow>
              <Cloth color={look.top} />
            </mesh>
            <group ref={elbows[i]} position-y={-0.28}>
              <mesh geometry={shapes.forearm} castShadow>
                <Skin color={look.skin} />
              </mesh>
              <Hand skin={look.skin} side={i === 0 ? -1 : 1} />
              {pose === "phone" && i === 1 && (
                <mesh position={[0, -0.33, 0.045]}>
                  <boxGeometry args={[0.07, 0.135, 0.01]} />
                  <meshStandardMaterial color="#111827" emissive="#60a5fa" emissiveIntensity={1.4} />
                </mesh>
              )}
            </group>
          </group>
        ))}
        <mesh geometry={shapes.neck} castShadow>
          <Skin color={look.skin} />
        </mesh>
        <group ref={head} position-y={1.66}>
          <group scale={0.9}>
            <Head look={look} eyes={eyes} mouth={mouth} />
          </group>
        </group>
      </group>
    </group>
  );
}
