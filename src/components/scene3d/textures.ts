import * as THREE from "three";

/** PBR texture sets (colour, normal, roughness) drawn in code, so nothing is downloaded. */
export type Surface = "wood" | "brick" | "tile" | "marble" | "plaster" | "asphalt" | "fabric" | "grass" | "paving";

export type Maps = { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture };

const SIZE = 256;

/** Small seeded random, so surfaces look the same on every visit. */
export function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Value noise that repeats every `cells` cells, so textures tile without a seam. */
function noise(seed: number) {
  const rnd = random(seed);
  const table = Array.from({ length: 4096 }, rnd);
  const at = (x: number, y: number) => table[((y & 63) << 6) | (x & 63)];
  return (u: number, v: number, cellsX: number, cellsY = cellsX) => {
    const x = u * cellsX;
    const y = v * cellsY;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = (x - x0) ** 2 * (3 - 2 * (x - x0));
    const fy = (y - y0) ** 2 * (3 - 2 * (y - y0));
    const a = at(x0 % cellsX, y0 % cellsY);
    const b = at((x0 + 1) % cellsX, y0 % cellsY);
    const c = at(x0 % cellsX, (y0 + 1) % cellsY);
    const d = at((x0 + 1) % cellsX, (y0 + 1) % cellsY);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
}

type Texel = { color: [number, number, number]; height: number; rough: number };

const shade = (c: [number, number, number], k: number): [number, number, number] => [c[0] * k, c[1] * k, c[2] * k];

/** `u` and `v` run from 0 to 1 across one tile of the texture. */
const painters: Record<Surface, (u: number, v: number, n: ReturnType<typeof noise>) => Texel> = {
  wood(u, v, n) {
    const plank = Math.floor(v * 4);
    const seam = (v * 4) % 1 < 0.025 ? 0.55 : 1;
    const grain = n(u + plank * 0.37, v, 3, 48) * 0.6 + n(u, v, 24, 128) * 0.4;
    return { color: shade([152, 98, 58], (0.65 + grain * 0.65) * seam), height: grain * 0.3 + seam, rough: 0.35 + grain * 0.3 };
  },
  brick(u, v, n) {
    const row = Math.floor(v * 8);
    const x = (u * 4 + (row % 2) * 0.5) % 4;
    const mortar = x % 1 < 0.05 || (v * 8) % 1 < 0.1;
    const grit = n(u, v, 64);
    if (mortar) return { color: shade([188, 172, 156], 0.85 + grit * 0.3), height: grit * 0.2, rough: 0.95 };
    const tone = 0.75 + n(Math.floor(x) / 4, row / 8, 32) * 0.45;
    return { color: shade([150, 74, 55], tone * (0.85 + grit * 0.3)), height: 1 + grit * 0.4, rough: 0.8 };
  },
  tile(u, v, n) {
    const gap = (u * 4) % 1 < 0.02 || (v * 4) % 1 < 0.02;
    const light = (Math.floor(u * 4) + Math.floor(v * 4)) % 2 === 0;
    const vein = n(u, v, 12) * 0.2 + n(u, v, 48) * 0.1;
    const base: [number, number, number] = gap ? [110, 100, 92] : light ? [214, 200, 182] : [128, 104, 90];
    return { color: shade(base, 0.85 + vein), height: gap ? 0 : 1, rough: gap ? 0.9 : 0.18 + vein * 0.4 };
  },
  marble(u, v, n) {
    const warp = n(u, v, 6) * 2.5 + n(u, v, 24) * 0.6;
    const vein = Math.pow(1 - Math.abs(Math.sin((u * 2 + v + warp) * Math.PI)), 6);
    return { color: shade([234, 230, 226], 1 - vein * 0.38 - n(u, v, 64) * 0.06), height: 1, rough: 0.12 + vein * 0.2 };
  },
  plaster(u, v, n) {
    const h = n(u, v, 16) * 0.6 + n(u, v, 64) * 0.4;
    return { color: shade([232, 222, 208], 0.92 + h * 0.12), height: h * 0.5, rough: 0.9 };
  },
  asphalt(u, v, n) {
    const h = n(u, v, 64) * 0.6 + n(u, v, 16) * 0.4;
    const wet = n(u, v, 4);
    return { color: shade([62, 64, 72], 0.6 + h * 0.8), height: h, rough: wet > 0.55 ? 0.1 : 0.75 };
  },
  fabric(u, v, n) {
    const weave = (Math.sin(u * 400) + Math.sin(v * 400)) * 0.25 + 0.5;
    const h = weave * 0.5 + n(u, v, 32) * 0.5;
    return { color: shade([255, 255, 255], 0.82 + h * 0.18), height: h * 0.4, rough: 0.95 };
  },
  grass(u, v, n) {
    const h = n(u, v, 64) * 0.5 + n(u, v, 16) * 0.5;
    return { color: shade([88, 142, 60], 0.55 + h * 0.85), height: h, rough: 0.95 };
  },
  paving(u, v, n) {
    const row = Math.floor(v * 6);
    const gap = (u * 3 + (row % 2) * 0.5) % 1 < 0.03 || (v * 6) % 1 < 0.05;
    const grit = n(u, v, 64);
    return { color: shade(gap ? [96, 90, 86] : [172, 164, 156], 0.82 + grit * 0.3), height: gap ? 0 : 1 + grit * 0.2, rough: 0.8 };
  },
};

function texture(data: Uint8ClampedArray<ArrayBuffer>, repeatX: number, repeatY: number, colour: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  canvas.getContext("2d")!.putImageData(new ImageData(data, SIZE, SIZE), 0, 0);
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 8;
  if (colour) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const painted = new Map<Surface, Uint8ClampedArray<ArrayBuffer>[]>();
const cache = new Map<string, Maps>();

function paint(surface: Surface) {
  const n = noise(surface.length * 977 + surface.charCodeAt(0));
  const colour = new Uint8ClampedArray(SIZE * SIZE * 4);
  const normal = new Uint8ClampedArray(SIZE * SIZE * 4);
  const rough = new Uint8ClampedArray(SIZE * SIZE * 4);
  const heights = new Float32Array(SIZE * SIZE);

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const t = painters[surface](x / SIZE, y / SIZE, n);
      const i = (y * SIZE + x) * 4;
      heights[y * SIZE + x] = t.height;
      colour.set([...t.color, 255], i);
      rough.set([t.rough * 255, t.rough * 255, t.rough * 255, 255], i);
    }
  }

  // slope of the height field gives the normal map
  const h = (x: number, y: number) => heights[((y + SIZE) % SIZE) * SIZE + ((x + SIZE) % SIZE)];
  const v = new THREE.Vector3();
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      v.set((h(x - 1, y) - h(x + 1, y)) * 2, (h(x, y + 1) - h(x, y - 1)) * 2, 1).normalize();
      normal.set([v.x * 127 + 128, v.y * 127 + 128, v.z * 127 + 128, 255], (y * SIZE + x) * 4);
    }
  }
  return [colour, normal, rough];
}

