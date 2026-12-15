"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { WalletSidebar, type WalletSideTab } from "./WalletSidebar";
import { MethodLogo } from "./MethodLogo";
import { DEPOSIT_MAX_MMK, DEPOSIT_MIN_MMK } from "./deposit-mock";
import {
  useCancelPaymentMutation,
  useCreateDepositMutation,
  useCreateWithdrawMutation,
  useGetMyPaymentsQuery,
  useGetPaymentMethodsQuery,
  type AgentPaymentMethodOption,
  type PaymentRequestItem,
} from "@/store/api/paymentsApi";
import {
  formatPaymentDateTime,
  isPendingPayment,
  statusPillClass,
} from "@/lib/payment-format";
import { formatMmk } from "@/lib/money-format";
import { RowsSkeleton } from "@/components/ui/Skeleton";
import { amountMmkColorClass } from "@/lib/amount-color";
import { useAccumulatedPages } from "@/hooks/useAccumulatedPages";
import { useInfiniteSentinel } from "@/hooks/useInfiniteSentinel";
import { useT } from "@/hooks/useT";
import type { MessageKey } from "@/i18n/messages";

export type DepositMainTab = "deposit" | "withdraw" | "history";

type Props = {
  balanceUsd: string;
  mmkPerUsd: string;
  bonusUsd?: string;
  initialTab?: DepositMainTab;
};

