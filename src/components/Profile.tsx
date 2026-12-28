"use client";

import { saveName, useProgress } from "@/lib/progress";
import { AGES, AVATARS, DAILY_GOALS, saveSettings, SPEEDS, useSettings, VOLUMES } from "@/lib/settings";
import { speak } from "@/lib/speak";

const panel = "rounded-3xl border border-violet-100 bg-white p-5 shadow-sm";

type Option<T> = { value: T; label: string; icon: string };

function Choices<T extends string | number>({
  title,
  options,
  value,
  onPick,
}: {
  title: string;
  options: readonly Option<T>[];
  value: T | "";
  onPick: (value: T) => void;
}) {
  return (
    <section className={panel}>
      <h2 className="text-lg font-extrabold">{title}</h2>
      <div className="mt-3 flex gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onPick(o.value)}
            className={`flex flex-1 flex-col items-center gap-1 rounded-2xl border-2 px-1 py-3 text-sm font-bold ${
              value === o.value ? "border-violet-600 bg-violet-100" : "border-violet-100 hover:bg-violet-50"
            }`}
          >
            <span aria-hidden className="text-3xl">{o.icon}</span>
            {o.label}
          </button>
        ))}
      </div>
    </section>
  );
}

export function Profile() {
  const p = useProgress();
  const s = useSettings();
  const stats = [
    { icon: "⭐", value: p.level, label: "Level" },
    { icon: "⚡", value: p.xp, label: "XP" },
    { icon: "🌟", value: p.totalStars, label: "Stars" },
    { icon: "🔥", value: p.streak, label: "Day streak" },
  ];

  return (
    <div className="grid max-w-4xl gap-4 md:grid-cols-2">
      <section className={`${panel} flex flex-col gap-4 md:col-span-2`}>
        <div className="flex flex-wrap items-center gap-4">
          <span aria-hidden className="grid size-20 place-items-center rounded-full bg-violet-200 text-5xl">
            {s.avatar || "🙂"}
          </span>
          <label className="flex min-w-48 flex-1 flex-col gap-1 font-bold">
            Your name
            <input
              value={p.name}
              onChange={(e) => saveName(e.target.value)}
              maxLength={30}
              placeholder="Type your name"
              className="rounded-xl border border-violet-200 px-4 py-2 font-medium"
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Pick your avatar">
          {AVATARS.map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={s.avatar === a}
              aria-label={`Avatar ${a}`}
              onClick={() => saveSettings({ avatar: a })}
              className={`grid size-12 place-items-center rounded-full border-2 text-2xl ${
                s.avatar === a ? "border-violet-600 bg-violet-100" : "border-violet-100 hover:bg-violet-50"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
        <ul className="grid grid-cols-4 gap-2 border-t border-violet-100 pt-3 text-center">
          {stats.map((x) => (
            <li key={x.label} className="font-black">
              {x.icon} {x.value}
              <span className="block text-xs font-medium text-slate-500">{x.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <Choices title="🎂 Age group" options={AGES} value={s.age} onPick={(age) => saveSettings({ age })} />
      <Choices title="🎼 Soft music" options={VOLUMES} value={s.music} onPick={(music) => saveSettings({ music })} />
      <Choices
        title="🗣️ Voice speed"
        options={SPEEDS}
        value={s.speed}
        onPick={(speed) => {
          saveSettings({ speed });
          speak("Hello! Let's learn English.");
        }}
      />
      <Choices
        title="🎯 Daily goal"
        options={DAILY_GOALS}
        value={s.dailyGoal}
        onPick={(dailyGoal) => saveSettings({ dailyGoal })}
      />

      <p className="text-sm text-slate-500 md:col-span-2">Saved on this device only.</p>
    </div>
  );
}
