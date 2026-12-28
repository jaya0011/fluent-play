import type { Mission } from "./types";

export const bookCab: Mission = {
  id: "home-01",
  title: "Book a Cab",
  brief: "You are at home and want to go to the café. Call for a cab.",
  scene: "home",
  next: "cab-01",
  character: { name: "Sonu", role: "cab booking agent", mood: "quick and polite" },
  opening: "Hello, City Cabs. How can I help you?",
  goals: [
    {
      id: "cab",
      label: "Ask for a cab",
      keywords: /\b(cab|taxi|ride|car|book)\b/i,
      demoAsk: "Sure. Would you like to book a cab?",
      example: "I'd like to book a cab, please.",
    },
    {
      id: "pickup",
      label: "Say where to pick you up",
      keywords: /\b(from|home|house|road|street|colony|sector|pick)\b/i,
      demoAsk: "Where should we pick you up from?",
      example: "Please pick me up from my home.",
      openAnswer: true,
    },
    {
      id: "when",
      label: "Say when you need it",
      keywords: /\b(now|soon|today|tonight|tomorrow|morning|afternoon|evening|night|noon|minutes?|hours?|o'?clock|half past|quarter|\d{1,2}([:.]\d{2})?\s*([ap]\.?m\b\.?)?)(?!\w)/i,
      demoAsk: "When do you need the cab?",
      example: "I need it at 5 p.m.",
    },
  ],
  twist: "When the player gives the pickup place, say you did not catch it and ask for a nearby landmark, once.",
  closing: "Done! Your cab will reach you in five minutes. Please be ready.",
  phrases: ["I'd like to book a cab, please.", "Can you pick me up from my home?"],
  hintHindi: "Aise shuru karo: 'I'd like to book a cab...'",
  maxTurns: 8,
};
