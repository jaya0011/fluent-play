import Image from "next/image";
import Link from "next/link";
import { GameCards } from "@/components/GameCards";
import { BadgesPanel, DailyPanel, ProgressPanel, StreakPanel } from "@/components/Panels";
import { categoryCards } from "@/lib/catalog";

export default function Home() {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 xl:grid-cols-[1fr_17rem]">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-sky-200 to-violet-200 md:aspect-[5/2] md:self-start max-md:flex max-md:flex-col">
          <div className="relative order-last aspect-[4/3] [mask-image:linear-gradient(to_bottom,transparent,black_25%)] md:absolute md:inset-0 md:aspect-auto md:[mask-image:none]">
            <Image
              src="/art/london-banner.png"
              alt="A student in headphones holding an English book, with London landmarks behind"
              fill
              preload
              sizes="(min-width: 1280px) 70vw, 100vw"
              className="object-cover object-[85%_70%] md:object-[center_60%]"
            />
          </div>
          <div className="absolute inset-y-0 left-0 hidden w-3/5 bg-gradient-to-r from-white/80 via-white/55 to-transparent md:block" />
          <div className="relative flex flex-col items-start gap-3 p-7 md:h-full md:max-w-[62%] md:justify-center md:py-4 md:pl-[8%] md:pr-0">
            <h1 className="text-3xl font-black leading-tight 2xl:text-4xl">
              A day in English,
              <br />a step towards <span className="text-violet-700">confidence!</span>
            </h1>
            <p className="font-semibold text-indigo-900">Play fun games, learn practical English,
              <br className="hidden md:block" /> and speak like a pro!</p>
            <Link
              href="/mission/home-01"
              className="rounded-full bg-gradient-to-r from-violet-700 to-purple-500 px-8 py-3 text-lg font-extrabold text-white shadow-xl shadow-violet-400/50 transition hover:scale-105"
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
        <GameCards games={categoryCards} />
      </section>

      <div className="grid gap-5 lg:grid-cols-3">
        <DailyPanel />
        <StreakPanel />
        <BadgesPanel />
      </div>
    </div>
  );
}
