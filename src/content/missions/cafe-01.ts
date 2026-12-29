import type { Mission } from "./types";

export const orderCoffee: Mission = {
  id: "cafe-01",
  title: "Order a Coffee",
  brief: "You are at a coffee shop. The cashier is waiting for your order.",
  level: 1,
  scene: "cafe",
  character: { name: "Meera", role: "cashier", mood: "friendly, a bit busy" },
  opening: "Hi! What would you like to order?",
  goals: [
    {
      id: "drink",
      label: "Name a drink",
      keywords: /\b(coffee|latte|cappuccino|espresso|americano|mocha|tea|chai)\b/i,
      demoAsk: "Sure! Which drink would you like?",
      example: "Can I get a latte, please?",
    },
    {
      id: "size",
      label: "Choose a size",
      keywords: /\b(small|medium|regular|large)\b/i,
      demoAsk: "What size: small, medium or large?",
      example: "A medium one, please.",
    },
    {
      id: "where",
      label: "Say have here or take away",
      keywords: /\b(here|take ?away|to go|parcel|takeout)\b/i,
      demoAsk: "Is that to have here or take away?",
      example: "To take away, please.",
    },
    {
      id: "food",
      label: "Order a snack or say no",
      keywords: /\b(sandwich|cake|muffin|cookie|samosa|croissant|snack|puff|nothing else)\b/i,
      demoAsk: "Would you like a snack with that? We have fresh sandwiches and muffins.",
      example: "Can I also have a sandwich?",
    },
    {
      id: "pay",
      label: "Say how you will pay",
      keywords: /\b(cash|card|upi|online|scan|paytm|gpay|pay)\b/i,
      demoAsk: "Good choice! That is two hundred and forty rupees. How would you like to pay?",
      example: "I will pay by card.",
    },
  ],
  twist: "When the player first mentions milk or a milk drink, say regular milk has run out and offer oat milk.",
  closing: "Great, your order will be ready in two minutes. Thank you!",
  phrases: ["Can I get a medium latte, please?", "To take away, please."],
  hintHindi: "Order dene ke liye 'Can I get...' se shuru karo.",
  maxTurns: 12,
};
