"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Scene, type SceneName } from "./scene/Scene";
import { Travel } from "./scene/Travel";

type Props = {
  missionId: string;
  scene: SceneName;
  nextId?: string;
  characterName: string;
  opening: string;
  goals: { id: string; label: string }[];
  hint: string;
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

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const line = new SpeechSynthesisUtterance(text);
  line.lang = "en-IN";
  window.speechSynthesis.speak(line);
}

export function Play({ missionId, scene, nextId, characterName, opening, goals, hint }: Props) {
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
      setAttemptId(data.attemptId);
      setGoalsMet(data.goalsMet);
      setDone(data.done);
    });
  }

  const finish = () => run(async () => setResult(await post("/api/finish", { attemptId })));

  return (
    <div className="flex flex-col gap-4">
      {travelling && nextId && <Travel to={nextId} onArrive={() => router.push(`/mission/${nextId}`)} />}
      <Scene name={scene} goalsMet={goalsMet} done={done} />

      <ul className="flex flex-wrap gap-2 text-sm">
        {goals.map((g) => {
          const met = goalsMet.includes(g.id);
          return (
            <li
              key={g.id}
              className={`rounded-full border px-3 py-1 ${met ? "border-green-600 bg-green-100 text-green-900" : "border-stone-300"}`}
            >
              {met ? "✓ " : ""}
              {g.label}
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col gap-2" aria-live="polite">
        {lines.map((line, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-2xl px-4 py-2 ${line.mine ? "self-end bg-amber-600 text-white" : "self-start bg-stone-100 text-stone-900"}`}
          >
            <p className="text-xs font-semibold opacity-70">{line.mine ? "You" : characterName}</p>
            <p>{line.text}</p>
            {!line.mine && (
              <button type="button" onClick={() => speak(line.text)} className="mt-1 text-xs underline">
                Listen
              </button>
            )}
          </div>
        ))}
      </div>

      {error && <p className="text-red-600">{error}</p>}

      {result ? (
        <section className="flex flex-col gap-3 rounded-2xl border border-stone-300 p-4">
          <p className="text-3xl" aria-label={`${result.stars} of 3 stars`}>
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
            <Link href="/">Town map</Link>
          </div>
        </section>
      ) : (
        <>
          {!done && (
            <form onSubmit={send} className="flex gap-2">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={300}
                placeholder="Type your reply in English"
                aria-label="Your reply"
                className="min-w-0 flex-1 rounded-full border border-stone-300 bg-transparent px-4 py-2"
              />
              <button disabled={busy} className="rounded-full bg-amber-600 px-5 py-2 text-white disabled:opacity-50">
                {busy ? "..." : "Send"}
              </button>
            </form>
          )}
          <div className="flex justify-between text-sm">
            <button type="button" onClick={() => setShowHint(!showHint)} className="underline">
              {showHint ? hint : "Need a hint?"}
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
        </>
      )}
    </div>
  );
}
