import Link from "next/link";
import { Girl, Skyline } from "@/components/art/Art";
import { GameCards } from "@/components/GameCards";
import { BadgesPanel, DailyPanel, ProgressPanel, StreakPanel } from "@/components/Panels";
import { games } from "@/lib/catalog";

export default function Home() {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 xl:grid-cols-[1fr_17rem]">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-200 via-violet-200 to-purple-300 p-7 md:min-h-72">
          <Skyline className="absolute bottom-0 right-0 hidden h-full w-72 md:block" />
          <Girl className="absolute bottom-0 right-[22%] hidden h-[98%] lg:block" />
          <p className="absolute right-5 top-16 hidden rounded-2xl bg-violet-600 px-4 py-2 font-extrabold text-white md:block">Hello!</p>
          <p className="absolute right-4 top-36 hidden rotate-6 rounded-2xl bg-amber-400 px-4 py-2 text-center font-extrabold text-white md:block">
            Let&apos;s
            <br />
            Learn!
          </p>
          <div className="relative flex max-w-md flex-col items-start gap-4">
            <h1 className="text-3xl font-black leading-tight md:text-4xl">
              A day in English,
              <br />a step towards <span className="text-violet-700">confidence!</span>
            </h1>
            <p className="font-semibold text-indigo-900">Play fun games, learn practical English, and speak like a pro!</p>
            <Link
              href="/mission/home-01"
              className="rounded-full bg-gradient-to-r from-violet-700 to-purple-500 px-8 py-4 text-lg font-extrabold text-white shadow-xl shadow-violet-400/50 transition hover:scale-105"
            >
              ▶ Start Playing →
            </Link>
          </div>
        </section>
        <ProgressPanel />
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-2xl font-black">🎮 Your Games</h2>
          <Link href="/games" className="font-bold text-violet-700">
            View All →
          </Link>
        </div>
        <GameCards games={games} />
      </section>

      <div className="grid gap-5 lg:grid-cols-3">
        <DailyPanel />
        <StreakPanel />
        <BadgesPanel />
      </div>
    </div>
  );
}
