"use client";

import { useSearchParams } from "next/navigation";
import { games } from "@/lib/catalog";
import { GameCards } from "./GameCards";

export function GameSearch() {
  const q = useSearchParams().get("q")?.toLowerCase() ?? "";
  const found = games.filter((g) => `${g.title} ${g.tagline}`.toLowerCase().includes(q));
  return found.length ? <GameCards games={found} /> : <p>No games match “{q}”.</p>;
}
