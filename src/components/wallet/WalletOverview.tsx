"use client";

import { useCallback, type ReactNode } from "react";
import type { PaymentRequestItem } from "@/store/api/paymentsApi";
import { formatMmk } from "@/lib/money-format";
import { amountMmkColorClass } from "@/lib/amount-color";
import { useInfiniteSentinel } from "@/hooks/useInfiniteSentinel";
import { RowsSkeleton } from "@/components/ui/Skeleton";
import { useT } from "@/hooks/useT";

type Props = {
  balanceUsd: string;
  mmkPerUsd: string;
  payments: PaymentRequestItem[];
  loading?: boolean;
  refreshing?: boolean;
  loadingMore?: boolean;
  total: number;
  hasMore: boolean;
  onLoadMore: () => void;
  pendingDeposits?: number;
  pendingWithdrawals?: number;
};

function statusMeta(
  status: string,
  success: string,
  pending: string,
): { text: string; className: string } {
  const s = status.toLowerCase();
  if (s === "approved") {
    return { text: success, className: "bg-[#1f9d55] text-white" };
  }
  if (s === "pending") {
    return { text: pending, className: "bg-[#e9c766] text-[#f5efe0]" };
  }
  if (s === "rejected" || s === "cancelled") {
    return {
      text: status.charAt(0).toUpperCase() + status.slice(1),
      className: "bg-[#b42318] text-white",
    };
  }
  return { text: status, className: "bg-[#2a2418] text-[#9a8a68]" };
}

