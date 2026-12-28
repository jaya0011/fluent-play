import { z } from "zod";
import { getMission } from "@/content/missions";
import { coach } from "@/lib/ai";
import { allowRequest } from "@/lib/rate-limit";
import { getAttempt, saveAttempt } from "@/lib/store";

const Body = z.object({ attemptId: z.uuid() });
const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (!allowRequest(request)) return fail("Please wait a few minutes.", 429);

  const body = Body.safeParse(await request.json().catch(() => null));
  if (!body.success) return fail("Invalid request.", 400);

  try {
    const attempt = await getAttempt(body.data.attemptId);
    const mission = attempt && getMission(attempt.missionId);
    if (!attempt || !mission || attempt.status !== "playing") return fail("This game has ended.", 409);

    const feedback = await coach(mission, attempt.turns);
    const goalStar = attempt.goalsMet.length === mission.goals.length;
    const stars = [goalStar, feedback.clear, feedback.polite].filter(Boolean).length;
    await saveAttempt({ ...attempt, status: "finished" }, stars);

    return Response.json({ stars, tips: feedback.tips.slice(0, 3), phrases: mission.phrases });
  } catch (error) {
    console.error(error);
    return fail("Could not load your feedback. Please try again.", 502);
  }
}
