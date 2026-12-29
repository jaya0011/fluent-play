import type { Mission } from "./types";

export const findOffice: Mission = {
  id: "street-01",
  title: "Find the Office",
  brief: "You are new in the area. Ask someone the way to the City Office.",
  level: 1,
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
      demoAsk: "Go straight and turn left at the signal. Is there anything you want to know about the distance?",
      example: "Is it far from here?",
    },
    {
      id: "transport",
      label: "Ask about a bus or auto",
      keywords: /\b(bus|auto|metro|rickshaw|train)\b/i,
      demoAsk: "It is about two kilometres from here. Do you want to walk, or something else?",
      example: "Can I take a bus there?",
    },
    {
      id: "repeat",
      label: "Ask them to say it again",
      keywords: /\b(repeat|again|slowly|pardon)\b/i,
      demoAsk: "Yes, bus number twelve. Get down at the bank, turn left at the signal, and it is next to the park. Got that?",
      example: "Could you say that again, slowly?",
    },
    {
      id: "thanks",
      label: "Say thank you",
      keywords: /\b(thank|thanks)\b/i,
      demoAsk: "Sure. Bus twelve. Get down at the bank. It is next to the park. Are you all set now?",
      example: "Thank you so much for your help.",
    },
  ],
  twist: "After giving directions once, use one landmark such as a bank or a signal, and check that the player understood.",
  closing: "You're welcome. Have a nice day!",
  phrases: ["Excuse me, how do I get to the City Office?", "Is it far from here?"],
  hintHindi: "'Excuse me' se shuru karo, phir 'How do I get to...?' poochho.",
  maxTurns: 12,
};
