export type Goal = {
  id: string;
  label: string;
  /** Used by the scripted demo actor when no AI key is set. */
  keywords: RegExp;
  demoAsk: string;
  /** A reply the player can copy when stuck. */
  example: string;
  /** Any answer counts when the character has just asked for this (names, places). */
  openAnswer?: boolean;
};

export type Mission = {
  id: string;
  title: string;
  brief: string;
  scene: "home" | "cab" | "cafe" | "shop" | "street" | "office" | "chat" | "restaurant" | "clinic" | "station" | "meeting";
  /** 1 is the easiest. */
  level: 1 | 2 | 3;
  /** Mission that follows this one in the journey. */
  next?: string;
  character: { name: string; role: string; mood: string };
  opening: string;
  goals: Goal[];
  twist: string;
  closing: string;
  phrases: string[];
  hintHindi: string;
  maxTurns: number;
};
