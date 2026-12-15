"use client";

import { useMemo, useState } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LobbyHeader } from "@/components/lobby/LobbyHeader";
import { LobbyShell } from "@/components/lobby/LobbyShell";
import { RowsSkeleton } from "@/components/ui/Skeleton";
import { formatPaymentDateTime } from "@/lib/payment-format";
import { useMeQuery } from "@/store/api/authApi";
import { useGetRateQuery } from "@/store/api/paymentsApi";
import {
  useGetMyBigWinsQuery,
  type PlayerBigWinItem,
} from "@/store/api/bigWinsApi";
import { useT } from "@/hooks/useT";

export default function BigWinsPage() {
  return (
    <AuthGuard>
      <BigWinsView />
    </AuthGuard>
  );
}

function BigWinsView() {
  const t = useT();
  const { data: me } = useMeQuery();
  const { data: rateData } = useGetRateQuery();
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState<PlayerBigWinItem | null>(null);

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetMyBigWinsQuery({ page, limit: 20 });

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const limit = data?.limit ?? 20;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  const balanceUsd = me?.balance?.realBalance ?? "0";
  const bonusUsd = me?.balance?.bonusMoney ?? "0";
  const mmkPerUsd = rateData?.mmkPerUsd ?? "4500";

  const errMsg = useMemo(() => {
    if (!isError) return null;
    if (error && typeof error === "object" && "data" in error) {
      const msg = (error as { data?: { message?: unknown } }).data?.message;
      if (typeof msg === "string") return msg;
      if (Array.isArray(msg)) return msg.join(", ");
    }
    return t("bigWins.loadFail");
  }, [error, isError, t]);

  return (
    <LobbyShell>
        <LobbyHeader
          tone="dark"
          active="big-wins"
          balanceUsd={balanceUsd}
          bonusUsd={bonusUsd}
          mmkPerUsd={mmkPerUsd}
        />

        <main className="mx-auto w-full max-w-[960px] px-4 py-6 sm:px-6">
          <div className="mb-5">
            <h1 className="font-[family-name:var(--font-cinzel)] text-[1.55rem] font-semibold tracking-[0.12em] text-[#e8c547] sm:text-[1.75rem]">
              {t("bigWins.title")}
            </h1>
            <p className="mt-1 text-sm text-[#9a8a68]">
              {t("bigWins.sub")}
              {typeof data?.total === "number"
                ? ` ${t("bigWins.total", { total: data.total })}`
                : ""}
              {isFetching ? ` ${t("bigWins.refreshing")}` : ""}
            </p>
          </div>

          {isLoading && items.length === 0 ? (
            <RowsSkeleton rows={6} />
          ) : errMsg && items.length === 0 ? (
            <div className="rounded-2xl border border-[#e57373]/40 bg-[#fdf0ef] px-4 py-8 text-center">
              <p className="text-sm text-[#b42318]">{errMsg}</p>
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-3 rounded-full border border-[#d4af37]/45 px-4 py-1.5 text-xs font-semibold text-[#8a6410]"
              >
                {t("bigWins.retry")}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-[#d4af37]/28 bg-[#141414]/80 px-4 py-10 text-center text-sm text-[#9a8a68]">
              {t("bigWins.empty")}
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#d4af37]/28 bg-[#141414]/90 shadow-[0_8px_28px_rgba(0,0,0,0.35)]">
              <div className="overflow-x-auto">
                <table className="min-w-[720px] w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#d4af37]/20 bg-[#1a160c] text-[0.72rem] font-semibold tracking-[0.1em] text-[#8a6410]">
                      <th className="px-4 py-3">{t("bigWins.col.date")}</th>
                      <th className="px-4 py-3">{t("bigWins.col.game")}</th>
                      <th className="px-4 py-3">{t("bigWins.col.winMmk")}</th>
                      <th className="px-4 py-3">{t("bigWins.col.winUsd")}</th>
                      <th className="px-4 py-3 text-center">
                        {t("bigWins.col.detail")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b border-[#d4af37]/15 last:border-0"
                      >
                        <td className="px-4 py-3 text-sm tabular-nums text-[#9a8a68]">
                          {formatPaymentDateTime(row.createdAt)}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#f5efe0]">
                          {row.gameName ||
                            row.gameLabel ||
                            (row.gameId != null
                              ? `Game #${row.gameId}`
                              : "—")}
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold tabular-nums text-[#8a6410]">
                          {fmt(row.amountMmk, 0)}
                        </td>
                        <td className="px-4 py-3 text-sm tabular-nums text-[#9a8a68]">
                          {fmt(row.amountUsd, 4)}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            type="button"
                            onClick={() => setDetail(row)}
                            className="rounded-full border border-[#d4af37]/45 px-3 py-1 text-[0.72rem] font-bold text-[#8a6410] hover:bg-[#d4af37]/15"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 ? (
                <div className="flex items-center justify-between gap-3 border-t border-[#d4af37]/20 px-4 py-3">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-full border border-[#d4af37]/28 px-3 py-1.5 text-xs font-semibold text-[#9a8a68] disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <p className="text-xs tabular-nums text-[#8a8070]">
                    Page {page} / {totalPages}
                  </p>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="rounded-full border border-[#d4af37]/28 px-3 py-1.5 text-xs font-semibold text-[#9a8a68] disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </main>

      {detail ? (
        <PlayerBigWinDetailModal
          win={detail}
          onClose={() => setDetail(null)}
        />
      ) : null}
    </LobbyShell>
  );
}

function PlayerBigWinDetailModal({
  win,
  onClose,
}: {
  win: PlayerBigWinItem;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-2xl border border-[#d4af37]/28 bg-[#141414] p-5 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-[family-name:var(--font-cinzel)] text-lg tracking-[0.1em] text-[#8a6410]">
              BIG WIN DETAIL
            </h2>
            <p className="mt-1 text-sm text-[#9a8a68]">
              #{win.id} · {formatPaymentDateTime(win.createdAt)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8a8070] hover:text-[#8a6410]"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 space-y-2.5 rounded-xl border border-[#d4af37]/20 bg-[#141414] px-3.5 py-3 text-sm">
          <DetailRow
            label="Date / time"
            value={formatPaymentDateTime(win.createdAt)}
          />
          <DetailRow
            label="Game"
            value={
              win.gameName ||
              win.gameLabel ||
              (win.gameId != null ? `Game #${win.gameId}` : "—")
            }
            gold
          />
          <DetailRow
            label="Game ID"
            value={win.gameId != null ? String(win.gameId) : "—"}
          />
          <DetailRow
            label="Win (MMK)"
            value={`${fmt(win.amountMmk, 0)} MMK`}
            gold
          />
          <DetailRow
            label="Win (USD)"
            value={`${fmt(win.amountUsd, 4)} USD`}
          />
          <DetailRow label="Rate used" value={fmt(win.rateUsed, 4)} />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full rounded-full border border-[#d4af37]/45 bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] py-2.5 text-sm font-extrabold tracking-[0.08em] text-[#2b1d08]"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
  gold,
}: {
  label: string;
  value: string;
  gold?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-[#8a8070]">{label}</span>
      <span
        className={`text-right tabular-nums ${
          gold ? "font-semibold text-[#8a6410]" : "text-[#f5efe0]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function fmt(value: string, digits = 2) {
  const n = Number(value);
  if (!Number.isFinite(n)) return value;
  return n.toLocaleString("en-US", { maximumFractionDigits: digits });
}
