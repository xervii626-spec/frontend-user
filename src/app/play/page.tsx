"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { useLaunchGameMutation } from "@/store/api/launchApi";

export default function PlayPage() {
  return (
    <AuthGuard>
      <Suspense fallback={<PlayShell message="Loading game…" />}>
        <PlayView />
      </Suspense>
    </AuthGuard>
  );
}

function PlayView() {
  const router = useRouter();
  const search = useSearchParams();
  const [launchGame, { isLoading }] = useLaunchGameMutation();

  const gameId = search.get("gameId") ?? "";
  const title = search.get("title") ?? "Casino Game";
  // Real-money play only — fun/demo mode removed (ignore any stale mode param).
  const mode = "real" as const;

  const [launchUrl, setLaunchUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const origin = useMemo(() => {
    if (typeof window === "undefined") return "http://localhost:3003";
    return window.location.origin;
  }, []);

  useEffect(() => {
    const idNum = Number(gameId);
    if (!gameId || Number.isNaN(idNum) || idNum < 1) {
      setError("Invalid game id.");
      return;
    }

    let cancelled = false;
    setError(null);
    setLaunchUrl(null);

    (async () => {
      try {
        const res = await launchGame({
          gameId: idNum,
          openType: mode,
          language: "en",
          deviceTypeId: 1,
          exitUrl: `${origin}/games`,
          depositUrl: `${origin}/deposit`,
        }).unwrap();
        if (!cancelled) setLaunchUrl(res.launchUrl);
      } catch (err) {
        if (!cancelled) setError(extractError(err));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [gameId, mode, launchGame, origin]);

  return (
    <div className="fixed inset-0 flex bg-black text-[#f5efe0]">
      {/* Close — always on top of the game frame, back to Games */}
      <button
        type="button"
        onClick={() => router.push("/games")}
        aria-label="Close game"
        title="Close game"
        className="absolute right-3 top-3 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-[#d9b64f] bg-white/90 text-[#2b1d08] shadow-[0_6px_20px_rgba(0,0,0,0.35)] backdrop-blur-sm transition hover:bg-white hover:shadow-[0_6px_20px_rgba(196,154,42,0.45)] sm:right-4 sm:top-4"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>

      {error ? (
        <div className="m-auto max-w-lg px-4 py-16 text-center">
          <p className="text-[1.1rem] font-semibold text-[#ff8f8f]">{error}</p>
          <p className="mt-2 text-sm text-[#9a9280]">
            If the game UI opens but bets fail, Provider wallet callback may
            still need registration.
          </p>
          <button
            type="button"
            onClick={() => router.push("/games")}
            className="mt-5 rounded-lg bg-[#d4af37] px-4 py-2.5 text-sm font-bold text-[#1a1205]"
          >
            Back to Games
          </button>
        </div>
      ) : isLoading || !launchUrl ? (
        <PlayShell message="Launching game…" />
      ) : (
        <iframe
          title={title}
          src={launchUrl}
          className="h-full w-full border-0 bg-black"
          allow="autoplay; fullscreen; payment"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}

function PlayShell({ message }: { message: string }) {
  return (
    <div className="flex min-h-full w-full items-center justify-center text-[#d4af37]">
      {message}
    </div>
  );
}

function extractError(err: unknown): string {
  if (err && typeof err === "object" && "data" in err) {
    const data = (err as { data?: { message?: unknown } }).data;
    const message = data?.message;
    if (Array.isArray(message)) return message.join(", ");
    if (typeof message === "string" && message.trim()) return message;
  }
  return "Could not launch game.";
}
