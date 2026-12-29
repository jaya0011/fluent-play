import * as THREE from "three";
import type { Item, Vec } from "./kit";
import { random } from "./textures";

/** Shapes for the people, generated once and shared by everyone. */

const R = 0.14;

/** Turns a direction from the middle of the head into a point on the skull: narrow jaw, soft chin, tucked nape. */
function skull(x: number, y: number, z: number, grow = 1): THREE.Vector3 {
  const low = Math.max(0, -y);
  const jaw = 1 - 0.22 * low ** 2;
  const depth = z > 0 ? 0.97 - 0.07 * low : 1.02 - 0.5 * low ** 1.5;
  return new THREE.Vector3(x * R * 0.9 * jaw, y * R * 1.12, z * R * depth).multiplyScalar(grow);
}

/** How far forward the face is at a spot, for placing eyes, nose and lips. */
export function faceZ(x: number, y: number) {
  const dy = y / (R * 1.12);
  const dx = x / (R * 0.9 * (1 - 0.22 * Math.max(0, -dy) ** 2));
  return skull(dx, dy, Math.sqrt(Math.max(0, 1 - dx * dx - dy * dy))).z;
}

/** A closed surface from a grid of points, `at(u, v)` with both running 0 to 1. */
function surface(cols: number, rows: number, at: (u: number, v: number) => THREE.Vector3) {
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const p = at(i / cols, j / rows);
      position.push(p.x, p.y, p.z);
      uv.push(i / cols, j / rows);
    }
  }
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = j * (cols + 1) + i;
      const b = a + cols + 1;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** Where the hair stops, as an angle down from the crown, going round from the forehead to the nape. */
const HAIRLINE = [
  [0, 0.29],
  [0.22, 0.31],
  [0.38, 0.4],
  [0.5, 0.45],
  [0.62, 0.62],
  [0.8, 0.73],
  [1, 0.77],
];

function hairline(around: number) {
  const a = Math.abs(around) / Math.PI;
  const i = Math.max(1, HAIRLINE.findIndex(([at]) => at >= a));
  const [x0, y0] = HAIRLINE[i - 1];
  const [x1, y1] = HAIRLINE[i];
  return (y0 + (y1 - y0) * THREE.MathUtils.smoothstep(a, x0, x1)) * Math.PI;
}

/** A point on the hair: `around` from the forehead, `down` from 0 at the crown to 1 at the hairline. */
function hairPoint(around: number, down: number, lift = 0) {
  const theta = down * hairline(around);
  const clumps = Math.sin(around * 19 + theta * 7) * 0.012 + Math.sin(around * 41 - theta * 13) * 0.006;
  // most volume on top and swept up at the front, lying close to the skin at the edge
  const front = Math.max(0, Math.cos(around)) ** 3 * Math.sin(Math.min(1, down) * Math.PI) * 0.09;
  const volume = 1.015 + (0.085 + clumps + front) * (1 - down ** 3) + lift;
  return skull(Math.sin(theta) * Math.sin(around), Math.cos(theta), Math.sin(theta) * Math.cos(around), volume);
}

/** Loose strands lying along a surface, pointing the way the hair falls. */
function strands(count: number, seed: number, at: (u: number, v: number) => THREE.Vector3, length: number) {
  const rnd = random(seed);
  const up = new THREE.Vector3(0, 1, 0);
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  return Array.from({ length: count }, (): Item => {
    const u = rnd();
    const v = 0.04 + rnd() * 0.9;
    const a = at(u, v);
    const along = at(u, v + 0.08).sub(a).normalize();
    e.setFromQuaternion(q.setFromUnitVectors(up, along));
    const shade = 0.85 + rnd() * 0.4;
    return {
      p: a.toArray() as Vec,
      r: [e.x, e.y, e.z],
      s: [1, length * (0.7 + rnd() * 0.6), 1],
      c: `#${new THREE.Color(shade, shade, shade).getHexString()}`,
    };
  });
}

/** Turned profile of [radius, height] pairs. */
const turned = (profile: [number, number][], segments = 24) =>
  new THREE.LatheGeometry(new THREE.SplineCurve(profile.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(profile.length * 4), segments);

/** A limb hanging from its joint: radii from top to bottom, rounded at both ends. */
const limb = (length: number, radii: number[]) =>
  turned(
    [
      [0.001, -length - radii[radii.length - 1] * 0.7],
      ...radii.map((r, i): [number, number] => [r, (-length * i) / (radii.length - 1)]).reverse(),
      [0.001, radii[0] * 0.7],
    ],
    18,
  );

/** The back curtain of long hair, from behind one ear round to the other. */
function curtain(u: number, v: number) {
  const around = Math.PI * (0.45 + u * 1.1);
  const wave = Math.sin(u * 38 + v * 5) * 0.006 * v;
  const r = R * (1.04 + 0.1 * Math.sin(v * Math.PI * 0.8)) + wave - v * v * 0.02;
  const tips = v > 0.85 ? Math.abs(Math.sin(u * 31)) * (v - 0.85) * 0.07 : 0;
  return new THREE.Vector3(Math.sin(around) * r * 0.98, 0.04 - v * 0.27 + tips, Math.cos(around) * r * 0.95 - v * 0.025);
}

let cache: ReturnType<typeof build> | undefined;

function build() {
  return {
    head: surface(64, 48, (u, v) => {
      const around = u * Math.PI * 2;
      const theta = v * Math.PI;
      return skull(Math.sin(theta) * Math.sin(around), Math.cos(theta), Math.sin(theta) * Math.cos(around));
    }),
    hair: surface(96, 28, (u, v) => hairPoint((u - 0.5) * Math.PI * 2, v)),
    hairStrands: strands(1100, 5, (u, v) => hairPoint((u - 0.5) * Math.PI * 2, v * 0.9, -0.002), 0.032),
    longHair: surface(64, 24, curtain),
    longStrands: strands(700, 9, (u, v) => curtain(u, v * 0.84).multiply(new THREE.Vector3(1.008, 1, 1.008)), 0.055),
    torso: turned([
      [0.001, 0.93],
      [0.14, 0.95],
      [0.135, 1.05],
      [0.15, 1.14],
      [0.18, 1.26],
      [0.193, 1.35],
      [0.175, 1.42],
      [0.11, 1.46],
      [0.055, 1.485],
      [0.001, 1.49],
    ], 32),
    hips: turned([
      [0.001, 0.82],
      [0.09, 0.835],
      [0.15, 0.89],
      [0.15, 0.96],
      [0.138, 1.02],
      [0.001, 1.025],
    ], 32),
    neck: turned([
      [0.058, 1.45],
      [0.045, 1.51],
      [0.043, 1.6],
    ]),
    thigh: limb(0.43, [0.088, 0.085, 0.072, 0.062]),
    shin: limb(0.42, [0.062, 0.06, 0.05, 0.047]),
    upperArm: limb(0.28, [0.05, 0.05, 0.044, 0.039]),
    forearm: limb(0.25, [0.038, 0.041, 0.03, 0.024]),
    strand: new THREE.ConeGeometry(0.0017, 1, 3),
  };
}

export const human = () => (cache ??= build());
