"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";
import { speak } from "@/lib/speak";

type Group = { id: string; title: string; phrases: string[] };

export function PhraseList({ groups }: { groups: Group[] }) {
  const stars = useProgress();
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map((g) => (
        <section key={g.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <h2 className="mb-2 font-bold">{g.title}</h2>
          {g.id in stars ? (
            <ul className="flex flex-col gap-2">
              {g.phrases.map((p) => (
                <li key={p} className="flex items-center justify-between gap-3 rounded-xl bg-stone-50 p-3">
                  {p}
                  <button type="button" onClick={() => speak(p)} aria-label={`Listen: ${p}`} className="rounded-full bg-violet-100 px-3 py-1">
                    🔊
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-stone-600">
              🔒 <Link href={`/mission/${g.id}`} className="underline">Finish this mission</Link> to collect its phrases.
            </p>
          )}
        </section>
      ))}
    </div>
  );
}
