import { missions } from "@/content/missions";
import type { Mission } from "@/content/missions/types";

export type Level = Mission["level"];

/** Missions to finish in one level before the next one opens. */
export const UNLOCK_AFTER = 3;

export const LEVELS: { level: Level; name: string; icon: string; about: string }[] = [
  { level: 1, name: "Starter", icon: "🌱", about: "Short everyday requests, with examples to copy." },
  { level: 2, name: "Explorer", icon: "🚀", about: "Solve problems and give more detail." },
  { level: 3, name: "Pro", icon: "👑", about: "Work and tricky talks, without example buttons." },
];

export const levelInfo = (level: Level) => LEVELS[level - 1];

/** How many missions of a level have been finished. */
export const finishedIn = (level: Level, stars: Record<string, number>) =>
  missions.filter((m) => m.level === level && m.id in stars).length;

export const isUnlocked = (level: Level, stars: Record<string, number>) =>
  level === 1 || finishedIn((level - 1) as Level, stars) >= UNLOCK_AFTER;
