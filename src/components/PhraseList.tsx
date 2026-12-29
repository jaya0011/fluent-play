"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useProgress } from "@/lib/progress";
import { speak } from "@/lib/speak";

type Group = { id: string; title: string; brief: string; phrases: string[] };

// Everyone starts with these; finished missions add their own.
const STARTERS = ["Hello!", "Thank you!", "Excuse me", "Good morning!", "How are you?"];

function Chip({ phrase }: { phrase: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(phrase)}
      aria-label={`Listen: ${phrase}`}
      className="rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-left font-bold hover:bg-violet-100"
    >
      <span aria-hidden className="mr-2">⭐</span>
      {phrase}
    </button>
  );
}

export function PhraseList({ groups }: { groups: Group[] }) {
  const { stars } = useProgress();
  const [all, setAll] = useState(false);
  const collected = [...STARTERS, ...groups.filter((g) => g.id in stars).flatMap((g) => g.phrases)];

  return (
    <>
      <div className="grid flex-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((g) => {
          const done = g.id in stars;
          return (
            <section key={g.id} className="flex flex-col gap-3 rounded-3xl border border-violet-100 bg-white/90 p-4 shadow-md shadow-violet-100">
              <div className="flex items-center gap-4">
                <div className="relative aspect-[3/2] w-32 shrink-0 overflow-hidden rounded-2xl 2xl:w-48">
                  <Image src={`/art/missions/${g.id}.webp`} alt="" fill sizes="192px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl font-black leading-tight">{g.title}</h2>
                  <p className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${done ? "bg-emerald-100 text-emerald-800" : "bg-violet-100 text-violet-800"}`}>
                    {done ? "✅ Collected" : `🔒 ${g.phrases.length} phrases`}
                  </p>
                </div>
              </div>
              <p className="text-sm text-indigo-800">{g.brief}</p>
              <ul className="flex flex-col gap-2">
                {g.phrases.map((p, i) => (
                  <li key={p}>
                    {done ? (
                      <Chip phrase={p} />
                    ) : (
                      <p className="rounded-full border border-dashed border-violet-200 px-4 py-2 text-sm text-indigo-400">
                        <span aria-hidden className="mr-2">🔒</span>Phrase {i + 1}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              <Link
                href={`/mission/${g.id}`}
                className="mt-auto rounded-full bg-gradient-to-r from-violet-600 to-purple-500 py-3 text-center font-bold text-white shadow-lg shadow-violet-200 hover:brightness-110"
              >
                {done ? "Play again" : "Start mission"} →
              </Link>
            </section>
          );
        })}
      </div>

      <section className="relative overflow-hidden rounded-3xl border border-violet-100 bg-white/70 p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-black">
            <span aria-hidden className="mr-2">⭐</span>Your Phrase Collection
          </h2>
          {collected.length > STARTERS.length && (
            <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="shrink-0 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 px-5 py-2 font-bold text-white">
              {all ? "Show less" : "View All →"}
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-3 md:pr-64">
          {(all ? collected : collected.slice(0, STARTERS.length)).map((p) => (
            <Chip key={p} phrase={p} />
          ))}
        </div>
        <div className="pointer-events-none absolute bottom-0 right-3 hidden aspect-[370/118] w-60 md:block">
          <Image src="/art/phrase-book.webp" alt="" fill sizes="240px" className="object-contain object-bottom" />
        </div>
      </section>
    </>
  );
}
