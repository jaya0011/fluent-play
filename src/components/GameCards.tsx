import Link from "next/link";
import type { Game } from "@/lib/catalog";
import { CardArt } from "./art/Art";

export function GameCards({ games }: { games: Game[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
      {games.map((g) => {
        const body = (
          <>
            <div className={`relative ${g.href ? "" : "grayscale-[60%]"}`}>
              <CardArt kind={g.art} />
              {!g.href && (
                <span className="absolute right-2 top-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-violet-700">
                  Coming soon
                </span>
              )}
            </div>
            <div className="flex items-end justify-between gap-2 p-3">
              <div>
                <p className="text-sm font-extrabold">
                  {g.icon} {g.title}
                </p>
                <p className="text-sm text-slate-500">{g.tagline}</p>
              </div>
              {g.href && (
                <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-violet-600 font-bold text-white">
                  →
                </span>
              )}
            </div>
          </>
        );
        const card = "block h-full overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm";
        return (
          <li key={g.title}>
            {g.href ? (
              <Link href={g.href} className={`${card} transition hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-200`}>
                {body}
              </Link>
            ) : (
              <div className={card}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
