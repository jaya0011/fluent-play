"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { saveStars } from "@/lib/progress";
import { speak } from "@/lib/speak";
import { Scene, type SceneName } from "./scene/Scene";
import { Travel } from "./scene/Travel";
import { MicButton } from "./MicButton";

type Props = {
  missionId: string;
  scene: SceneName;
  nextId?: string;
  characterName: string;
  characterRole: string;
  opening: string;
  goals: { id: string; label: string; example: string }[];
  hint: string;
  /** Offer a sample sentence beside each goal. */
  examples: boolean;
};

type Line = { mine: boolean; text: string };
type Result = {
  stars: number;
  tips: { said: string; better: string; why: string }[];
  phrases: string[];
};

async function post(url: string, body: object) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export function Play({ missionId, scene, nextId, characterName, characterRole, opening, goals, hint, examples }: Props) {
  const [lines, setLines] = useState<Line[]>([{ mine: false, text: opening }]);
  const [text, setText] = useState("");
  const [attemptId, setAttemptId] = useState<string>();
  const [goalsMet, setGoalsMet] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<Result>();
  const [travelling, setTravelling] = useState(false);
  const router = useRouter();
  const [reaction, setReaction] = useState<{ good: boolean; turn: number }>();
  const next = goals.find((g) => !goalsMet.includes(g.id));
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [lines, result, error]);

  async function run(task: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await task();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  function send(e: React.FormEvent) {
    e.preventDefault();
    const said = text.trim();
    if (!said) return;
    run(async () => {
      const data = await post("/api/turn", { missionId, attemptId, text: said });
      setLines((l) => [...l, { mine: true, text: said }, { mine: false, text: data.reply }]);
      setText("");
      setShowHint(false);
      setReaction({ good: data.goalsMet.length > goalsMet.length, turn: lines.length });
      speak(data.reply);
      setAttemptId(data.attemptId);
      setGoalsMet(data.goalsMet);
      setDone(data.done);
    });
  }

  const finish = () =>
    run(async () => {
      const data: Result = await post("/api/finish", { attemptId });
      saveStars(missionId, data.stars);
      setResult(data);
    });

  return (
    <div className="grid gap-4 lg:h-[calc(100dvh-11rem)] lg:min-h-[35rem] lg:grid-cols-[11fr_9fr] lg:grid-rows-[minmax(0,1fr)]">
      {travelling && nextId && <Travel to={nextId} onArrive={() => router.push(`/mission/${nextId}`)} />}

      <div className="flex min-h-0 flex-col gap-3 lg:overflow-y-auto">
        <div className="relative shrink-0 overflow-hidden rounded-2xl shadow-md">
          <Scene name={scene} goalsMet={goalsMet} done={done} reaction={reaction} character={characterName} />
          {reaction && (
            <p
              key={reaction.turn}
              className={`anim-pop pointer-events-none absolute left-4 top-4 rounded-full px-4 py-2 font-extrabold text-white shadow-lg ${reaction.good ? "bg-emerald-500" : "bg-orange-500"}`}
            >
              {reaction.good ? "👍 Got it!" : "🤔 Sorry?"}
            </p>
          )}
        </div>
        <section className="flex flex-1 shrink-0 flex-col gap-2 rounded-2xl border border-violet-100 bg-white p-3 shadow-md">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-black">🎯 Your goals</h2>
            <p className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-800">
              {goalsMet.length} of {goals.length} done
            </p>
          </div>
          <ol className="grid flex-1 gap-2 sm:grid-cols-2">
            {goals.map((g, i) => {
              const met = goalsMet.includes(g.id);
              return (
                <li
                  key={g.id}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-2 ${met ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-violet-100 bg-violet-50/60"}`}
                >
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-black text-white ${met ? "bg-emerald-500" : "bg-violet-500"}`}>
                    {met ? "✓" : i + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-bold leading-tight">{g.label}</span>
                  {examples && <button
                    type="button"
                    onClick={() => speak(g.example)}
                    aria-label={`Hear an example: ${g.label}`}
                    className="shrink-0 rounded-full border border-violet-200 bg-white px-3 py-1 text-xs font-bold text-violet-800 hover:bg-violet-100"
                  >
                    🔊 Example
                  </button>}
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      <section className="flex h-[30rem] min-h-0 flex-col overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-md lg:h-auto">
        <div className="flex items-center gap-3 border-b border-violet-100 bg-violet-50 px-4 py-3">
          <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-purple-500 font-black text-white">
            {characterName[0]}
          </span>
          <p className="leading-tight">
            <span className="block font-black">{characterName}</span>
            <span className="text-xs capitalize text-indigo-700">{characterRole}</span>
          </p>
        </div>
        <div ref={log} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
          {lines.map((line, i) => (
            <div
              key={i}
              className={`max-w-[85%] shrink-0 rounded-2xl px-4 py-2 ${line.mine ? "self-end bg-violet-600 text-white" : "self-start bg-stone-100"}`}
            >
              <p>{line.text}</p>
              {!line.mine && (
                <button type="button" onClick={() => speak(line.text)} className="mt-1 text-xs text-stone-600">
                  🔊 Listen
                </button>
              )}
            </div>
          ))}
          {error && <p className="text-red-600">{error}</p>}
          {result && (
        <section className="flex shrink-0 flex-col gap-3 rounded-2xl border border-stone-300 p-4">
          <p className="text-3xl text-amber-500" aria-label={`${result.stars} of 3 stars`}>
            {"★".repeat(result.stars)}
            {"☆".repeat(3 - result.stars)}
          </p>
          {result.tips.map((tip, i) => (
            <div key={i} className="text-sm">
              <p className="opacity-70">You said: {tip.said}</p>
              <p className="font-semibold">Try: {tip.better}</p>
              <p>{tip.why}</p>
            </div>
          ))}
          <div>
            <p className="font-semibold">Phrases to keep</p>
            {result.phrases.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {nextId && (
            <button
              type="button"
              onClick={() => setTravelling(true)}
              className="rounded-full bg-green-700 px-5 py-3 font-semibold text-white"
            >
              Continue the journey →
            </button>
          )}
          <div className="flex gap-4 underline">
            <button type="button" onClick={() => window.location.reload()}>
              Play again
            </button>
            <Link href="/">Home</Link>
          </div>
        </section>
          )}
        </div>
        {!result && (
          <div className="flex flex-col gap-2 border-t border-stone-200 p-3">
          {!done && (
            <form onSubmit={send} className="flex gap-2">
                <MicButton onText={setText} />
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={300}
                placeholder="Speak or type in English"
                aria-label="Your reply"
                className="min-w-0 flex-1 rounded-full border border-stone-300 bg-white px-4 py-3 focus:border-violet-600 focus:outline-none"
              />
              <button disabled={busy} className="rounded-full bg-violet-600 px-6 py-3 font-semibold text-white disabled:opacity-50">
                {busy ? "..." : "Send"}
              </button>
            </form>
          )}
          {showHint && next && (
              <div className="flex flex-col items-start gap-1 rounded-xl bg-violet-50 p-3 text-sm">
                <p>{hint}</p>
                <button
                  type="button"
                  onClick={() => setText(next.example)}
                  className="rounded-full border border-violet-300 bg-white px-3 py-1 font-bold text-violet-800"
                >
                  {next.example}
                </button>
              </div>
            )}
            <div className="flex justify-between text-sm">
            <button type="button" onClick={() => setShowHint(!showHint)} className="underline">
              {showHint ? "Hide hint" : "💡 Need a hint?"}
            </button>
            {attemptId && (
              <button
                type="button"
                onClick={finish}
                disabled={busy}
                className={done ? "rounded-full bg-green-700 px-5 py-2 text-white" : "underline"}
              >
                Finish mission
              </button>
            )}
          </div>
          </div>
        )}
      </section>
    </div>
  );
}
