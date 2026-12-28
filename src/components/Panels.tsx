"use client";

import Link from "next/link";
import { badges, MISSION_COUNT } from "@/lib/catalog";
import { useProgress } from "@/lib/progress";

const panel = "rounded-3xl border border-violet-100 bg-white p-5 shadow-sm";

export function ProgressPanel() {
  const p = useProgress();
  const percent = Math.round((p.completed / MISSION_COUNT) * 100);
  const earned = badges.filter((b) => b.earned(p)).length;
  return (
    <section className={`${panel} flex flex-col items-center justify-between gap-3`}>
      <h2 className="self-start text-xl font-extrabold">Your Progress</h2>
      <div
        className="grid size-36 place-items-center rounded-full"
        style={{ background: `conic-gradient(#34d399 ${percent * 0.5}%, #38bdf8 ${percent}%, #ede9fe 0)` }}
      >
        <div className="grid size-28 place-items-center rounded-full bg-white text-center">
          <p>
            <span className="block text-3xl font-black">{percent}%</span>
            <span className="text-xs font-bold text-slate-500">Learning Goal</span>
          </p>
        </div>
      </div>
      <div className="flex w-full justify-around border-t border-violet-100 pt-3 text-center">
        <p className="font-black">
          ⭐ {p.xp}
          <span className="block text-xs font-medium text-slate-500">XP</span>
        </p>
        <p className="font-black">
          🏆 {earned}
          <span className="block text-xs font-medium text-slate-500">Badges</span>
        </p>
      </div>
    </section>
  );
}

export function DailyPanel() {
  const { today } = useProgress();
  const done = Math.min(today, MISSION_COUNT);
  return (
    <section className={panel}>
      <h2 className="text-lg font-extrabold">📅 Your Daily Mission</h2>
      <p className="mt-3 text-lg font-bold">Complete {MISSION_COUNT} missions today</p>
      <p className="text-sm text-slate-500">{done === MISSION_COUNT ? "All done. Great work! 🎉" : "Earn up to 3 stars in each."}</p>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-3 flex-1 rounded-full bg-violet-100">
          <div className="h-3 rounded-full bg-emerald-500" style={{ width: `${(done / MISSION_COUNT) * 100}%` }} />
        </div>
        <span className="text-sm font-bold">
          {done} / {MISSION_COUNT}
        </span>
        <Link href="/mission/home-01" className="rounded-full bg-violet-600 px-4 py-2 text-sm font-bold text-white">
          {done ? "Continue" : "Start"} →
        </Link>
      </div>
    </section>
  );
}

export function StreakPanel() {
  const { streak } = useProgress();
  return (
    <section className="flex items-center justify-between rounded-3xl border border-orange-100 bg-orange-50 p-5 shadow-sm">
      <div>
        <h2 className="text-lg font-extrabold">🔥 Your Streak</h2>
        <p className="mt-2 text-4xl font-black">
          {streak} {streak === 1 ? "Day" : "Days"}
        </p>
        <p className="mt-1 text-sm">{streak ? "Keep going! 🔥" : "Finish a mission to start one."}</p>
      </div>
      <span aria-hidden className="text-7xl">🗓️</span>
    </section>
  );
}

export function BadgesPanel({ full }: { full?: boolean }) {
  const p = useProgress();
  return (
    <section className={panel}>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold">🏆 Achievements</h2>
        {!full && (
          <Link href="/achievements" className="text-sm font-bold text-violet-700">
            View All →
          </Link>
        )}
      </div>
      <ul className="mt-4 grid grid-cols-4 gap-2 text-center">
        {badges.map((b) => {
          const got = b.earned(p);
          return (
            <li key={b.title} title={b.how} className={got ? "" : "opacity-40 grayscale"}>
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-200 to-amber-200 text-3xl ring-4 ring-violet-100">
                {b.icon}
              </span>
              <p className="mt-2 text-xs font-bold">{b.title}</p>
              {full && <p className="text-xs text-slate-500">{b.how}</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
