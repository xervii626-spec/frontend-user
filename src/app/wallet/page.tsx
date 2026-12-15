"use client";

import { useMemo, useState } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LobbyHeader } from "@/components/lobby/LobbyHeader";
import { LobbyShell } from "@/components/lobby/LobbyShell";
import { WalletOverview } from "@/components/wallet/WalletOverview";
import { useAccumulatedPages } from "@/hooks/useAccumulatedPages";
import { useMeQuery } from "@/store/api/authApi";
import { useGetMyPaymentsQuery, useGetRateQuery } from "@/store/api/paymentsApi";

export default function WalletPage() {
  return (
    <AuthGuard>
      <WalletView />
    </AuthGuard>
  );
}

function WalletView() {
  const { data: me } = useMeQuery();
  const { data: rateData } = useGetRateQuery();
  const [page, setPage] = useState(1);
  const limit = 20;
  const { data: paymentsData, isLoading, isFetching } = useGetMyPaymentsQuery({
    page,
    limit,
  });
  const { data: pendingProbe } = useGetMyPaymentsQuery({ page: 1, limit: 100 });

  const { rows, total, hasMore, loadMore } = useAccumulatedPages({
    pageItems: paymentsData?.items,
    total: paymentsData?.total,
    page,
    setPage,
    filterKey: String(limit),
    isFetching,
  });

  const pendingCounts = useMemo(() => {
    const items = pendingProbe?.items ?? [];
    return {
      deposits: items.filter(
        (p) => p.type === "deposit" && p.status === "pending",
      ).length,
      withdrawals: items.filter(
        (p) => p.type === "withdraw" && p.status === "pending",
      ).length,
    };
  }, [pendingProbe?.items]);

  return (
    <LobbyShell>
      <LobbyHeader
        tone="dark"
        active="wallet"
        balanceUsd={me?.balance?.realBalance ?? "0"}
        bonusUsd={me?.balance?.bonusMoney ?? "0"}
        mmkPerUsd={rateData?.mmkPerUsd ?? "4500"}
      />

      <main className="mx-auto w-full max-w-[900px] px-3 pb-6 pt-5 sm:px-4">
        <WalletOverview
          balanceUsd={me?.balance?.realBalance ?? "0"}
          mmkPerUsd={rateData?.mmkPerUsd ?? "4500"}
          payments={rows}
          loading={isLoading && rows.length === 0}
          refreshing={isFetching && page === 1 && rows.length > 0}
          loadingMore={isFetching && page > 1}
          total={total}
          hasMore={hasMore}
          onLoadMore={loadMore}
          pendingDeposits={pendingCounts.deposits}
          pendingWithdrawals={pendingCounts.withdrawals}
        />
      </main>
    </LobbyShell>
  );
}
