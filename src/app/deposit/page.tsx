"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LobbyHeader } from "@/components/lobby/LobbyHeader";
import { LobbyShell } from "@/components/lobby/LobbyShell";
import {
  DepositWorkspace,
  type DepositMainTab,
} from "@/components/deposit/DepositWorkspace";
import { BrandedChecking } from "@/components/ui/Skeleton";
import { useMeQuery } from "@/store/api/authApi";
import { useGetRateQuery } from "@/store/api/paymentsApi";

export default function DepositPage() {
  return (
    <AuthGuard>
      <Suspense fallback={<DepositLoading />}>
        <DepositView />
      </Suspense>
    </AuthGuard>
  );
}

function DepositView() {
  const search = useSearchParams();
  const { data: me } = useMeQuery();
  const { data: rateData } = useGetRateQuery();

  const tabParam = search.get("tab");
  const initialTab: DepositMainTab =
    tabParam === "withdraw" || tabParam === "history" ? tabParam : "deposit";

  return (
    <LobbyShell>
      <LobbyHeader
        tone="dark"
        active="deposit"
        balanceUsd={me?.balance?.realBalance ?? "0"}
        bonusUsd={me?.balance?.bonusMoney ?? "0"}
        mmkPerUsd={rateData?.mmkPerUsd ?? "4500"}
      />

      <main className="w-full px-3 pb-6 pt-4 sm:px-4 lg:px-5">
        <DepositWorkspace
          balanceUsd={me?.balance?.realBalance ?? "0"}
          bonusUsd={me?.balance?.bonusMoney ?? "0"}
          mmkPerUsd={rateData?.mmkPerUsd ?? "4500"}
          initialTab={initialTab}
        />
      </main>
    </LobbyShell>
  );
}

function DepositLoading() {
  return <BrandedChecking message="Loading…" />;
}