function typeMeta(type: string, deposit: string, withdraw: string): string {
  if (type === "deposit") return deposit;
  if (type === "withdraw") return withdraw;
  return type;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function WalletOverview({
  balanceUsd,
  mmkPerUsd,
  payments,
  loading,
  refreshing,
  loadingMore,
  total,
  hasMore,
  onLoadMore,
  pendingDeposits = 0,
  pendingWithdrawals = 0,
}: Props) {
  const t = useT();
  const mmk = formatMmk(balanceUsd, mmkPerUsd);
  const sentinelRef = useInfiniteSentinel(
    useCallback(() => onLoadMore(), [onLoadMore]),
    hasMore && !loading && !loadingMore,
  );

  return (
    <div className="w-full">
      <div className="flex flex-col items-center text-center">
        <h1 className="font-[family-name:var(--font-cinzel)] text-[1.7rem] font-semibold tracking-[0.14em] text-[#e8c547]">
          {t("wallet.title")}
        </h1>
        <span
          aria-hidden
          className="mt-2 h-[2px] w-16 rounded-full bg-[linear-gradient(90deg,transparent,#c49a2a,transparent)]"
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <SummaryCard title={t("wallet.available")}>
          <p className="text-[1.55rem] font-bold leading-tight text-[#a67c1a] sm:text-[1.75rem]">
            {mmk} MMK
          </p>
        </SummaryCard>
        <SummaryCard title={t("wallet.pendingDep")}>
          <p className="text-[1.55rem] font-bold leading-tight text-[#f5efe0] sm:text-[1.75rem]">
            {pendingDeposits}
          </p>
        </SummaryCard>
        <SummaryCard title={t("wallet.pendingWd")}>
          <p className="text-[1.55rem] font-bold leading-tight text-[#f5efe0] sm:text-[1.75rem]">
            {pendingWithdrawals}
          </p>
        </SummaryCard>
      </div>

      <div className="mt-5">
        <section className="overflow-hidden rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 shadow-[0_8px_26px_rgba(0,0,0,0.35)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4af37]/20 px-4 py-3">
            <h2 className="text-[1.05rem] font-semibold text-[#f5efe0]">
              {t("wallet.recent")}
              {refreshing ? (
                <span className="ml-2 text-[0.72rem] font-medium text-[#a67c1a]">
                  {t("wallet.updating")}
                </span>
              ) : null}
            </h2>
            <p className="text-[0.78rem] text-[#9a8a68]">
              {t("wallet.showing", {
                shown: payments.length,
                total,
              })}
              {hasMore ? ` ${t("wallet.scrollMore")}` : ""}
            </p>
          </div>

          <div className="space-y-2 p-3 md:hidden">
            {loading ? (
              <div className="py-4">
                <RowsSkeleton rows={4} />
              </div>
            ) : payments.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#9a8a68]">
                {t("wallet.empty")}
              </p>
            ) : (
              payments.map((row) => {
                const st = statusMeta(
                  row.status,
                  t("wallet.success"),
                  t("wallet.pending"),
                );
                return (
                  <div
                    key={row.id}
                    className="rounded-xl border border-[#d4af37]/28 bg-[#141414] px-3.5 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[0.85rem] font-bold text-[#f5efe0]">
                          {typeMeta(
                            row.type,
                            t("wallet.deposit"),
                            t("wallet.withdraw"),
                          )}
                        </p>
                        <p className="mt-0.5 text-[0.75rem] text-[#9a8a68]">
                          {formatDate(row.createdAt)}
                        </p>
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[0.72rem] font-semibold ${st.className}`}
                      >
                        {st.text}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-[1rem] font-bold tabular-nums ${amountMmkColorClass(row.amountMmk)}`}
                    >
                      {Number(row.amountMmk).toLocaleString("en-US", {
                        maximumFractionDigits: 0,
                      })}{" "}
                      MMK
                    </p>
                  </div>
                );
              })
            )}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[560px] text-left text-[0.9rem]">
              <thead>
                <tr className="bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08]">
                  <th className="px-3 py-2.5 font-bold">{t("wallet.col.date")}</th>
                  <th className="px-3 py-2.5 font-bold">{t("wallet.col.type")}</th>
                  <th className="px-3 py-2.5 font-bold">
                    {t("wallet.col.amount")}
                  </th>
                  <th className="px-3 py-2.5 font-bold">
                    {t("wallet.col.status")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-3 py-4">
                      <RowsSkeleton rows={4} />
                    </td>
                  </tr>
                ) : payments.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-3 py-8 text-center text-[#9a8a68]"
                    >
                      {t("wallet.empty")}
                    </td>
                  </tr>
                ) : (
                  payments.map((row) => {
                    const st = statusMeta(
                      row.status,
                      t("wallet.success"),
                      t("wallet.pending"),
                    );
                    return (
                      <tr
                        key={row.id}
                        className="border-t border-[#d4af37]/15 text-[#f5efe0] transition hover:bg-[#1a160c]"
                      >
                        <td className="whitespace-nowrap px-3 py-3">
                          {formatDate(row.createdAt)}
                        </td>
                        <td className="px-3 py-3">
                          {typeMeta(
                            row.type,
                            t("wallet.deposit"),
                            t("wallet.withdraw"),
                          )}
                        </td>
                        <td
                          className={`whitespace-nowrap px-3 py-3 font-semibold tabular-nums ${amountMmkColorClass(row.amountMmk)}`}
                        >
                          {Number(row.amountMmk).toLocaleString("en-US", {
                            maximumFractionDigits: 0,
                          })}{" "}
                          MMK
                        </td>
                        <td className="px-3 py-3">
                          <span
                            className={`inline-flex rounded-md px-2.5 py-1 text-[0.78rem] font-semibold ${st.className}`}
                          >
                            {st.text}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div
            ref={sentinelRef}
            className="border-t border-[#d4af37]/20 px-4 py-3 text-center text-[0.75rem] text-[#9a8a68]"
          >
            {loadingMore ? "Loading more…" : hasMore ? "Scroll for more" : null}
          </div>
        </section>
      </div>
    </div>
  );
}

function SummaryCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 px-4 py-4 shadow-[0_8px_26px_rgba(0,0,0,0.35)]">
      <p className="text-[0.78rem] font-bold tracking-[0.08em] text-[#a67c1a]">
        {title}
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}
