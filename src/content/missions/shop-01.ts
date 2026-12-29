import type { Mission } from "./types";

export const buyMilk: Mission = {
  id: "shop-01",
  title: "Buy Some Milk",
  brief: "You are at the corner shop. Buy milk and pay for it.",
  level: 1,
  scene: "shop",
  character: { name: "Gupta ji", role: "shopkeeper", mood: "cheerful and talkative" },
  opening: "Hello! What can I get for you today?",
  goals: [
    {
      id: "milk",
      label: "Ask for milk",
      keywords: /\bmilk\b/i,
      demoAsk: "Yes, tell me. What do you need?",
      example: "Can I have a packet of milk, please?",
    },
    {
      id: "price",
      label: "Ask the price",
      keywords: /\b(how much|price|cost|rate)\b/i,
      demoAsk: "Here is your milk. Anything you want to know about it?",
      example: "How much is it?",
    },
    {
      id: "more",
      label: "Ask for one more thing",
      keywords: /\b(bread|eggs?|sugar|biscuits?|rice|butter|salt|atta)\b/i,
      demoAsk: "It is thirty rupees a packet. Do you need anything else today?",
      example: "Do you also have fresh bread?",
    },
    {
      id: "pay",
      label: "Say how you will pay",
      keywords: /\b(cash|card|upi|online|scan|paytm|gpay|pay|change)\b/i,
      demoAsk: "Yes, fresh bread came this morning. How would you like to pay for everything?",
      example: "Can I pay by UPI?",
    },
    {
      id: "bag",
      label: "Ask for a bag",
      keywords: /\b(bag|carry)\b/i,
      demoAsk: "Payment done! You have many things in your hand. Do you need something?",
      example: "Could I have a bag, please?",
    },
  ],
  twist: "When the player asks for milk, say the usual brand is finished and ask if another brand is okay.",
  closing: "Payment received. Thank you, come again!",
  phrases: ["Can I have a packet of milk, please?", "Can I pay by UPI?"],
  hintHindi: "Maangne ke liye 'Can I have...' aur daam ke liye 'How much is it?' bolo.",
  maxTurns: 12,
};
