"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect } from "react";
import logo from "@/assets/logo.png";
import { resumeMusic, setMusicLevel } from "@/lib/music";
import { useProgress } from "@/lib/progress";
import { useSettings, VOLUMES } from "@/lib/settings";

const tabs = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/games", label: "Games", icon: "🎮" },
  { href: "/levels", label: "Levels", icon: "🪜" },
  { href: "/phrases", label: "Learn", icon: "📘" },
  { href: "/progress", label: "Progress", icon: "📊" },
  { href: "/achievements", label: "Achievements", icon: "🏆" },
  { href: "/profile", label: "Profile", icon: "👤" },
];

function Tabs({ path }: { path: string }) {
  return tabs.map((t) => {
    const active =
      t.href === "/" ? path === "/" : path.startsWith(t.href) || (t.href === "/games" && path.startsWith("/mission"));
    return (
      <Link
        key={t.href}
        href={t.href}
        aria-current={active ? "page" : undefined}
        className={`flex flex-1 flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[11px] font-bold lg:flex-none lg:flex-row lg:gap-4 lg:px-5 lg:py-3 lg:text-base ${
          active
            ? "bg-gradient-to-r from-violet-600 to-purple-500 text-white shadow-lg shadow-violet-300"
            : "text-indigo-950 hover:bg-violet-100"
        }`}
      >
        <span aria-hidden className="text-lg lg:text-2xl">{t.icon}</span>
        {t.label}
      </Link>
    );
  });
}

function ActiveTabs() {
  return <Tabs path={usePathname()} />;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { streak, xp, name } = useProgress();
  const { avatar, music } = useSettings();
  const router = useRouter();

  useEffect(() => {
    setMusicLevel(VOLUMES.find((v) => v.value === music)?.level ?? 0);
  }, [music]);

  useEffect(() => {
    window.addEventListener("pointerdown", resumeMusic);
    window.addEventListener("keydown", resumeMusic);
    return () => {
      window.removeEventListener("pointerdown", resumeMusic);
      window.removeEventListener("keydown", resumeMusic);
    };
  }, []);
  const nav = (
    <Suspense fallback={<Tabs path="" />}>
      <ActiveTabs />
    </Suspense>
  );

  function search(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    router.push(q ? `/games?q=${encodeURIComponent(q)}` : "/games");
  }

  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-1 overflow-y-auto border-r border-violet-100 bg-white/70 p-5 lg:flex">
        <Link href="/" className="relative mb-3 flex shrink-0 justify-center rounded-2xl bg-gradient-to-br from-sky-100 via-violet-100 to-purple-200 py-1">
          <span aria-hidden className="absolute left-3 top-3 text-lg text-amber-400">✦</span>
          <span aria-hidden className="absolute bottom-3 left-7 text-xs text-violet-500">✦</span>
          <span aria-hidden className="absolute right-4 top-4 text-xs text-violet-500">✦</span>
          <span aria-hidden className="absolute bottom-2 right-3 text-lg text-amber-400">✦</span>
          <Image src={logo} alt="English World" sizes="104px" loading="eager" className="h-auto w-26" />
        </Link>
        {nav}
        <div className="flex min-h-28 flex-1 flex-col justify-end pt-4 text-center">
          <p className="-rotate-6 font-bold italic text-indigo-900 [@media(max-height:760px)]:hidden">
            Learn English...
            <br />
            Play &amp; Grow!
          </p>
          <div className="relative mt-2 max-h-48 min-h-0 flex-1">
            {/* multiply hides the picture's near-white background against the sidebar */}
            <Image src="/art/reading-bear.webp" alt="" fill sizes="216px" className="object-contain object-bottom mix-blend-multiply" />
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="relative z-[1] flex items-center gap-3 px-4 pt-4 lg:px-7">
          <Link href="/" className="shrink-0 lg:hidden">
            <Image src={logo} alt="English World" sizes="66px" loading="eager" className="h-11 w-auto" />
          </Link>
          <form onSubmit={search} role="search" className="min-w-0 max-w-md flex-1">
            <input
              name="q"
              type="search"
              placeholder="🔍  Search games, lessons..."
              aria-label="Search games"
              className="w-full rounded-full border border-violet-100 bg-white px-5 py-3 shadow-sm focus:border-violet-500 focus:outline-none"
            />
          </form>
          <p className="ml-auto hidden rounded-full border border-orange-200 bg-orange-50 px-4 py-2 font-bold text-indigo-950 sm:block">
            🔥 {streak} Day Streak
          </p>
          <p className="rounded-full bg-gradient-to-r from-violet-600 to-purple-500 px-4 py-2 font-bold text-white">⭐ {xp} XP</p>
          <Link
            href="/profile"
            aria-label="Your profile"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-violet-200 text-lg font-black text-violet-800 ring-2 ring-white"
          >
            {avatar || (name ? name[0].toUpperCase() : "🙂")}
          </Link>
        </header>
        <main className="w-full flex-1 p-4 pb-28 lg:px-7 lg:pb-7">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-[5] flex gap-1 border-t border-violet-100 bg-white p-1 lg:hidden">{nav}</nav>
    </div>
  );
}