export function surfaceMaps(surface: Surface, repeatX = 1, repeatY = repeatX): Maps {
  const key = `${surface}:${repeatX}:${repeatY}`;
  let maps = cache.get(key);
  if (!maps) {
    let data = painted.get(surface);
    if (!data) painted.set(surface, (data = paint(surface)));
    maps = {
      map: texture(data[0], repeatX, repeatY, true),
      normalMap: texture(data[1], repeatX, repeatY, false),
      roughnessMap: texture(data[2], repeatX, repeatY, false),
    };
    cache.set(key, maps);
  }
  return maps;
}

const signs = new Map<string, THREE.CanvasTexture>();

/** Lettering for signs, menus and chat bubbles. Lines are split on "\n". */
export function signTexture(text: string, color = "#fff", background = "transparent", width = 512, height = 128) {
  const key = [text, color, background, width, height].join("|");
  let t = signs.get(key);
  if (t) return t;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d")!;
  if (background !== "transparent") {
    g.fillStyle = background;
    g.fillRect(0, 0, width, height);
  }
  const lines = text.split("\n");
  const size = Math.min((height / lines.length) * 0.7, (width / Math.max(...lines.map((l) => l.length))) * 1.6);
  g.font = `800 ${size}px system-ui, sans-serif`;
  g.fillStyle = color;
  g.textAlign = "center";
  g.textBaseline = "middle";
  lines.forEach((line, i) => g.fillText(line, width / 2, (height / lines.length) * (i + 0.5), width * 0.95));
  t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  signs.set(key, t);
  return t;
}
