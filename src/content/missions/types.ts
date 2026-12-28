export type Goal = {
  id: string;
  label: string;
  /** Used by the scripted demo actor when no AI key is set. */
  keywords: RegExp;
  demoAsk: string;
};

export type Mission = {
  id: string;
  title: string;
  brief: string;
  art: string;
  character: { name: string; role: string; mood: string };
  opening: string;
  goals: Goal[];
  twist: string;
  closing: string;
  phrases: string[];
  hintHindi: string;
  maxTurns: number;
};
