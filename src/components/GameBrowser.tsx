"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { games, sections, tabs, type Section } from "@/lib/catalog";
import { GameCards } from "./GameCards";

export function GameBrowser() {
  const params = useSearchParams();
  return <GameList q={params.get("q") ?? ""} tab={params.get("tab") ?? ""} />;
}

/** The filter buttons, then the panels for the chosen filter or search. */
export function GameList({ q, tab }: { q: string; tab: string }) {
  const chosen = tabs.find((t) => t.id === tab) ?? sections.find((s) => s.id === tab);
  const words = q.toLowerCase();
  const found = games.filter((g) => `${g.title} ${g.tagline}`.toLowerCase().includes(words));

  return (
    <>
      <nav aria-label="Game categories" className="relative -mt-14 flex gap-2 overflow-x-auto pb-1">
        {[{ id: "", label: "All Games", icon: "🎮" }, ...tabs].map((t) => {
          const active = !q && t.id === (chosen?.id ?? "");
          return (
            <Link
              key={t.id}
              href={t.id ? `/games?tab=${t.id}` : "/games"}
              scroll={false}
              aria-current={active ? "page" : undefined}
              className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-5 py-3 font-extrabold ${
                active
                  ? "border-transparent bg-gradient-to-r from-violet-700 to-purple-500 text-white shadow-lg shadow-violet-300"
                  : "border-violet-100 bg-white text-indigo-950 hover:bg-violet-100"
              }`}
            >
              <span aria-hidden>{t.icon}</span>
              {t.label}
            </Link>
          );
        })}
      </nav>

      {q ? (
        found.length ? <GameCards games={found} /> : <p>No games match “{q}”.</p>
      ) : chosen ? (
        <Panel section={chosen} />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {sections.map((s) => (
            <Panel key={s.id} section={s} preview />
          ))}
        </div>
      )}
    </>
  );
}

/** One category. A preview shows two games and a link to the rest. */
function Panel({ section, preview }: { section: Section; preview?: boolean }) {
  return (
    <section className={`flex flex-col gap-3 rounded-3xl border border-violet-100 bg-gradient-to-br to-white p-4 ${section.tint}`}>
      <div className="flex items-center gap-3">
        <span aria-hidden className="text-4xl">{section.icon}</span>
        <div className="min-w-0">
          <h2 className="text-xl font-black">{section.title}</h2>
          <p className="text-sm text-slate-600">{section.tagline}</p>
        </div>
        {preview && (
          <Link href={`/games?tab=${section.id}`} scroll={false} className="ml-auto shrink-0 font-bold text-violet-700">
            View All →
          </Link>
        )}
      </div>
      <GameCards
        games={preview ? section.games.slice(0, 2) : section.games}
        columns={preview ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}
      />
    </section>
  );
}