export function DepositWorkspace({
  balanceUsd,
  mmkPerUsd,
  bonusUsd = "0",
  initialTab = "deposit",
}: Props) {
  const t = useT();
  const [tab, setTab] = useState<DepositMainTab>(initialTab);
  const [amount, setAmount] = useState("5000");
  const [methodId, setMethodId] = useState<number | null>(null);
  const [transactionNo, setTransactionNo] = useState("");
  const [accountName, setAccountName] = useState("");
  const [phone, setPhone] = useState("");
  const [historyPage, setHistoryPage] = useState(1);
  const historyLimit = 20;
  const [methodOpen, setMethodOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!formSuccess) return;
    const timer = window.setTimeout(() => setFormSuccess(null), 3000);
    return () => window.clearTimeout(timer);
  }, [formSuccess]);

  const methodType = tab === "withdraw" ? "withdraw" : "deposit";
  const { data: methodsData, isFetching: methodsLoading } =
    useGetPaymentMethodsQuery(
      { type: methodType },
      { skip: tab === "history" },
    );
  const {
    data: paymentsData,
    isLoading: paymentsLoading,
    isFetching: historyFetching,
  } = useGetMyPaymentsQuery(
    { page: historyPage, limit: historyLimit },
    { skip: tab !== "history" },
  );
  const { data: pendingSourceData, isLoading: pendingLoading } =
    useGetMyPaymentsQuery(
      { page: 1, limit: 100 },
      { skip: tab === "history" },
    );
  const [createDeposit, { isLoading: depositing }] = useCreateDepositMutation();
  const [createWithdraw, { isLoading: withdrawing }] =
    useCreateWithdrawMutation();
  const [cancelPayment, { isLoading: cancelling }] = useCancelPaymentMutation();
  const submitting = depositing || withdrawing;

  const methods = useMemo(
    () => methodsData?.items ?? [],
    [methodsData?.items],
  );

  useEffect(() => {
    if (tab === "history") return;
    if (methods.length === 0) {
      setMethodId(null);
      return;
    }
    setMethodId((prev) =>
      prev != null && methods.some((m) => m.id === prev)
        ? prev
        : methods[0].id,
    );
  }, [methods, tab]);

  const selectedMethod = useMemo(
    () => methods.find((m) => m.id === methodId) ?? methods[0] ?? null,
    [methods, methodId],
  );

  const pendingRows = useMemo(() => {
    const type = tab === "withdraw" ? "withdraw" : "deposit";
    return (pendingSourceData?.items ?? []).filter((p) =>
      isPendingPayment(p, type),
    );
  }, [pendingSourceData, tab]);

  const historyFilterKey = `history|${historyLimit}`;
  const {
    rows: historyItems,
    total: historyTotal,
    hasMore: historyHasMore,
    loadMore: historyLoadMore,
  } = useAccumulatedPages({
    pageItems: paymentsData?.items,
    total: paymentsData?.total,
    page: historyPage,
    setPage: setHistoryPage,
    filterKey: historyFilterKey,
    isFetching: historyFetching,
  });

  function onSideSelect(side: WalletSideTab) {
    if (side === "transactions") return;
    if (side === "deposit" || side === "withdraw" || side === "history") {
      setTab(side);
      if (side === "history") setHistoryPage(1);
      setFormError(null);
      setFormSuccess(null);
    }
  }

  async function onCancelPending(id: number) {
    setFormError(null);
    setFormSuccess(null);
    try {
      await cancelPayment({ id }).unwrap();
      setFormSuccess(t("deposit.ok.cancelled"));
    } catch (err) {
      setFormError(
        extractApiError(err, tab === "withdraw" ? "withdraw" : "deposit", t),
      );
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const n = Number(amount);
    if (!amount || Number.isNaN(n)) {
      setFormError(t("deposit.err.amount"));
      return;
    }
    if (n < DEPOSIT_MIN_MMK || n > DEPOSIT_MAX_MMK) {
      setFormError(
        t("deposit.err.range", {
          min: DEPOSIT_MIN_MMK.toLocaleString("en-US"),
          max: DEPOSIT_MAX_MMK.toLocaleString("en-US"),
        }),
      );
      return;
    }

    if (!selectedMethod) {
      setFormError(t("deposit.err.noMethod"));
      return;
    }

    try {
      if (tab === "withdraw") {
        const name = accountName.trim();
        const phoneDigits = phone.replace(/\D/g, "");
        if (name.length < 2) {
          setFormError(t("deposit.err.accountName"));
          return;
        }
        if (phoneDigits.length < 6) {
          setFormError(t("deposit.err.phone"));
          return;
        }
        await createWithdraw({
          amountMmk: String(n),
          methodId: selectedMethod.id,
          reference: phoneDigits,
          playerNote: name,
        }).unwrap();
        setFormSuccess(t("deposit.ok.withdraw"));
        setAccountName("");
        setPhone("");
      } else {
        const txnNo = transactionNo.trim();
        if (!txnNo) {
          setFormError(t("deposit.err.txnNo"));
          return;
        }
        await createDeposit({
          amountMmk: String(n),
          methodId: selectedMethod.id,
          reference: txnNo,
        }).unwrap();
        setFormSuccess(t("deposit.ok.deposit"));
        setTransactionNo("");
      }
      setAmount("5000");
    } catch (err) {
      setFormError(
        extractApiError(err, tab === "withdraw" ? "withdraw" : "deposit", t),
      );
    }
  }

  return (
    <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-start lg:gap-5">
      <WalletSidebar
        active={tab === "withdraw" ? "withdraw" : tab === "history" ? "history" : "deposit"}
        balanceUsd={balanceUsd}
        mmkPerUsd={mmkPerUsd}
        bonusUsd={bonusUsd}
        onSelect={onSideSelect}
      />

      <div className="min-w-0 flex-1 space-y-4">
        <div className="rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 px-4 py-5 shadow-[0_8px_26px_rgba(0,0,0,0.35)] sm:px-5 sm:py-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#d4af37]/20 pb-4">
            <div>
              <h1 className="font-[family-name:var(--font-cinzel)] text-[1.55rem] font-semibold tracking-[0.14em] text-[#e8c547]">
                {tab === "withdraw"
                  ? t("deposit.withdrawTitle")
                  : tab === "history"
                    ? t("deposit.historyTitle")
                    : t("deposit.title")}
              </h1>
              <p className="mt-1.5 text-[0.9rem] text-[#9a8a68]">
                {tab === "withdraw"
                  ? t("deposit.withdrawSub")
                  : tab === "history"
                    ? t("deposit.historySub")
                    : t("deposit.sub")}
              </p>
            </div>

            <div className="flex items-center gap-1 rounded-full border border-[#d4af37]/28 bg-[#0c0c0c] p-1">
              {(
                [
                  { key: "deposit", label: t("deposit.tab") },
                  { key: "withdraw", label: t("deposit.withdrawTab") },
                  { key: "history", label: t("deposit.historyTab") },
                ] as { key: DepositMainTab; label: string }[]
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`rounded-full px-3.5 py-2 text-[0.82rem] font-semibold transition ${
                    tab === item.key
                      ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_10px_rgba(196,154,42,0.35)]"
                      : "text-[#7a6a45] hover:text-[#8a6410]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {tab === "deposit" || tab === "withdraw" ? (
            <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
              <form onSubmit={onSubmit} className="space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]">
                    {t("deposit.amount")}
                  </span>
                  <div className="flex items-center overflow-hidden rounded-xl border border-[#d4af37]/28 bg-[#141414] shadow-[inset_0_1px_4px_rgba(138,100,16,0.08)] focus-within:border-[#c49a2a]">
                    <input
                      value={amount}
                      onChange={(e) =>
                        setAmount(e.target.value.replace(/[^\d]/g, ""))
                      }
                      inputMode="numeric"
                      className="w-full bg-transparent px-3.5 py-3 text-[1.05rem] font-semibold text-[#f5efe0] outline-none"
                    />
                    <span className="border-l border-[#d4af37]/20 px-3.5 py-3 text-[0.85rem] font-bold text-[#a67c1a]">
                      MMK
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.75rem] text-[#9a8a68]">
                    {t("deposit.minMax", {
                      min: DEPOSIT_MIN_MMK.toLocaleString("en-US"),
                      max: DEPOSIT_MAX_MMK.toLocaleString("en-US"),
                    })}
                    {tab === "withdraw"
                      ? t("deposit.walletApprox", {
                          balance: formatMmk(balanceUsd, mmkPerUsd),
                        })
                      : ""}
                  </p>
                </label>

                <div className="relative">
                  <span className="mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]">
                    {tab === "withdraw"
                      ? t("deposit.cashoutMethod")
                      : t("deposit.method")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMethodOpen((v) => !v)}
                    disabled={methodsLoading || methods.length === 0}
                    className="flex w-full items-center justify-between rounded-xl border border-[#d4af37]/28 bg-[#141414] px-3.5 py-3 text-left shadow-[inset_0_1px_4px_rgba(138,100,16,0.08)] disabled:opacity-60"
                  >
                    <span className="flex items-center gap-2.5">
                      <MethodLogo
                        logoUrl={selectedMethod?.logoUrl}
                        name={selectedMethod?.name}
                        size={40}
                      />
                      <span className="text-[0.95rem] font-medium text-[#f5efe0]">
                        {methodsLoading
                          ? t("deposit.loadingMethods")
                          : selectedMethod?.name ?? t("deposit.noMethods")}
                      </span>
                    </span>
                    <ChevronIcon open={methodOpen} />
                  </button>
                  {methodOpen && methods.length > 0 ? (
                    <ul className="absolute z-10 mt-1.5 w-full overflow-hidden rounded-xl border border-[#d4af37]/28 bg-[#141414] shadow-[0_14px_34px_rgba(138,100,16,0.22)]">
                      {methods.map((m) => (
                        <li key={m.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setMethodId(m.id);
                              setMethodOpen(false);
                            }}
                            className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-[0.92rem] text-[#f5efe0] hover:bg-[#d4af37]/15"
                          >
                            <MethodLogo logoUrl={m.logoUrl} name={m.name} size={40} />
                            <span>
                              {m.name}
                              {/* Withdraw methods show name + logo only */}
                              {tab === "deposit" && m.phone ? (
                                <span className="mt-0.5 block text-[0.72rem] tabular-nums text-[#9a8a68]">
                                  {m.phone}
                                </span>
                              ) : null}
                              {tab === "deposit" && m.accountName ? (
                                <span className="mt-0.5 block text-[0.72rem] text-[#9a8a68]">
                                  {m.accountName}
                                </span>
                              ) : null}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                {tab === "deposit" && selectedMethod?.phone ? (
                  <div className="rounded-xl border border-[#d4af37]/28 bg-[#1a160c] px-3.5 py-3">
                    <p className="text-[0.72rem] font-bold tracking-[0.12em] text-[#a67c1a]">
                      {t("deposit.phone")}
                    </p>
                    <p className="mt-1 text-[1.05rem] font-semibold tabular-nums text-[#f5efe0]">
                      {selectedMethod.phone}
                    </p>
                    {selectedMethod.accountName ? (
                      <p className="mt-2 text-[0.72rem] font-bold tracking-[0.12em] text-[#a67c1a]">
                        {t("deposit.accountName")}
                      </p>
                    ) : null}
                    {selectedMethod.accountName ? (
                      <p className="mt-1 text-[0.92rem] text-[#9a8a68]">
                        {selectedMethod.accountName}
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {tab === "withdraw" ? (
                  <>
                    <label className="block">
                      <span className="mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]">
                        {t("deposit.accountName")}
                      </span>
                      <input
                        value={accountName}
                        onChange={(e) => setAccountName(e.target.value)}
                        placeholder={t("deposit.accountNamePh")}
                        className="w-full rounded-xl border border-[#d4af37]/28 bg-[#141414] px-3.5 py-3 text-[0.95rem] text-[#f5efe0] outline-none placeholder:text-[#b3a582] focus:border-[#c49a2a]"
                        disabled={submitting}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]">
                        {t("deposit.phone")}
                      </span>
                      <input
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/[^\d+]/g, ""))
                        }
                        inputMode="tel"
                        placeholder="09xxxxxxxxx"
                        className="w-full rounded-xl border border-[#d4af37]/28 bg-[#141414] px-3.5 py-3 text-[0.95rem] text-[#f5efe0] outline-none placeholder:text-[#b3a582] focus:border-[#c49a2a]"
                        disabled={submitting}
                      />
                    </label>
                  </>
                ) : (
                  <label className="block">
                    <span className="mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]">
                      {t("deposit.txnNo")}
                    </span>
                    <input
                      value={transactionNo}
                      onChange={(e) => setTransactionNo(e.target.value)}
                      placeholder={t("deposit.txnNoPh")}
                      className="w-full rounded-xl border border-[#d4af37]/28 bg-[#141414] px-3.5 py-3 text-[0.95rem] text-[#f5efe0] outline-none placeholder:text-[#b3a582] focus:border-[#c49a2a]"
                      disabled={submitting}
                    />
                  </label>
                )}

                {formError ? (
                  <p className="rounded-xl border border-[#e57373]/60 bg-[#fdf0ef] px-3 py-2 text-[0.85rem] text-[#b42318]">
                    {formError}
                  </p>
                ) : null}
                {formSuccess ? (
                  <p className="rounded-xl border border-[#1f9d55]/40 bg-[#eefaf2] px-3 py-2 text-[0.85rem] text-[#157347]">
                    {formSuccess}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-4 py-3.5 text-[0.95rem] font-extrabold tracking-[0.12em] text-[#2b1d08] shadow-[0_6px_18px_rgba(196,154,42,0.35)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
                >
                  <ShieldIcon />
                  {submitting
                    ? t("deposit.submitting")
                    : tab === "withdraw"
                      ? t("deposit.submitCashout")
                      : t("deposit.submit")}
                </button>
              </form>

              {tab === "withdraw" ? (
                <WithdrawInfoCard method={selectedMethod} />
              ) : (
                <DepositInfoCard method={selectedMethod} />
              )}
            </div>
          ) : (
            <PaymentsHistoryTable
              items={historyItems}
              loading={paymentsLoading && historyItems.length === 0}
              loadingMore={historyFetching && historyPage > 1}
              total={historyTotal}
              hasMore={historyHasMore}
              onLoadMore={historyLoadMore}
            />
          )}
        </div>

        {tab === "deposit" || tab === "withdraw" ? (
          <PendingRequestsTable
            rows={pendingRows}
            loading={pendingLoading}
            cancelling={cancelling}
            onCancel={onCancelPending}
            onViewHistory={() => setTab("history")}
            title={
              tab === "withdraw"
                ? t("deposit.pendingWithdraws")
                : t("deposit.pending")
            }
          />
        ) : null}

        <footer className="flex flex-col gap-2 border-t border-[#d4af37]/20 pt-4 text-[0.72rem] text-[#9a8a68] sm:flex-row sm:items-center sm:justify-between">
          <p>{t("deposit.footer.copy")}</p>
          <p className="inline-flex items-center gap-2">
            {t("deposit.footer.legal")}
            <ShieldIcon small />
          </p>
        </footer>
      </div>
    </div>
  );
}

function DepositInfoCard({
  method,
}: {
  method: AgentPaymentMethodOption | null;
}) {
  const t = useT();
  return (
    <aside className="h-fit rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 px-4 py-4 shadow-[0_8px_26px_rgba(0,0,0,0.35)]">
      <h2 className="text-[0.82rem] font-bold tracking-[0.14em] text-[#8a6410]">
        {t("deposit.infoTitle")}
      </h2>
      <ul className="mt-4 space-y-3.5">
        <InfoRow
          icon="clock"
          label={t("deposit.processing")}
          value={t("deposit.withinHour")}
        />
        <InfoRow
          icon="bank"
          label={t("deposit.dailyLimit")}
          value={`${DEPOSIT_MIN_MMK.toLocaleString("en-US")} – ${DEPOSIT_MAX_MMK.toLocaleString("en-US")} MMK`}
        />
        <InfoRow
          icon="wallet"
          label={t("deposit.agentMethod")}
          value={method?.name ?? "—"}
        />
      </ul>
      <p className="mt-4 text-[0.75rem] leading-relaxed text-[#9a8a68]">
        {t("deposit.infoHint")}
      </p>
    </aside>
  );
}

function WithdrawInfoCard({
  method,
}: {
  method: AgentPaymentMethodOption | null;
}) {
  const t = useT();
  return (
    <aside className="h-fit rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 px-4 py-4 shadow-[0_8px_26px_rgba(0,0,0,0.35)]">
      <h2 className="text-[0.82rem] font-bold tracking-[0.14em] text-[#8a6410]">
        {t("deposit.withdrawInfoTitle")}
      </h2>
      <ul className="mt-4 space-y-3.5">
        <InfoRow
          icon="clock"
          label={t("deposit.processing")}
          value={t("deposit.withinHour")}
        />
        <InfoRow
          icon="bank"
          label={t("deposit.amountRange")}
          value={`${DEPOSIT_MIN_MMK.toLocaleString("en-US")} – ${DEPOSIT_MAX_MMK.toLocaleString("en-US")} MMK`}
        />
        <InfoRow
          icon="wallet"
          label={t("deposit.allowedMethod")}
          value={method?.name ?? "—"}
        />
      </ul>
      <p className="mt-4 text-[0.75rem] leading-relaxed text-[#9a8a68]">
        {t("deposit.withdrawHint")}
      </p>
    </aside>
  );
}

function PendingRequestsTable({
  rows,
  loading,
  cancelling,
  onCancel,
  onViewHistory,
  title,
}: {
  rows: PaymentRequestItem[];
  loading?: boolean;
  cancelling?: boolean;
  onCancel?: (id: number) => void;
  onViewHistory?: () => void;
  title: string;
}) {
  const t = useT();
  return (
    <section className="overflow-hidden rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 shadow-[0_8px_26px_rgba(0,0,0,0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4af37]/28 px-4 py-3.5">
        <div className="flex items-center gap-2">
          <h2 className="text-[0.95rem] font-bold tracking-[0.08em] text-[#f5efe0]">
            {title}
          </h2>
          <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-1.5 py-0.5 text-[0.7rem] font-bold text-[#2b1d08]">
            {rows.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onViewHistory}
          className="text-[0.82rem] font-semibold text-[#a67c1a] hover:text-[#8a6410]"
        >
          {t("deposit.viewHistory")}
        </button>
      </div>

      {/* Mobile cards */}
      <div className="space-y-2 p-3 md:hidden">
        {loading ? (
          <div className="py-4">
            <RowsSkeleton rows={2} />
          </div>
        ) : rows.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#9a8a68]">
            {t("deposit.noPending")}
          </p>
        ) : (
          rows.map((row) => (
            <div
              key={row.id}
              className="rounded-lg border border-[#d4af37]/28 bg-[#141414] px-3.5 py-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[0.78rem] text-[#9a8a68]">
                    {formatPaymentDateTime(row.createdAt)}
                  </p>
                  <p className="mt-1 truncate text-[0.9rem] text-[#f5efe0]">
                    {row.method ?? "—"}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[0.75rem] text-[#9a8a68]">
                    {row.reference ?? "—"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.65rem] font-bold ${statusPillClass(row.status)}`}
                >
                  {statusLabel(t, row.status)}
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <p
                  className={`text-[1rem] font-bold tabular-nums ${amountMmkColorClass(row.amountMmk)}`}
                >
                  {Number(row.amountMmk).toLocaleString("en-US")} MMK
                </p>
                <button
                  type="button"
                  disabled={cancelling}
                  onClick={() => onCancel?.(row.id)}
                  className="rounded-full border border-[#e57373]/60 px-2.5 py-1 text-[0.72rem] font-semibold text-[#b42318] disabled:opacity-50"
                >
                  {t("deposit.cancel")}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[720px] text-left text-[0.88rem]">
          <thead>
            <tr className="border-b border-[#d4af37]/20 text-[0.68rem] tracking-[0.12em] text-[#9a8a68]">
              <th className="px-4 py-3 font-semibold">{t("deposit.col.txn")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.date")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.method")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.amount")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.status")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.action")}</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-4">
                  <RowsSkeleton rows={2} />
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-[#9a8a68]">
                  {t("deposit.noPending")}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-[#d4af37]/15 text-[#f5efe0]"
                >
                  <td className="px-4 py-3.5 font-mono text-[0.82rem] text-[#9a8a68]">
                    {row.reference ?? "—"}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-[#c4b48a]">
                    {formatPaymentDateTime(row.createdAt)}
                  </td>
                  <td className="px-4 py-3.5">{row.method ?? "—"}</td>
                  <td
                    className={`px-4 py-3.5 font-semibold tabular-nums ${amountMmkColorClass(row.amountMmk)}`}
                  >
                    {Number(row.amountMmk).toLocaleString("en-US")}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-[0.7rem] font-bold tracking-wide ${statusPillClass(row.status)}`}
                    >
                      {statusLabel(t, row.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      disabled={cancelling}
                      onClick={() => onCancel?.(row.id)}
                      className="rounded-full border border-[#e57373]/60 px-2.5 py-1 text-[0.72rem] font-semibold text-[#b42318] transition hover:bg-[#fdf0ef] disabled:opacity-50"
                    >
                      {t("deposit.cancel")}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PaymentsHistoryTable({
  items,
  loading,
  loadingMore,
  total,
  hasMore,
  onLoadMore,
}: {
  items: PaymentRequestItem[];
  loading?: boolean;
  loadingMore?: boolean;
  total: number;
  hasMore: boolean;
  onLoadMore: () => void;
}) {
  const t = useT();
  const sentinelRef = useInfiniteSentinel(
    useCallback(() => onLoadMore(), [onLoadMore]),
    hasMore && !loading && !loadingMore,
  );

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 shadow-[0_8px_26px_rgba(0,0,0,0.35)]">
      <div className="border-b border-[#d4af37]/20 px-4 py-3">
        <p className="text-[0.8rem] text-[#9a8a68]">
          {t("deposit.showing", { shown: items.length, total })}
          {hasMore ? t("deposit.scrollMore") : ""}
        </p>
      </div>

      <div className="space-y-2 p-3 md:hidden">
        {loading ? (
          <div className="py-4">
            <RowsSkeleton rows={3} />
          </div>
        ) : items.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#9a8a68]">
            {t("deposit.noHistory")}
          </p>
        ) : (
          items.map((row) => (
            <div
              key={row.id}
              className="rounded-lg border border-[#d4af37]/28 bg-[#141414]/95 px-3.5 py-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[0.75rem] text-[#9a8a68]">
                    {row.type === "withdraw"
                      ? t("deposit.type.cashout")
                      : t("deposit.type.deposit")}
                    {" · "}
                    {row.method ?? "—"}
                  </p>
                  <p className="mt-1 text-[0.78rem] text-[#9a8a68]">
                    {formatPaymentDateTime(row.createdAt)}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[0.72rem] text-[#9a8a68]">
                    {row.reference ?? "—"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.65rem] font-bold ${statusPillClass(row.status)}`}
                >
                  {statusLabel(t, row.status)}
                </span>
              </div>
              <p
                className={`mt-2 text-[1rem] font-bold tabular-nums ${amountMmkColorClass(row.amountMmk)}`}
              >
                {Number(row.amountMmk).toLocaleString("en-US")} MMK
              </p>
            </div>
          ))
        )}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[760px] text-left text-[0.88rem]">
          <thead>
            <tr className="border-b border-[#d4af37]/20 text-[0.68rem] tracking-[0.12em] text-[#9a8a68]">
              <th className="px-4 py-3 font-semibold">{t("deposit.col.date")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.type")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.method")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.txn")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.details")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.amount")}</th>
              <th className="px-4 py-3 font-semibold">{t("deposit.col.status")}</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-4">
                  <RowsSkeleton rows={3} />
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#9a8a68]">
                  {t("deposit.noHistory")}
                </td>
              </tr>
            ) : (
              items.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-[#d4af37]/15 text-[#f5efe0]"
                >
                  <td className="whitespace-nowrap px-4 py-3.5 text-[#c4b48a]">
                    {formatPaymentDateTime(row.createdAt)}
                  </td>
                  <td className="px-4 py-3.5">
                    {row.type === "withdraw"
                      ? t("deposit.type.cashout")
                      : t("deposit.type.deposit")}
                  </td>
                  <td className="px-4 py-3.5">{row.method ?? "—"}</td>
                  <td className="px-4 py-3.5 font-mono text-[0.82rem] text-[#9a8a68]">
                    {row.reference ?? "—"}
                  </td>
                  <td className="px-4 py-3.5 text-[0.82rem] text-[#9a8a68]">
                    {row.type === "withdraw" ? (row.playerNote ?? "—") : "—"}
                  </td>
                  <td
                    className={`px-4 py-3.5 font-semibold tabular-nums ${amountMmkColorClass(row.amountMmk)}`}
                  >
                    {Number(row.amountMmk).toLocaleString("en-US")}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-[0.7rem] font-bold tracking-wide ${statusPillClass(row.status)}`}
                    >
                      {statusLabel(t, row.status)}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div ref={sentinelRef} className="px-4 py-3 text-center text-[0.75rem] text-[#9a8a68]">
        {loadingMore
          ? t("deposit.loadingMore")
          : hasMore
            ? t("deposit.scrollHint")
            : null}
      </div>
    </div>
  );
}

type TranslateFn = (
  key: MessageKey,
  vars?: Record<string, string | number>,
) => string;

function statusLabel(t: TranslateFn, status: string): string {
  const key = `deposit.status.${status.toLowerCase()}` as MessageKey;
  const known: MessageKey[] = [
    "deposit.status.pending",
    "deposit.status.approved",
    "deposit.status.rejected",
    "deposit.status.cancelled",
  ];
  return known.includes(key) ? t(key) : status.toUpperCase();
}

function extractApiError(
  err: unknown,
  kind: "deposit" | "withdraw" = "deposit",
  t?: TranslateFn,
): string {
  if (err && typeof err === "object" && "data" in err) {
    const data = (err as { data?: { message?: unknown } }).data;
    const message = data?.message;
    if (Array.isArray(message)) return message.join(", ");
    if (typeof message === "string" && message.trim()) return message;
  }
  if (t) {
    return kind === "withdraw"
      ? t("deposit.err.submitWithdraw")
      : t("deposit.err.submitDeposit");
  }
  return kind === "withdraw"
    ? "Could not submit withdraw request. Please try again."
    : "Could not submit deposit request. Please try again.";
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: "clock" | "bank" | "wallet";
  label: string;
  value: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#d4af37]/28 bg-[#1a160c] text-[#a67c1a]">
        {icon === "clock" ? <ClockIcon /> : null}
        {icon === "bank" ? <BankIcon /> : null}
        {icon === "wallet" ? <WalletGlyph /> : null}
      </span>
      <div>
        <p className="text-[0.72rem] font-semibold tracking-wide text-[#9a8a68]">
          {label}
        </p>
        <p className="mt-0.5 text-[0.9rem] font-semibold text-[#f5efe0]">{value}</p>
      </div>
    </li>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#a67c1a"
      strokeWidth="1.8"
      className={`transition ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ShieldIcon({ small = false }: { small?: boolean }) {
  const size = small ? 12 : 16;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path d="M12 3 5 6v6c0 5 3.5 8 7 9 3.5-1 7-4 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5L15 15" />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M3 18h18M12 4l9 6H3l9-6Z" />
    </svg>
  );
}

function WalletGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18M16 14.5h2" />
    </svg>
  );
}
