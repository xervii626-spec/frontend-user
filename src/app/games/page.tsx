"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LobbyHeader } from "@/components/lobby/LobbyHeader";
import { LobbyShell } from "@/components/lobby/LobbyShell";
import {
  CategorySearchBar,
  type LobbyCategory,
} from "@/components/lobby/CategorySearchBar";
import { GameGrid } from "@/components/lobby/GameGrid";
import { AdsBanner } from "@/components/lobby/AdsBanner";
import { DailyLoginClaimModal } from "@/components/lobby/DailyLoginClaimModal";
import { FaqChatWidget } from "@/components/chat/FaqChatWidget";
import { useInfiniteSentinel } from "@/hooks/useInfiniteSentinel";
import { useMeQuery } from "@/store/api/authApi";
import { useGetGamesQuery, type LobbyGame } from "@/store/api/gamesApi";
import { useGetRateQuery } from "@/store/api/paymentsApi";

const PAGE_SIZE = 30;

export default function GamesPage() {
  return (
    <AuthGuard>
      <LobbyPage />
    </AuthGuard>
  );
}

function LobbyPage() {
  const router = useRouter();
  const [category, setCategory] = useState<LobbyCategory>("slots");
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState(0);

  const { data: me } = useMeQuery();
  const { data: rateData } = useGetRateQuery();
  const { data: gamesData, isLoading, isFetching } = useGetGamesQuery({
    limit: PAGE_SIZE,
    offset,
    search: search.trim() || undefined,
    category: category === "slots" ? undefined : category,
  });

  useEffect(() => {
    setOffset(0);
  }, [category, search]);

  const filtered = useMemo(() => {
    const list = gamesData?.games ?? [];
    const q = search.trim().toLowerCase();
    return list.filter((g) => {
      const matchSearch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.subtitle.toLowerCase().includes(q);

      if (gamesData?.fromFallback) {
        return g.category === category && matchSearch;
      }

      if (category === "slots") return matchSearch;
      return g.category === category && matchSearch;
    });
  }, [gamesData, category, search]);

  const hasMore = Boolean(gamesData?.hasMore) && !gamesData?.fromFallback;
  const loadMore = useCallback(() => {
    if (isFetching || !hasMore) return;
    setOffset((prev) => prev + PAGE_SIZE);
  }, [hasMore, isFetching]);

  const sentinelRef = useInfiniteSentinel(
    loadMore,
    hasMore && !isLoading && !isFetching,
  );

  function onPlay(game: LobbyGame) {
    if (gamesData?.fromFallback) return;
    const mode = "real";
    const params = new URLSearchParams({
      gameId: game.id,
      title: game.title,
      mode,
    });
    router.push(`/play?${params.toString()}`);
  }

  return (
    <LobbyShell>
      <LobbyHeader
        active="games"
        tone="dark"
        balanceUsd={me?.balance?.realBalance ?? "0"}
        bonusUsd={me?.balance?.bonusMoney ?? "0"}
        mmkPerUsd={rateData?.mmkPerUsd ?? "4500"}
      />

      <main className="w-full px-3 pb-5 pt-4 sm:px-4 lg:px-5">
        <AdsBanner />

        <CategorySearchBar
          category={category}
          search={search}
          onCategoryChange={setCategory}
          onSearchChange={setSearch}
        />

        {gamesData?.fromFallback ? (
          <div className="mt-4 rounded-lg border border-[#d4af37]/40 bg-[#1a160c]/90 px-4 py-3 text-[0.85rem] text-[#e8c547] shadow-sm">
            Provider CMS returned 0 games for this partner. Showing preview
            lobby cards until games are enabled. Play launch is disabled.
          </div>
        ) : null}

        <div className="mt-3">
          <GameGrid
            games={filtered}
            loading={isLoading && filtered.length === 0}
            refreshing={isFetching && offset === 0 && filtered.length > 0}
            onPlay={gamesData?.fromFallback ? undefined : onPlay}
          />
        </div>

        <div
          ref={sentinelRef}
          className="py-4 text-center text-[0.75rem] text-[#7a6f58]"
        >
          {isFetching && offset > 0
            ? "Loading more games…"
            : hasMore
              ? "Scroll for more"
              : filtered.length > 0
                ? "End of list"
                : null}
        </div>
      </main>
      <FaqChatWidget />
      <DailyLoginClaimModal />
    </LobbyShell>
  );
}
