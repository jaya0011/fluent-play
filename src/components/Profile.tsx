"use client";

import { saveName, useProgress } from "@/lib/progress";

export function Profile() {
  const p = useProgress();
  return (
    <section className="flex max-w-md flex-col gap-4 rounded-3xl border border-violet-100 bg-white p-5 shadow-sm">
      <label className="flex flex-col gap-1 font-bold">
        Your name
        <input
          value={p.name}
          onChange={(e) => saveName(e.target.value)}
          maxLength={30}
          className="rounded-xl border border-violet-200 px-4 py-2 font-medium"
        />
      </label>
      <p>
        Level {p.level} · {p.xp} XP · {p.totalStars} stars
      </p>
      <p className="text-sm text-slate-500">Saved on this device only.</p>
    </section>
  );
}
