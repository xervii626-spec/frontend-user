"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export type PlayerBigWinToast = {
  id: number;
  amountMmk: string;
  thresholdMmk: string;
  gameId: number | null;
  gameName: string | null;
};

type Props = {
  toast: PlayerBigWinToast | null;
  onDismiss: () => void;
};

/**
 * In-game / app overlay when the logged-in player hits a big win.
 * Sits above the play iframe (fixed, high z-index) — never injects into the game.
 */
export function BigWinToast({ toast, onDismiss }: Props) {
  const router = useRouter();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!toast) {
      setShow(false);
      return;
    }
    const raf = requestAnimationFrame(() => setShow(true));
    const hide = window.setTimeout(() => {
      setShow(false);
      window.setTimeout(onDismiss, 400);
    }, 5500);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(hide);
    };
  }, [toast, onDismiss]);

  if (!toast) return null;

  const gameLabel =
    toast.gameName ||
    (toast.gameId != null ? `Game #${toast.gameId}` : null);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[100] flex justify-center px-3 sm:top-4">
      <div
        role="status"
        className={`pointer-events-auto w-full max-w-[400px] overflow-hidden rounded-2xl border border-[#d9b64f] bg-[#0f120c] text-left shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-300 ease-out ${
          show ? "translate-y-0 opacity-100" : "-translate-y-[120%] opacity-0"
        }`}
      >
        <div
          className="h-1 bg-[linear-gradient(90deg,#c49a2a_0%,#f6e19a_50%,#c49a2a_100%)]"
          aria-hidden
        />
        <div className="flex items-start gap-3 px-4 py-3.5">
          <div className="min-w-0 flex-1">
            <p className="text-[0.62rem] font-extrabold tracking-[0.2em] text-[#d4af37]">
              BIG WIN
            </p>
            <p className="mt-1 text-xl font-extrabold tabular-nums text-[#f5efe0]">
              {fmt(toast.amountMmk)}{" "}
              <span className="text-sm font-bold text-[#d4af37]">MMK</span>
            </p>
            {gameLabel ? (
              <p className="mt-0.5 truncate text-[0.8rem] text-[#9a9280]">
                {gameLabel}
              </p>
            ) : null}
            <button
              type="button"
              onClick={() => {
                onDismiss();
                router.push("/big-wins");
              }}
              className="mt-2 text-[0.72rem] font-bold tracking-wide text-[#d4af37] underline-offset-2 hover:underline"
            >
              View my big wins
            </button>
          </div>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={onDismiss}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#3a3428] text-[0.8rem] font-bold text-[#9a9280] transition hover:border-[#d4af37] hover:text-[#d4af37]"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

function fmt(n: string) {
  const v = Number(n);
  if (!Number.isFinite(v)) return n;
  return v.toLocaleString("en-US", { maximumFractionDigits: 0 });
}
