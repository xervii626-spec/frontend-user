"use client";

import type { LobbyGame } from "@/store/api/gamesApi";

const GRADIENTS = [
  "from-[#5b2c6f] to-[#1a5276]",
  "from-[#145a32] to-[#0b5345]",
  "from-[#922b21] to-[#1b2631]",
  "from-[#7d3c98] to-[#f5b041]",
  "from-[#1a5276] to-[#154360]",
  "from-[#6c3483] to-[#c0392b]",
  "from-[#0e6655] to-[#1c2833]",
  "from-[#7b241c] to-[#4a235a]",
];

type Props = {
  game: LobbyGame;
  index: number;
  onPlay?: (game: LobbyGame) => void;
};

export function GameCard({ game, index, onPlay }: Props) {
  const gradient = GRADIENTS[index % GRADIENTS.length];

  return (
    <button
      type="button"
      onClick={() => onPlay?.(game)}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#d4af37]/28 bg-[#141414] text-left shadow-[0_8px_22px_rgba(0,0,0,0.4)] transition hover:border-[#d4af37]/70 hover:shadow-[0_14px_34px_rgba(212,175,55,0.18)]"
    >
      {game.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={game.imageUrl}
          alt={game.title}
          className="absolute inset-0 z-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className={`absolute inset-0 z-0 bg-gradient-to-br ${gradient}`}
          aria-hidden
        />
      )}

      <div
        className="absolute inset-x-0 bottom-0 z-[1] h-1/2 bg-gradient-to-t from-black/80 via-black/45 to-transparent"
        aria-hidden
      />

      {game.isNew ? (
        <span className="absolute left-2 top-2 z-[2] rounded-full bg-[#1f9d55] px-2 py-0.5 text-[0.65rem] font-bold leading-none text-white shadow">
          NEW
        </span>
      ) : null}
      {game.isLive ? (
        <span className="absolute right-2 top-2 z-[2] rounded-full bg-[#e11d48] px-2 py-0.5 text-[0.65rem] font-bold leading-none text-white shadow">
          LIVE
        </span>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 z-[2] flex items-end justify-between gap-2 px-2.5 pb-2.5 pt-6 sm:px-3 sm:pb-3">
        <div className="min-w-0">
          <p className="truncate text-[0.9rem] font-extrabold leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] sm:text-[0.95rem]">
            {game.title}
          </p>
          <p className="mt-0.5 truncate text-[0.68rem] font-bold uppercase leading-tight tracking-[0.14em] text-[#f3d67c]">
            {game.subtitle}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-3 py-1.5 text-[0.72rem] font-extrabold tracking-wide text-[#2b1d08] shadow-[0_4px_12px_rgba(196,154,42,0.45)] transition group-hover:brightness-105">
          <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="currentColor" aria-hidden>
            <path d="M8 5.5v13l11-6.5-11-6.5Z" />
          </svg>
          Play
        </span>
      </div>
    </button>
  );
}
