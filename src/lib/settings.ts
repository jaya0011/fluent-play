"use client";

import { useMemo, useSyncExternalStore } from "react";

// Kept on this device until sign-in exists.
const KEY = "ew-settings";
const EVENT = "ew-settings-change";

export const AVATARS = ["🦁", "🐼", "🦊", "🐸", "🦄", "🐯", "🚀", "⚽"];

export const AGES = [
  { value: "4-7", label: "4–7", icon: "🧸" },
  { value: "8-12", label: "8–12", icon: "🎒" },
  { value: "13-17", label: "13–17", icon: "🎧" },
  { value: "18+", label: "18+", icon: "💼" },
] as const;

export const SPEEDS = [
  { value: "slow", label: "Slow", icon: "🐢", rate: 0.7 },
  { value: "normal", label: "Normal", icon: "🚶", rate: 1 },
  { value: "fast", label: "Fast", icon: "🐇", rate: 1.2 },
] as const;

export const VOLUMES = [
  { value: "off", label: "Off", icon: "🔇", level: 0 },
  { value: "soft", label: "Soft", icon: "🎵", level: 0.4 },
  { value: "louder", label: "Louder", icon: "🎶", level: 1 },
] as const;

export const DAILY_GOALS = [
  { value: 1, label: "1 mission", icon: "🌱" },
  { value: 2, label: "2 missions", icon: "🌿" },
  { value: 3, label: "3 missions", icon: "🌳" },
] as const;

export type Settings = {
  avatar: string;
  age: (typeof AGES)[number]["value"] | "";
  speed: (typeof SPEEDS)[number]["value"];
  music: (typeof VOLUMES)[number]["value"];
  dailyGoal: (typeof DAILY_GOALS)[number]["value"];
};

const defaults: Settings = { avatar: "", age: "", speed: "normal", music: "off", dailyGoal: 3 };

function read() {
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

function parse(raw: string): Settings {
  try {
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export const getSettings = () => parse(read());

export function useSettings() {
  const raw = useSyncExternalStore(subscribe, read, () => "{}");
  return useMemo(() => parse(raw), [raw]);
}

export function saveSettings(change: Partial<Settings>) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...getSettings(), ...change }));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(EVENT));
}
