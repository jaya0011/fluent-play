import type { Mission } from "./types";

export const friendMessage: Mission = {
  id: "chat-01",
  title: "Message from a Friend",
  brief: "Your friend invites you to a movie. Reply and fix a plan.",
  level: 1,
  scene: "chat",
  character: { name: "Neha", role: "your friend, chatting on the phone", mood: "excited and casual" },
  opening: "Hey! Are you free this Sunday? Let's watch a movie!",
  goals: [
    {
      id: "answer",
      label: "Say yes or no",
      keywords: /\b(yes|yeah|sure|ok|okay|no|sorry|can't|cannot|busy|free|love to)\b/i,
      demoAsk: "So, can you come or not?",
      example: "Sure, I'd love to!",
    },
    {
      id: "movie",
      label: "Ask or suggest a movie",
      keywords: /\b(movie|film|comedy|action|horror|cartoon)\b/i,
      demoAsk: "There are so many good ones showing! What do you want to watch?",
      example: "Which movie shall we watch?",
    },
    {
      id: "time",
      label: "Suggest a time",
      keywords: /\b(morning|afternoon|evening|night|noon|o'?clock|\d{1,2}\s*([ap]\.?m\.?)?|saturday|monday)\b/i,
      demoAsk: "Cool. What time works for you?",
      example: "How about five in the evening?",
    },
    {
      id: "place",
      label: "Say where to meet",
      keywords: /\b(at the|mall|cinema|theatre|theater|station|home|house|gate|café|cafe|meet)\b/i,
      demoAsk: "Nice! Where should we meet?",
      example: "Let's meet at the mall gate.",
    },
    {
      id: "bye",
      label: "Say goodbye",
      keywords: /\b(bye|see you|see ya|take care)\b/i,
      demoAsk: "Sounds good! I will book the tickets tonight. Talk later?",
      example: "Great, see you on Sunday!",
    },
  ],
  twist: "After a time is suggested, say you have a class until then and ask for a slightly later time.",
  closing: "Perfect! See you there. Don't be late!",
  phrases: ["Sure, I'd love to!", "How about five in the evening?"],
  hintHindi: "'Sure, I'd love to' se haan bolo, phir 'How about...?' se time suggest karo.",
  maxTurns: 12,
};
