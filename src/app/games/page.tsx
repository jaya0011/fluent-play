import Image from "next/image";
import { Caveat } from "next/font/google";
import { Suspense } from "react";
import { GameBrowser, GameList } from "@/components/GameBrowser";

const hand = Caveat({ subsets: ["latin"] });

export default function GamesPage() {
  return (
    <div className="flex flex-col gap-4">
      {/* Runs up behind the header and fades into the page under the filter buttons. */}
      <section className="relative -mx-4 -mt-[5.25rem] h-96 overflow-hidden bg-violet-200 bg-[url(/art/games-hero-sky.webp)] bg-[length:auto_100%] bg-bottom bg-repeat-x lg:-mx-7">
        <div className="absolute bottom-0 right-0 hidden aspect-[792/800] h-[88%] [mask-image:linear-gradient(to_right,transparent,black_28%,black_76%,transparent)] md:block xl:right-auto xl:left-[52%] xl:-translate-x-1/2">
          <Image
            src="/art/games-hero-girl.webp"
            alt=""
            fill
            preload
            sizes="340px"
            className="[mask-image:linear-gradient(to_bottom,transparent,black_14%)]"
          />
        </div>
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-white/70 to-transparent md:w-1/2" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />

        <div className="relative flex h-full flex-col items-start justify-center gap-3 px-4 pt-12 md:max-w-[55%] lg:px-7 xl:max-w-[38%]">
          <h1 className="text-3xl font-black leading-tight 2xl:text-4xl">
            Explore Fun Games
            <br />
            &amp; Boost Your{" "}
            <span className="relative inline-block">
              English!
              <svg aria-hidden viewBox="0 0 120 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
                <path d="M3 9Q60 0 117 5" fill="none" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-1 font-semibold text-indigo-900">Learn through play and level up your skills.</p>
        </div>

        <p className={`${hand.className} absolute right-[7%] top-1/3 hidden -rotate-6 text-center text-3xl font-bold leading-none text-indigo-950 [text-shadow:0_0_12px_white] xl:block`}>
          You&apos;re
          <br />
          doing great!
          <span aria-hidden className="mt-1 block text-violet-600">♥</span>
        </p>
      </section>
      <Suspense fallback={<GameList q="" tab="" />}>
        <GameBrowser />
      </Suspense>
    </div>
  );
}
