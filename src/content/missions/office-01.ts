import type { Mission } from "./types";

export const runningLate: Mission = {
  id: "office-01",
  title: "Running Late",
  brief: "You will be late for work. Call your manager and explain.",
  level: 2,
  scene: "office",
  character: { name: "Anita", role: "manager", mood: "busy but fair" },
  opening: "Good morning, Anita speaking.",
  goals: [
    {
      id: "late",
      label: "Say you will be late",
      keywords: /\b(late|delay|delayed)\b/i,
      demoAsk: "Yes, tell me. What happened?",
      example: "I'm sorry, I will be a little late today.",
    },
    {
      id: "why",
      label: "Give the reason",
      keywords: /\b(because|traffic|bus|train|metro|car|bike|rain|sick|doctor|broke|puncture)\b/i,
      demoAsk: "I see. Why are you running late?",
      example: "There is heavy traffic on the way.",
    },
    {
      id: "when",
      label: "Say when you will arrive",
      keywords: /\b(minutes?|hours?|by \d|at \d|o'?clock|half past|soon|noon)\b/i,
      demoAsk: "All right. When will you reach the office?",
      example: "I will reach in thirty minutes.",
    },
    {
      id: "cover",
      label: "Say who will cover for you",
      keywords: /\b(cover|handle|colleague|teammate|join|take care)\b/i,
      demoAsk: "We have a client meeting at ten. Who can take your place?",
      example: "My colleague Ravi will handle the meeting.",
    },
    {
      id: "work",
      label: "Promise to finish your work",
      keywords: /\b(finish|send|complete|stay)\b/i,
      demoAsk: "Good. And what about the report that is due today?",
      example: "I will finish the report by this evening.",
    },
  ],
  twist: "When the player gives the reason, mention there is a meeting at ten and ask who can cover for them.",
  closing: "Thanks for letting me know. Come safely.",
  phrases: ["I'm sorry, I will be a little late today.", "I will reach in thirty minutes."],
  hintHindi: "Pehle 'I'm sorry, I will be late' bolo, phir wajah aur time batao.",
  maxTurns: 12,
};
