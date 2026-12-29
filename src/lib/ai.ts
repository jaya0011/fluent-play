import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import type { Mission } from "@/content/missions/types";
import type { Turn } from "./store";

export const aiEnabled = Boolean(process.env.ANTHROPIC_API_KEY);
const model = process.env.ACTOR_MODEL || "claude-opus-5-6";
const client = aiEnabled ? new Anthropic() : null;

const ActorReply = z.object({
  reply: z.string(),
  goalsMet: z.array(z.string()),
});

const Feedback = z.object({
  clear: z.boolean(),
  polite: z.boolean(),
  tips: z.array(z.object({ said: z.string(), better: z.string(), why: z.string() })),
});
export type Feedback = z.infer<typeof Feedback>;

const transcript = (m: Mission, turns: Turn[]) =>
  turns.map((t) => `${t.speaker === "player" ? "Player" : m.character.name}: ${t.text}`).join("\n");

async function ask<T extends z.ZodType>(
  schema: T,
  effort: "low" | "medium",
  system: string,
  content: string,
): Promise<z.infer<T>> {
  const response = await client!.beta.messages.parse({
    model,
    max_tokens: 4000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system,
    messages: [{ role: "user", content }],
    output_config: { effort, format: betaZodOutputFormat(schema) },
  });
  if (response.stop_reason !== "end_turn" || !response.parsed_output) {
    throw new Error(`No usable AI output: ${response.stop_reason}`);
  }
  return response.parsed_output;
}

export async function actorTurn(m: Mission, turns: Turn[], goalsMet: string[]) {
  if (!client) return demoActor(m, turns, goalsMet);
  const goals = m.goals.map((g) => `- ${g.id}: ${g.label}`).join("\n");
  return ask(
    ActorReply,
    "low",
    `This is an English speaking practice game for Hindi speakers. You play ${m.character.name}, a ${m.character.role} who is ${m.character.mood}.
Write your next spoken line in simple English, two or three short sentences. ${m.level === 1 ? "Use very easy words." : m.level === 3 ? "Speak naturally, and ask for more detail when an answer is thin." : ""}
Make it a real conversation: react to what the player said, then move on with one follow-up question. Lead towards one unmet goal at a time. Never correct the player's grammar; this is a real conversation. If the meaning is unclear, ask as a real ${m.character.role} would. If the player goes off topic, steer back politely.
Twist: ${m.twist}
Goals the player is working towards:
${goals}
In goalsMet, list the ids of every goal the player has achieved so far. When all are achieved, wrap up naturally and say goodbye.`,
    `Conversation so far:\n${transcript(m, turns)}`,
  );
}

export async function coach(m: Mission, turns: Turn[]): Promise<Feedback> {
  if (!client) return demoCoach(m, turns);
  return ask(
    Feedback,
    "medium",
    `You give feedback to a Hindi speaker who just practised this situation in English: ${m.brief}
Judge only the Player lines. "clear" means a real ${m.character.role} would understand them. "polite" means the tone suits the situation. Give at most three tips, most useful first: quote what they said, give a more natural way, and explain why in very simple English. Return no tips if nothing needs improving.`,
    transcript(m, turns),
  );
}

function demoActor(m: Mission, turns: Turn[], goalsMet: string[]) {
  const said = turns.at(-1)?.text ?? "";
  const asked = turns.at(-2)?.text ?? "";
  const met = m.goals.filter(
    (g) => goalsMet.includes(g.id) || g.keywords.test(said) || (g.openAnswer && asked === g.demoAsk),
  );
  const next = m.goals.find((g) => !met.includes(g));
  let reply = next ? next.demoAsk : m.closing;
  // Never repeat the same question word for word: show a way to answer it.
  if (next && asked.endsWith(next.demoAsk)) reply = `Sorry, I didn't get that. You can say: "${next.example}"`;
  return { reply, goalsMet: met.map((g) => g.id) };
}

function demoCoach(m: Mission, turns: Turn[]): Feedback {
  const lines = turns.filter((t) => t.speaker === "player").map((t) => t.text);
  const polite = lines.some((l) => /\b(please|thank|thanks)\b/i.test(l));
  return {
    clear: lines.length > 0,
    polite,
    tips: polite
      ? []
      : [{ said: lines[0] ?? "", better: m.phrases[0], why: "Adding 'please' sounds friendly." }],
  };
}
