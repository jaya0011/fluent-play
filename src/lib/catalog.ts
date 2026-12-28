import type { Progress } from "./progress";

export const MISSION_COUNT = 3;

export type ArtKind = "coffee" | "reply" | "talk" | "call" | "fix";

export type Game = {
  art: ArtKind;
  icon: string;
  title: string;
  tagline: string;
  /** Missing while the game is not built yet. */
  href?: string;
};

export const games: Game[] = [
  { art: "coffee", icon: "☕", title: "Real Life Simulator", tagline: "Order, ask, explore!", href: "/mission/cafe-01" },
  { art: "talk", icon: "👥", title: "Talk to Anyone", tagline: "Chat on your cab ride!", href: "/mission/cab-01" },
  { art: "call", icon: "📞", title: "Phone Call Panic", tagline: "Handle the call!", href: "/mission/home-01" },
  { art: "reply", icon: "💬", title: "Reply Like a Pro", tagline: "Smart replies!" },
  { art: "fix", icon: "✅", title: "Fix My English", tagline: "Find & correct!" },
];

export const badges: { icon: string; title: string; how: string; earned: (p: Progress) => boolean }[] = [
  { icon: "⭐", title: "First Step", how: "Finish one mission", earned: (p) => p.completed >= 1 },
  { icon: "💬", title: "Talker", how: "Finish all three missions", earned: (p) => p.completed >= MISSION_COUNT },
  { icon: "🚀", title: "Regular", how: "Play three days in a row", earned: (p) => p.streak >= 3 },
  { icon: "👑", title: "Top Learner", how: "Collect nine stars", earned: (p) => p.totalStars >= 9 },
];
