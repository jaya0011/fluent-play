"use client";

import type { Mission } from "@/content/missions/types";
import { looks, ReactionContext, type Reaction } from "./Person";
import { Clinic, Restaurant, Station } from "./sets/More";
import { Cafe } from "./sets/Cafe";
import { Home, Office, Shop } from "./sets/Indoor";
import { Park, Street } from "./sets/Outdoor";
import { Ride } from "./sets/Ride";
import { Stage, type Grade, type View } from "./Stage";

export type SceneName = Mission["scene"];

type SetProps = { goalsMet: string[]; done: boolean; character: string };

/** The office, set up for a face-to-face meeting. */
const Meeting = (p: SetProps) => <Office {...p} meeting host={p.character === "Tara" ? looks.tara : looks.rao} />;

const scenes: Record<SceneName, { set: (p: SetProps) => React.ReactNode; view: View; grade: Grade }> = {
  meeting: { set: Meeting, view: { camera: [0, 1.75, 4.4], target: [0, 1.25, -0.3] }, grade: { sky: "#8fb0d6", fog: [9, 22], saturation: 0.04 } },
  restaurant: { set: Restaurant, view: { camera: [0, 1.85, 4.4], target: [0, 1.1, -0.3] }, grade: { sky: "#241018", saturation: 0.14, contrast: 0.1 } },
  clinic: { set: Clinic, view: { camera: [0, 1.75, 4.3], target: [0, 1.2, -0.3] }, grade: { sky: "#cfe6e8", saturation: 0.02, contrast: 0.05 } },
  station: { set: Station, view: { camera: [-0.2, 1.85, 4.9], target: [0.1, 1.2, -0.5] }, grade: { sky: "#e3a878", fog: [10, 24], saturation: 0.12 } },
  home: { set: Home, view: { camera: [0.1, 1.65, 4.3], target: [0, 1.15, -0.4] }, grade: { sky: "#2a1f33", saturation: 0.08 } },
  cab: {
    set: Ride,
    view: { camera: [1.6, 1.7, 5.4], target: [0, 1.05, 0], fov: 38 },
    grade: { sky: "#4a3a68", fog: [9, 22], saturation: 0.18, contrast: 0.1, hue: -0.03 },
  },
  cafe: { set: Cafe, view: { camera: [-0.1, 1.75, 4.1], target: [0.1, 1.2, -0.3] }, grade: { sky: "#2b1c16", saturation: 0.14, contrast: 0.1 } },
  shop: { set: Shop, view: { camera: [-0.1, 1.8, 4.3], target: [0, 1.25, -0.4] }, grade: { sky: "#22302b", saturation: 0.16 } },
  street: {
    set: Street,
    view: { camera: [-0.2, 1.8, 5], target: [0.2, 1.15, -0.4] },
    grade: { sky: "#9cc3e8", fog: [10, 24], saturation: 0.14, brightness: -0.02 },
  },
  office: { set: Office, view: { camera: [0, 1.75, 4.4], target: [0, 1.25, -0.3] }, grade: { sky: "#8fb0d6", fog: [9, 22], saturation: 0, hue: 0.02 } },
  chat: { set: Park, view: { camera: [0, 1.6, 4], target: [0, 1.15, -0.3] }, grade: { sky: "#a9d2f0", fog: [8, 22], saturation: 0.2 } },
};

export type SceneProps = { name: SceneName; goalsMet: string[]; done: boolean; reaction?: Reaction; character?: string };

export default function Scene3D({ name, goalsMet, done, reaction, character = "" }: SceneProps) {
  const { set: Set, view, grade } = scenes[name];
  return (
    <Stage view={view} grade={grade}>
      <ReactionContext.Provider value={reaction}>
        <Set goalsMet={goalsMet} done={done} character={character} />
      </ReactionContext.Provider>
    </Stage>
  );
}
