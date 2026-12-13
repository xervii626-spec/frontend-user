"use client";

import Image from "next/image";
import { useState } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LobbyHeader } from "@/components/lobby/LobbyHeader";
import { QuestCardSkeleton } from "@/components/ui/Skeleton";
import { useMeQuery } from "@/store/api/authApi";
import { useGetRateQuery } from "@/store/api/paymentsApi";
import {
  useClaimQuestMutation,
  useGetQuestsQuery,
  type PlayerQuestItem,
} from "@/store/api/questsApi";
import { useT } from "@/hooks/useT";

export default function QuestsPage() {
  return (
    <AuthGuard>
      <QuestsView />
    </AuthGuard>
  );
}

function QuestsView() {
  const t = useT();
  const { data: me } = useMeQuery();
  const { data: rateData } = useGetRateQuery();
  const { data, isFetching, isLoading: questsLoading } = useGetQuestsQuery();
  const [claim, { isLoading }] = useClaimQuestMutation();
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);

  const items = data?.items ?? [];

  async function onClaim(id: number) {
    setError(null);
    setFlash(null);
    try {
      const res = await claim(id).unwrap();
      setFlash(t("quests.claimed", { amount: res.rewardMmk }));
    } catch (err) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string | string[] } }).data?.message
          : null;
      setError(
        Array.isArray(msg)
          ? msg.join(", ")
          : typeof msg === "string"
            ? msg
            : t("quests.claimFail"),
      );
    }
  }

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
        active="quests"
        balanceUsd={me?.balance?.realBalance ?? "0"}
        mmkPerUsd={rateData?.mmkPerUsd ?? "4500"}
      />

      <main className="mx-auto w-full max-w-[900px] px-3 pb-6 pt-4 sm:px-4">
        <div className="mb-5 flex flex-col items-center text-center">
          <Image
            src="/brand/sd-logo-gold.png"
            alt="Shwe Dunn"
            width={64}
            height={64}
            className="h-16 w-16 object-contain"
          />
          <h1 className="mt-2 font-[family-name:var(--font-cinzel)] text-[1.7rem] font-semibold tracking-[0.14em] text-[#2b1d08]">
            {t("quests.title")}
          </h1>
          <span
            aria-hidden
            className="mt-2 h-[2px] w-16 rounded-full bg-[linear-gradient(90deg,transparent,#c49a2a,transparent)]"
          />
        </div>

        {items.length ? (
          <div className="flex w-full flex-col gap-3">
            {items.map((item) => (
              <QuestRow
                key={item.id}
                item={item}
                busy={isLoading}
                onClaim={onClaim}
              />
            ))}
          </div>
        ) : questsLoading || isFetching ? (
          <div className="flex w-full flex-col gap-3">
            <QuestCardSkeleton />
            <QuestCardSkeleton />
            <QuestCardSkeleton />
          </div>
        ) : (
          <p className="text-center text-sm text-[#9a8a68]">
            {t("quests.empty")}
          </p>
        )}

        {error ? (
          <p className="mt-3 text-center text-sm text-[#b42318]">{error}</p>
        ) : null}
        {flash ? (
          <p className="mt-3 text-center text-sm font-semibold text-[#1f9d55]">{flash}</p>
        ) : null}
      </main>
      </div>
    </div>
  );
}

function QuestRow({
  item,
  busy,
  onClaim,
}: {
  item: PlayerQuestItem;
  busy: boolean;
  onClaim: (id: number) => void;
}) {
  // API returns comma-formatted strings ("1,000") — strip commas before math
  const reward = Number(String(item.rewardMmk).replace(/,/g, "")).toLocaleString(
    "en-US",
    { maximumFractionDigits: 0 },
  );
  const progress = `${item.progressValue} / ${item.targetValue}${
    item.goalType === "login" ? " days" : ""
  }`;
  const progressNum = Number(String(item.progressValue).replace(/,/g, "")) || 0;
  const targetNum = Number(String(item.targetValue).replace(/,/g, "")) || 0;
  const pct =
    targetNum > 0
      ? Math.min(100, Math.round((progressNum / targetNum) * 100))
      : 0;

  return (
    <div className="w-full rounded-2xl border border-[#e7cf8f] bg-white/95 px-4 py-4 shadow-[0_8px_26px_rgba(138,100,16,0.10)] sm:px-5">
      <p className="text-[1.05rem] font-extrabold text-[#2b1d08]">{item.title}</p>
      <p className="mt-1 text-[0.82rem] text-[#6f6046]">
        {item.description || item.goalLabel}
        {item.status === "claimed" ? " · done today" : ""}
      </p>

      <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-4">
        <div>
          <p className="text-[0.65rem] font-bold tracking-[0.16em] text-[#a67c1a]">
            TARGET
          </p>
          <p className="mt-0.5 text-[0.9rem] font-bold tabular-nums text-[#2b1d08]">
            {progress}
          </p>
        </div>
        <div>
          <p className="text-[0.65rem] font-bold tracking-[0.16em] text-[#a67c1a]">
            REWARD
          </p>
          <p className="mt-0.5 text-[0.9rem] font-bold tabular-nums text-[#2b1d08]">
            {reward} MMK
          </p>
        </div>

        <div className="min-w-[160px] flex-1">
          <div className="flex items-center gap-2">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#f2e6c8]">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#c49a2a_0%,#f0d78c_100%)] shadow-[0_1px_4px_rgba(196,154,42,0.5)] transition-[width] duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-[0.75rem] font-bold tabular-nums text-[#8a6410]">
              {pct}%
            </span>
          </div>
        </div>

        <button
          type="button"
          disabled={!item.canClaim || busy || item.status === "claimed"}
          onClick={() => onClaim(item.id)}
          className="rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-7 py-2.5 text-[0.8rem] font-extrabold tracking-[0.12em] text-[#2b1d08] shadow-[0_4px_14px_rgba(196,154,42,0.35)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
        >
          CLAIM
        </button>
      </div>
    </div>
  );
}
