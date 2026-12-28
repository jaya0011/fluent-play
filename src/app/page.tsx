import Link from "next/link";
import { missions } from "@/content/missions";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6">
      <header>
        <h1 className="text-3xl font-bold">English World</h1>
        <p className="opacity-70">Play real-life moments. Speak a little better each time.</p>
      </header>
      <ul className="flex flex-col gap-3">
        {missions.map((m, i) => (
          <li key={m.id}>
            <Link href={`/mission/${m.id}`} className="block rounded-2xl border border-stone-300 p-4 hover:border-amber-600">
              <p className="font-semibold">
                {i + 1}. {m.title}
              </p>
              <p className="text-sm opacity-70">{m.brief}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
