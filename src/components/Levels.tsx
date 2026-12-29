"use client";

import Image from "next/image";
import Link from "next/link";
import { missions } from "@/content/missions";
import { finishedIn, isUnlocked, levelInfo, LEVELS, UNLOCK_AFTER, type Level } from "@/lib/levels";
import { useProgress } from "@/lib/progress";

const howToUnlock = (level: Level, stars: Record<string, number>) => {
  const before = levelInfo((level - 1) as Level);
  const left = UNLOCK_AFTER - finishedIn(before.level, stars);
  return `Finish ${left} more ${left === 1 ? "mission" : "missions"} in Level ${before.level}: ${before.name} to unlock.`;
};

/** Every mission, grouped by level. */
export function LevelList() {
  const { stars } = useProgress();
  return LEVELS.map(({ level, name, icon, about }) => {
    const open = isUnlocked(level, stars);
    const list = missions.filter((m) => m.level === level);
    return (
      <section key={level} className="flex flex-col gap-3 rounded-3xl border border-violet-100 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span aria-hidden className="text-4xl">{open ? icon : "🔒"}</span>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-black">
              Level {level}: {name}
            </h2>
            <p className="text-sm text-slate-600">{open ? about : howToUnlock(level, stars)}</p>
          </div>
          <p className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-800">
            {finishedIn(level, stars)} of {list.length} done
          </p>
        </div>
        <ul className={`grid gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6 ${open ? "" : "opacity-50 grayscale"}`}>
          {list.map((m) => {
            const card = (
              <>
                <div className="relative aspect-video">
                  <Image src={`/art/missions/${m.id}.webp`} alt="" fill sizes="(min-width: 1536px) 16vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-3">
                  <p className="font-extrabold">{m.title}</p>
                  <p className="text-sm text-amber-500">
                    {"★".repeat(stars[m.id] ?? 0)}
                    {"☆".repeat(3 - (stars[m.id] ?? 0))}
                    <span className="ml-2 text-slate-500">{m.goals.length} goals</span>
                  </p>
                </div>
              </>
            );
            const style = "block h-full overflow-hidden rounded-2xl border border-violet-100 bg-white";
            return (
              <li key={m.id}>
                {open ? (
                  <Link href={`/mission/${m.id}`} className={`${style} transition hover:-translate-y-1 hover:shadow-xl`}>
                    {card}
                  </Link>
                ) : (
                  <div className={style}>{card}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    );
  });
}

/** Holds a mission back until its level is open. */
export function LevelGate({ level, children }: { level: Level; children: React.ReactNode }) {
  const { stars } = useProgress();
  if (isUnlocked(level, stars)) return children;
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-violet-100 bg-white p-8 text-center shadow-sm">
      <span aria-hidden className="text-6xl">🔒</span>
      <p className="text-lg font-black">
        Level {level}: {levelInfo(level).name} is locked
      </p>
      <p className="text-slate-600">{howToUnlock(level, stars)}</p>
      <Link href="/levels" className="rounded-full bg-violet-600 px-6 py-3 font-bold text-white">
        See all levels
      </Link>
    </div>
  );
}
