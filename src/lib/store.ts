import "server-only";
import { createClient } from "@supabase/supabase-js";

export type Turn = { speaker: "character" | "player"; text: string };

export type Attempt = {
  id: string;
  missionId: string;
  turns: Turn[];
  goalsMet: string[];
  status: "playing" | "finished";
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
const db = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

// Without Supabase keys, attempts live in memory and are lost on restart.
const globalStore = globalThis as unknown as { attempts?: Map<string, Attempt> };
const memory = (globalStore.attempts ??= new Map<string, Attempt>());

export async function getAttempt(id: string): Promise<Attempt | null> {
  if (!db) return memory.get(id) ?? null;
  const { data, error } = await db.from("attempts").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Supabase read failed: ${error.message}`);
  if (!data) return null;
  return {
    id: data.id,
    missionId: data.mission_id,
    turns: data.turns,
    goalsMet: data.goals_met,
    status: data.status,
  };
}

export async function saveAttempt(a: Attempt, stars?: number): Promise<void> {
  if (!db) {
    memory.set(a.id, a);
    return;
  }
  const { error } = await db.from("attempts").upsert({
    id: a.id,
    mission_id: a.missionId,
    turns: a.turns,
    goals_met: a.goalsMet,
    status: a.status,
    ...(stars === undefined ? {} : { stars }),
  });
  if (error) throw new Error(`Supabase write failed: ${error.message}`);
}
