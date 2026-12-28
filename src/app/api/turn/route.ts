import { z } from "zod";
import { getMission } from "@/content/missions";
import { actorTurn } from "@/lib/ai";
import { allowRequest } from "@/lib/rate-limit";
import { getAttempt, saveAttempt, type Attempt } from "@/lib/store";

const Body = z.object({
  missionId: z.string(),
  attemptId: z.uuid().optional(),
  text: z.string().trim().min(1).max(300),
});

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (!allowRequest(request)) return fail("Too many messages. Please wait a few minutes.", 429);

  const body = Body.safeParse(await request.json().catch(() => null));
  if (!body.success) return fail("Please type a message of up to 300 characters.", 400);

  const mission = getMission(body.data.missionId);
  if (!mission) return fail("Mission not found.", 404);

  try {
    const attempt: Attempt | null = body.data.attemptId
      ? await getAttempt(body.data.attemptId)
      : {
          id: crypto.randomUUID(),
          missionId: mission.id,
          turns: [{ speaker: "character", text: mission.opening }],
          goalsMet: [],
          status: "playing",
        };
    if (!attempt || attempt.missionId !== mission.id || attempt.status !== "playing") {
      return fail("This game has ended. Please start again.", 409);
    }
    const used = attempt.turns.filter((t) => t.speaker === "player").length;
    if (used >= mission.maxTurns) return fail("No turns left. Finish the mission.", 409);

    const turns = [...attempt.turns, { speaker: "player" as const, text: body.data.text }];
    const result = await actorTurn(mission, turns, attempt.goalsMet);
    const goalsMet = mission.goals
      .map((g) => g.id)
      .filter((id) => attempt.goalsMet.includes(id) || result.goalsMet.includes(id));

    await saveAttempt({
      ...attempt,
      turns: [...turns, { speaker: "character", text: result.reply }],
      goalsMet,
    });

    return Response.json({
      attemptId: attempt.id,
      reply: result.reply,
      goalsMet,
      done: goalsMet.length === mission.goals.length || used + 1 >= mission.maxTurns,
    });
  } catch (error) {
    console.error(error);
    return fail("Sorry, could you say that again?", 502);
  }
}
