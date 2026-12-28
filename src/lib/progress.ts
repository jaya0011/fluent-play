"use client";

import { useMemo, useSyncExternalStore } from "react";

// Kept on this device until sign-in exists.
const STARS = "ew-stars";
const DAYS = "ew-days";
const NAME = "ew-name";
const EVENT = "ew-progress";

type Stars = Record<string, number>;
type Days = Record<string, string[]>;

function get(key: string, fallback: string) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function set(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(EVENT));
}

function parse<T>(raw: string): T {
  try {
    return (JSON.parse(raw) ?? {}) as T;
  } catch {
    return {} as T;
  }
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

function streakFrom(days: Days, today: string) {
  if (!today) return 0;
  const [y, m, d] = today.split("-").map(Number);
  const cursor = new Date(y, m - 1, d);
  // A streak stays alive until a whole day is missed.
  if (!days[today]) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (days[dayKey(cursor)]) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const snapshot = () => JSON.stringify([get(STARS, "{}"), get(DAYS, "{}"), get(NAME, ""), dayKey(new Date())]);
const serverSnapshot = () => JSON.stringify(["{}", "{}", "", ""]);

export function useProgress() {
  const raw = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  return useMemo(() => {
    const [starsRaw, daysRaw, name, today] = JSON.parse(raw) as string[];
    const stars = parse<Stars>(starsRaw);
    const days = parse<Days>(daysRaw);
    const totalStars = Object.values(stars).reduce((a, b) => a + b, 0);
    const xp = totalStars * 100;
    return {
      stars,
      name,
      totalStars,
      xp,
      level: Math.floor(xp / 300) + 1,
      completed: Object.keys(stars).length,
      today: days[today]?.length ?? 0,
      streak: streakFrom(days, today),
    };
  }, [raw]);
}

export type Progress = ReturnType<typeof useProgress>;

export function saveStars(missionId: string, stars: number) {
  const all = parse<Stars>(get(STARS, "{}"));
  all[missionId] = Math.max(stars, all[missionId] ?? 0);
  set(STARS, JSON.stringify(all));

  const days = parse<Days>(get(DAYS, "{}"));
  const today = dayKey(new Date());
  days[today] = [...new Set([...(days[today] ?? []), missionId])];
  set(DAYS, JSON.stringify(days));
}

export const saveName = (name: string) => set(NAME, name.slice(0, 30));
