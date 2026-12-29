import type { Mission } from "./types";

export const rideToCafe: Mission = {
  id: "cab-01",
  title: "Ride to the Café",
  brief: "You are in the cab. Talk to the driver on the way.",
  level: 1,
  scene: "cab",
  next: "cafe-01",
  character: { name: "Ramesh", role: "cab driver", mood: "chatty and helpful" },
  opening: "Good morning! Where would you like to go?",
  goals: [
    {
      id: "where",
      label: "Say where you are going",
      keywords: /\b(caf[eé]|coffee\b)/i,
      demoAsk: "Sorry, where exactly are we going?",
      example: "Please take me to the café.",
    },
    {
      id: "time",
      label: "Ask how long it takes",
      keywords: /\b(how long|how much time|when will|how far|reach)\b/i,
      demoAsk: "We are on the way. Is there anything you want to ask about the time?",
      example: "How long will it take?",
    },
    {
      id: "fare",
      label: "Ask the fare",
      keywords: /\b(fare|price|charges?|cost|how much(?! time))\b/i,
      demoAsk: "It's about fifteen minutes. Anything about the payment?",
      example: "How much is the fare?",
    },
    {
      id: "stop",
      label: "Say where to stop",
      keywords: /\b(stop|drop|gate|corner|entrance)\b/i,
      demoAsk: "We are almost there. Where exactly should I stop?",
      example: "Please stop near the main gate.",
    },
    {
      id: "thanks",
      label: "Thank the driver",
      keywords: /\b(thank|thanks)\b/i,
      demoAsk: "Sure, I will stop right there. Here is your change. Have a good day!",
      example: "Thank you, have a nice day!",
    },
  ],
  twist: "Partway through, say there is heavy traffic on the main road and ask if a longer route is okay.",
  closing: "It's one hundred and twenty rupees. Here we are, the café is on your left!",
  phrases: ["Could you take me to the café, please?", "How long will it take?"],
  hintHindi: "Poochho: 'How long will it take?' aur 'How much is the fare?'",
  maxTurns: 12,
};
