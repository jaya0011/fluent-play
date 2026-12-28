import type { Mission } from "./types";

export const findOffice: Mission = {
  id: "street-01",
  title: "Find the Office",
  brief: "You are new in the area. Ask someone the way to the City Office.",
  scene: "street",
  character: { name: "Priya", role: "local passer-by", mood: "helpful but in a small hurry" },
  opening: "Hi there! You look a bit lost. Can I help?",
  goals: [
    {
      id: "way",
      label: "Ask the way to the office",
      keywords: /\b(office|way|where|reach|direction)/i,
      demoAsk: "Sure. Where do you want to go?",
      example: "Excuse me, how do I get to the City Office?",
    },
    {
      id: "far",
      label: "Ask how far it is",
      keywords: /\b(how far|far|distance|how long|walk|minutes)\b/i,
      demoAsk: "Go straight and turn left at the signal. Anything else you want to know?",
      example: "Is it far from here?",
    },
    {
      id: "thanks",
      label: "Say thank you",
      keywords: /\b(thank|thanks)\b/i,
      demoAsk: "It's only a five minute walk. Are you all set now?",
      example: "Thank you so much for your help.",
    },
  ],
  twist: "After giving directions once, use one landmark such as a bank or a signal, and check that the player understood.",
  closing: "You're welcome. Have a nice day!",
  phrases: ["Excuse me, how do I get to the City Office?", "Is it far from here?"],
  hintHindi: "'Excuse me' se shuru karo, phir 'How do I get to...?' poochho.",
  maxTurns: 8,
};
