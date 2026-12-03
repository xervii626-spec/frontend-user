"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LobbyHeader } from "@/components/lobby/LobbyHeader";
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
    <div className="relative min-h-screen w-full text-[#2b1d08]">
      {/* Pearl silk + gold background (same as home) */}
      <div aria-hidden className="fixed inset-0 z-0 bg-[#fdf8ec]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/login-bg-white-gold.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10">
      <LobbyHeader
        active="deposit"
        balanceUsd={me?.balance?.realBalance ?? "0"}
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
      </div>
    </div>
  );
}

function DepositLoading() {
  return <BrandedChecking message="Loading…" />;
}
