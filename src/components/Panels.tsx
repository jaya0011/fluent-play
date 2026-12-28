"use client";

import Link from "next/link";
import { badges, MISSION_COUNT } from "@/lib/catalog";
import { useProgress } from "@/lib/progress";
import { useSettings } from "@/lib/settings";

const panel = "rounded-3xl border border-violet-100 bg-white p-5 shadow-sm";

export function ProgressPanel() {
  const p = useProgress();
  const percent = Math.round((p.completed / MISSION_COUNT) * 100);
  const earned = badges.filter((b) => b.earned(p)).length;
  return (
    <section className={`${panel} flex flex-col items-center justify-between gap-4 bg-gradient-to-b from-violet-50 to-white`}>
      <div className="flex w-full items-center justify-between gap-2">
        <h2 className="text-xl font-extrabold">Your Progress</h2>
        <span className="whitespace-nowrap rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
          {p.completed} / {MISSION_COUNT}
          <span className="sr-only"> missions completed</span>
        </span>
      </div>

      <div className="relative size-40">
        <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden>
          <defs>
            <linearGradient id="progress-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="white" strokeWidth="12" className="stroke-violet-100" />
          {percent > 0 && (
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="url(#progress-ring)"
              strokeWidth="12"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray={`${percent} 100`}
              className="transition-[stroke-dasharray] duration-700"
            />
          )}
        </svg>
        <p className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-black">{percent}%</span>
          <span className="text-xs font-bold text-slate-500">Learning Goal</span>
        </p>
      </div>

      <p className="text-center text-sm font-bold text-violet-700">
        {percent === 0
          ? "Your journey starts here 🚀"
          : percent < 50
            ? "Great start, keep going! 💪"
            : percent < 100
              ? "Over halfway there! 🔥"
              : "Goal complete! 🎉"}
      </p>

      <dl className="grid w-full grid-cols-2 gap-3">
        {[
          { icon: "⭐", label: "XP", value: p.xp, tone: "bg-amber-50 ring-amber-100" },
          { icon: "🏆", label: "Badges", value: `${earned}/${badges.length}`, tone: "bg-violet-50 ring-violet-100" },
        ].map((s) => (
          <div key={s.label} className={`flex items-center gap-2 rounded-2xl p-3 ring-1 ${s.tone}`}>
            <span aria-hidden className="text-2xl">{s.icon}</span>
            <div className="flex flex-col-reverse leading-tight">
              <dt className="text-xs font-medium text-slate-500">{s.label}</dt>
              <dd className="text-lg font-black">{s.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function DailyPanel() {
  const { today } = useProgress();
  const { dailyGoal } = useSettings();
  const done = Math.min(today, dailyGoal);
  return (
    <section className={panel}>
      <h2 className="text-lg font-extrabold">📅 Your Daily Mission</h2>
      <p className="mt-3 text-lg font-bold">Complete {dailyGoal} {dailyGoal === 1 ? "mission" : "missions"} today</p>
      <p className="text-sm text-slate-500">{done === dailyGoal ? "All done. Great work! 🎉" : "Earn up to 3 stars in each."}</p>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-3 flex-1 rounded-full bg-violet-100">
          <div className="h-3 rounded-full bg-emerald-500" style={{ width: `${(done / dailyGoal) * 100}%` }} />
        </div>
        <span className="text-sm font-bold">
          {done} / {dailyGoal}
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
