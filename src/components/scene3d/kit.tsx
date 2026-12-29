"use client";

import { Line, MeshReflectorMaterial, RoundedBox } from "@react-three/drei";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { random, signTexture, surfaceMaps, type Surface } from "./textures";

export type Vec = [number, number, number];

/** A material from one of the drawn PBR surfaces. */
export function Pbr({
  surface,
  repeat = 1,
  ...props
}: { surface: Surface; repeat?: number | [number, number] } & Omit<ThreeElements["meshStandardMaterial"], "ref">) {
  const [x, y] = Array.isArray(repeat) ? repeat : [repeat, repeat];
  return <meshStandardMaterial {...surfaceMaps(surface, x, y)} roughness={1} {...props} />;
}

export function Box({
  size,
  radius = 0.02,
  color,
  rough = 0.6,
  metal = 0,
  glow = 0,
  children,
  ...props
}: {
  size: Vec;
  radius?: number;
  color?: string;
  rough?: number;
  metal?: number;
  glow?: number;
  children?: ReactNode;
} & Omit<ThreeElements["mesh"], "ref" | "args">) {
  return (
    <RoundedBox args={size} radius={Math.min(radius, ...size.map((s) => s / 2.1))} smoothness={3} castShadow receiveShadow {...props}>
      {children ?? (
        <meshStandardMaterial color={color} roughness={rough} metalness={metal} emissive={glow ? color : "#000"} emissiveIntensity={glow} />
      )}
    </RoundedBox>
  );
}

/** Ground with a planar mirror reflection. */
export function ReflectiveFloor({
  surface,
  repeat = 4,
  size = [14, 10],
  mirror = 0.55,
  ...props
}: { surface: Surface; repeat?: number; size?: [number, number]; mirror?: number } & Omit<ThreeElements["mesh"], "ref">) {
  const maps = surfaceMaps(surface, repeat, (repeat * size[1]) / size[0]);
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow {...props}>
      <planeGeometry args={size} />
      <MeshReflectorMaterial
        {...maps}
        resolution={512}
        blur={[300, 80]}
        mixBlur={1}
        mixStrength={1.6}
        mixContrast={1}
        mirror={mirror}
        depthScale={0.6}
        roughness={1}
        metalness={0.1}
        normalScale={new THREE.Vector2(0.4, 0.4)}
      />
    </mesh>
  );
}

export type Item = { p: Vec; s?: Vec | number; r?: Vec; c?: string };

