import Image from "next/image";
import { Caveat } from "next/font/google";
import { PhraseList } from "@/components/PhraseList";
import { missions } from "@/content/missions";

const hand = Caveat({ subsets: ["latin"] });

export default function PhrasesPage() {
  return (
    <div className="flex flex-col gap-4 lg:min-h-[calc(100dvh-7rem)]">
      {/* Runs up behind the header, like the Games hero. */}
      <section className="relative -mx-4 -mt-[5.25rem] flex min-h-72 items-end bg-gradient-to-b from-violet-200 via-violet-100 to-background px-4 pt-20 lg:-mx-7 lg:min-h-80 lg:px-7">
        <div className="relative z-[1] self-center md:max-w-[45%]">
          <h1 className="text-4xl font-black 2xl:text-5xl">
            <span className="relative inline-block">
              Phrase Backpack
              <svg aria-hidden viewBox="0 0 120 12" preserveAspectRatio="none" className="absolute -bottom-2 right-0 h-3 w-1/2">
                <path d="M3 9Q60 0 117 5" fill="none" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-4 max-w-sm text-lg font-bold text-indigo-900">Save useful phrases and use them in real conversations!</p>
        </div>
        <p className={`${hand.className} absolute left-[32%] top-1/2 hidden -rotate-6 text-center text-3xl font-bold leading-none 2xl:block`}>
          Keep your
          <br />
          phrases handy!
          <span aria-hidden className="mt-1 block text-violet-600">♥</span>
        </p>
        <div className="absolute bottom-0 right-4 hidden aspect-[760/303] w-[55%] max-w-3xl md:block">
          <Image src="/art/backpack-hero.webp" alt="" fill preload sizes="(min-width: 768px) 55vw, 1px" className="object-contain object-bottom" />
        </div>
      </section>

      <PhraseList groups={missions.map(({ id, title, brief, phrases }) => ({ id, title, brief, phrases }))} />
    </div>
  );
}
