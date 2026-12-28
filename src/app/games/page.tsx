import { Suspense } from "react";
import { GameCards } from "@/components/GameCards";
import { GameSearch } from "@/components/GameSearch";
import { games } from "@/lib/catalog";

export default function GamesPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-black">🎮 Games</h1>
      <Suspense fallback={<GameCards games={games} />}>
        <GameSearch />
      </Suspense>
    </div>
  );
}