/** Many copies of one shape in a single draw call. */
export function Instances({ items, children, shadow = true }: { items: Item[]; children: ReactNode; shadow?: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = mesh.current!;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    items.forEach((item, i) => {
      o.position.set(...item.p);
      o.rotation.set(...(item.r ?? [0, 0, 0]));
      if (Array.isArray(item.s)) o.scale.set(...item.s);
      else o.scale.setScalar(item.s ?? 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, c.set(item.c ?? "#fff"));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
  }, [items]);
  return (
    <instancedMesh key={items.length} ref={mesh} args={[undefined, undefined, items.length]} castShadow={shadow} receiveShadow={shadow}>
      {children}
    </instancedMesh>
  );
}

/** Glowing tube along a path: a thick bright core that the bloom pass spreads into light. */
export function Neon({ points, color, width = 4, power = 3 }: { points: Vec[]; color: string; width?: number; power?: number }) {
  const hdr = useMemo(() => new THREE.Color(color).multiplyScalar(power), [color, power]);
  return <Line points={points} color={hdr} lineWidth={width} toneMapped={false} />;
}

const beamShader = {
  vertexShader: /* glsl */ `
    varying float vAlong;
    varying vec3 vNormalView;
    varying vec3 vViewDir;
    void main() {
      vAlong = uv.y;
      vec4 view = modelViewMatrix * vec4(position, 1.0);
      vNormalView = normalize(normalMatrix * normal);
      vViewDir = normalize(-view.xyz);
      gl_Position = projectionMatrix * view;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform float strength;
    varying float vAlong;
    varying vec3 vNormalView;
    varying vec3 vViewDir;
    void main() {
      float soft = pow(clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0), 2.0);
      gl_FragColor = vec4(color, soft * pow(clamp(vAlong, 0.0, 1.0), 1.6) * strength);
    }`,
};

/** Visible shaft of light, from the source (at the position) downwards. */
export function Beam({
  color = "#ffd9a0",
  length = 2,
  top = 0.08,
  bottom = 0.8,
  strength = 0.28,
  ...props
}: { color?: string; length?: number; top?: number; bottom?: number; strength?: number } & Omit<ThreeElements["group"], "ref">) {
  const uniforms = useMemo(() => ({ color: { value: new THREE.Color(color) }, strength: { value: strength } }), [color, strength]);
  return (
    <group {...props}>
      <mesh position-y={-length / 2}>
        <cylinderGeometry args={[top, bottom, length, 32, 1, true]} />
        <shaderMaterial {...beamShader} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function Sign({
  text,
  size,
  color = "#fff",
  background = "transparent",
  glow = 0,
  ...props
}: { text: string; size: [number, number]; color?: string; background?: string; glow?: number } & Omit<ThreeElements["mesh"], "ref">) {
  const map = signTexture(text, color, background, 512, Math.round((512 * size[1]) / size[0]));
  return (
    <mesh {...props}>
      <planeGeometry args={size} />
      {glow ? (
        <meshBasicMaterial map={map} transparent toneMapped={false} color={[glow, glow, glow]} />
      ) : (
        <meshStandardMaterial map={map} transparent roughness={0.7} />
      )}
    </mesh>
  );
}

/** Floating dust that catches the light. */
export function Motes({ count = 120, area = [6, 3, 4] as Vec, color = "#ffe3b0" }) {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(() => {
    const rnd = random(7);
    return Array.from({ length: count }, () => ({
      p: [(rnd() - 0.5) * area[0], rnd() * area[1], (rnd() - 0.5) * area[2]] as Vec,
      s: 0.004 + rnd() * 0.006,
    }));
  }, [count, area]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    group.current!.position.set(Math.sin(t * 0.13) * 0.15, Math.sin(t * 0.21) * 0.1, Math.cos(t * 0.17) * 0.1);
  });
  return (
    <group ref={group}>
      <Instances items={items} shadow={false}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} toneMapped={false} />
      </Instances>
    </group>
  );
}

/** Burst of paper pieces when a mission is complete. */
export function Confetti({ position }: { position: Vec }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const start = useRef<number>(null);
  const pieces = useMemo(() => {
    const rnd = random(3);
    const colors = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#a855f7"];
    return Array.from({ length: 160 }, (_, i) => ({
      v: [(rnd() - 0.5) * 2.4, 1.5 + rnd() * 2.2, (rnd() - 0.5) * 2] as Vec,
      spin: 3 + rnd() * 8,
      color: colors[i % colors.length],
    }));
  }, []);
  useLayoutEffect(() => {
    const c = new THREE.Color();
    pieces.forEach((p, i) => mesh.current!.setColorAt(i, c.set(p.color)));
  }, [pieces]);
  const o = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    start.current ??= clock.elapsedTime;
    const t = clock.elapsedTime - start.current;
    pieces.forEach((p, i) => {
      // thrown up, slowed by the air, then drifting down
      const drag = 1 - Math.exp(-t * 2);
      o.position.set(p.v[0] * drag, p.v[1] * drag - 0.55 * t, p.v[2] * drag);
      o.rotation.set(t * p.spin, t * p.spin * 0.7, 0);
      o.scale.setScalar(t > 4 ? 0 : 1);
      o.updateMatrix();
      mesh.current!.setMatrixAt(i, o.matrix);
    });
    mesh.current!.instanceMatrix.needsUpdate = true;
  });
  return (
    <group position={position}>
      <instancedMesh ref={mesh} args={[undefined, undefined, pieces.length]} frustumCulled={false}>
        <planeGeometry args={[0.035, 0.055]} />
        <meshBasicMaterial side={THREE.DoubleSide} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/** Grows in with a small bounce. */
export function Pop({ children, ...props }: Omit<ThreeElements["group"], "ref">) {
  const group = useRef<THREE.Group>(null);
  const t = useRef(0);
  useFrame((_, delta) => {
    t.current = Math.min(t.current + delta * 2.5, 1);
    const k = t.current - 1;
    group.current!.scale.setScalar(Math.max(0.001, 1 + 2.7 * k ** 3 + 1.7 * k ** 2));
  });
  return (
    <group {...props}>
      <group ref={group} scale={0.001}>
        {children}
      </group>
    </group>
  );
}

export function Plant({ position, scale = 1, seed = 1 }: { position: Vec; scale?: number; seed?: number }) {
  const leaves = useMemo(() => {
    const rnd = random(seed);
    return Array.from({ length: 90 }, () => {
      const a = rnd() * Math.PI * 2;
      const h = rnd();
      const d = Math.sin(h * Math.PI) * 0.22 * rnd() + 0.04;
      return {
        p: [Math.cos(a) * d, 0.34 + h * 0.55, Math.sin(a) * d] as Vec,
        r: [rnd() - 0.5, -a, 0.3 + rnd() * 0.6] as Vec,
        s: [0.09, 0.012, 0.045] as Vec,
        c: ["#2f6b3a", "#3f8a48", "#57a35a"][Math.floor(rnd() * 3)],
      };
    });
  }, [seed]);
  return (
    <group position={position} scale={scale}>
      <mesh position-y={0.16} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.11, 0.32, 24]} />
        <meshStandardMaterial color="#b9603f" roughness={0.7} />
      </mesh>
      <Instances items={leaves}>
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial roughness={0.55} />
      </Instances>
    </group>
  );
}
