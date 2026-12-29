"use client";

import { useMemo } from "react";
import { Beam, Box, Instances, type Item, type Vec } from "./kit";
import { Pbr } from "./kit";
import { random } from "./textures";

/** A row of buildings with lit windows, built from a handful of instanced meshes. */
export function Buildings({ length = 24, z = -5, seed = 1 }: { length?: number; z?: number; seed?: number }) {
  const { blocks, roofs, lit, dark } = useMemo(() => {
    const rnd = random(seed);
    const blocks: Item[] = [];
    const roofs: Item[] = [];
    const lit: Item[] = [];
    const dark: Item[] = [];
    let x = -length / 2;
    while (x < length / 2 - 0.5) {
      const w = Math.min(1.4 + rnd() * 1.4, length / 2 - x);
      const h = 2 + rnd() * 2.6;
      const depth = 1.2 + rnd() * 0.6;
      const cx = x + w / 2;
      const cz = z - rnd() * 0.5;
      blocks.push({ p: [cx, h / 2, cz], s: [w - 0.08, h, depth], c: ["#d99a80", "#e8c9a0", "#b98ba8", "#8fa9b8", "#c98a6a"][Math.floor(rnd() * 5)] });
      roofs.push({ p: [cx, h + 0.05, cz], s: [w, 0.1, depth + 0.1], c: "#4b3a46" });
      for (let wy = 0.55; wy < h - 0.3; wy += 0.6) {
        for (let wx = x + 0.3; wx < x + w - 0.25; wx += 0.45) {
          const pane: Item = { p: [wx, wy, cz + depth / 2 + 0.01], s: [0.24, 0.34, 0.02] };
          (rnd() > 0.55 ? lit : dark).push(pane);
        }
      }
      x += w;
    }
    return { blocks, roofs, lit, dark };
  }, [length, z, seed]);

  return (
    <group>
      <Instances items={blocks}>
        <boxGeometry />
        <Pbr surface="brick" repeat={[3, 4]} />
      </Instances>
      <Instances items={roofs}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.8} />
      </Instances>
      <Instances items={lit} shadow={false}>
        <boxGeometry />
        <meshBasicMaterial color={[2, 1.4, 0.7]} toneMapped={false} />
      </Instances>
      <Instances items={dark} shadow={false}>
        <boxGeometry />
        <meshStandardMaterial color="#27324a" metalness={0.9} roughness={0.08} />
      </Instances>
    </group>
  );
}

export function StreetLamp({ position }: { position: Vec }) {
  return (
    <group position={position}>
      <mesh position-y={1.4} castShadow>
        <cylinderGeometry args={[0.03, 0.05, 2.8, 12]} />
        <meshStandardMaterial color="#232830" metalness={0.8} roughness={0.35} />
      </mesh>
      <Box size={[0.08, 0.07, 0.4]} position={[0, 2.8, 0.17]} color="#232830" metal={0.8} />
      <mesh position={[0, 2.74, 0.34]}>
        <sphereGeometry args={[0.07, 16, 12]} />
        <meshBasicMaterial color={[8, 5.2, 2.4]} toneMapped={false} />
      </mesh>
      <Beam position={[0, 2.72, 0.34]} length={2.7} bottom={0.85} strength={0.18} />
    </group>
  );
}

export function Tree({ position, seed = 1 }: { position: Vec; seed?: number }) {
  const leaves = useMemo(() => {
    const rnd = random(seed);
    return Array.from({ length: 140 }, () => {
      const u = rnd() * 2 - 1;
      const a = rnd() * Math.PI * 2;
      const r = Math.cbrt(rnd());
      const k = Math.sqrt(1 - u * u) * r;
      return {
        p: [Math.cos(a) * k * 0.7, 1.75 + u * r * 0.55, Math.sin(a) * k * 0.7] as Vec,
        s: 0.09 + rnd() * 0.09,
        r: [rnd() * 3, rnd() * 3, 0] as Vec,
        c: ["#3d7a3a", "#56954a", "#76ad55"][Math.floor(rnd() * 3)],
      };
    });
  }, [seed]);
  return (
    <group position={position}>
      <mesh position-y={0.7} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 1.4, 12]} />
        <Pbr surface="wood" color="#8a6a50" />
      </mesh>
      <Instances items={leaves}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.75} flatShading />
      </Instances>
    </group>
  );
}
