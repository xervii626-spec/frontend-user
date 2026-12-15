"use client";

import type { LobbyGame } from "@/store/api/gamesApi";
import { GameCard } from "./GameCard";

type Props = {
  games: LobbyGame[];
  loading?: boolean;
  refreshing?: boolean;
  onPlay?: (game: LobbyGame) => void;
};

export function GameGrid({ games, loading, refreshing, onPlay }: Props) {
  const gridClass =
    "grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";

  if (loading) {
    return (
      <div className={gridClass}>
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#141414]"
          >
            <div className="aspect-[4/3] animate-pulse bg-[#1f1a12]" />
          </div>
        ))}
      </div>
    );
  }

  if (games.length === 0) {
    return (
      <div className="rounded-2xl border border-[#d4af37]/28 bg-[#141414]/90 px-4 py-12 text-center text-[0.95rem] text-[#9a8a68] shadow-[0_8px_26px_rgba(0,0,0,0.35)]">
        No games found.
      </div>
    );
  }

  return (
    <div className="relative">
      {refreshing ? (
        <div className="pointer-events-none absolute right-0 top-0 z-10 rounded-full border border-[#d4af37]/45 bg-black/80 px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-[#e8c547]">
          Updating…
        </div>
      ) : null}
      <div className={gridClass}>
        {games.map((game, index) => (
          <GameCard key={game.id} game={game} index={index} onPlay={onPlay} />
        ))}
      </div>
    </div>
  );
}
