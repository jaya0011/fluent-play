import Link from "next/link";
import { notFound } from "next/navigation";
import { GameCards } from "@/components/GameCards";
import { categories } from "@/lib/catalog";

export function generateStaticParams() {
  return categories.map((c) => ({ type: c.slug }));
}

export default async function GameTypePage({ params }: PageProps<"/games/[type]">) {
  const { type } = await params;
  const category = categories.find((c) => c.slug === type);
  if (!category) notFound();

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Link href="/games" className="text-sm text-stone-600 hover:underline">
          ← All games
        </Link>
        <h1 className="text-2xl font-black">
          {category.icon} {category.title}
        </h1>
        <p className="text-stone-600">{category.tagline}</p>
      </div>
      {category.games.length ? <GameCards games={category.games} /> : <p>Games are coming soon.</p>}
    </div>
  );
}
