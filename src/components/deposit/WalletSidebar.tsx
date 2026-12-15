"use client";

import Link from "next/link";
import { formatMmk } from "@/lib/money-format";
import { useT } from "@/hooks/useT";
import type { MessageKey } from "@/i18n/messages";

export type WalletSideTab = "deposit" | "withdraw" | "history" | "transactions";

type Props = {
  active: WalletSideTab;
  balanceUsd: string;
  mmkPerUsd: string;
  /** Play-only bonus (daily login / quests) — not withdrawable */
  bonusUsd?: string;
  onSelect?: (tab: WalletSideTab) => void;
};

const ITEMS: { key: WalletSideTab; labelKey: MessageKey; href?: string }[] = [
  { key: "deposit", labelKey: "deposit.side.deposit" },
  { key: "withdraw", labelKey: "deposit.side.withdraw" },
  { key: "history", labelKey: "deposit.side.history" },
  {
    key: "transactions",
    labelKey: "deposit.side.transactions",
    href: "/wallet",
  },
];

export function WalletSidebar({
  active,
  balanceUsd,
  mmkPerUsd,
  bonusUsd = "0",
  onSelect,
}: Props) {
  const t = useT();
  const mmk = formatMmk(balanceUsd, mmkPerUsd);
  const bonusMmk = formatMmk(bonusUsd, mmkPerUsd);

  return (
    <aside className="flex w-full flex-col rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 shadow-[0_8px_26px_rgba(0,0,0,0.35)] lg:w-[260px] lg:shrink-0">
      <div className="border-b border-[#d4af37]/20 px-4 py-4">
        <p className="text-[0.7rem] font-bold tracking-[0.16em] text-[#a67c1a]">
          {t("deposit.side.userWallet")}
        </p>
        <div className="mt-3 rounded-xl border border-[#d4af37]/28 bg-[#1a160c] px-3.5 py-3.5">
          <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-[#9a8a68]">
            {t("deposit.side.cash")}
          </p>
          <p className="mt-1.5 text-[1.45rem] font-bold leading-none text-[#a67c1a]">
            {mmk} MMK
          </p>
        </div>
        <div className="mt-2 rounded-xl border border-[#d4af37]/20 bg-[#141414] px-3.5 py-3">
          <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-[#9a8a68]">
            {t("deposit.side.bonus")}
          </p>
          <p className="mt-1 text-[1.1rem] font-bold leading-none text-[#f5efe0]">
            {bonusMmk} MMK
          </p>
          <p className="mt-1.5 text-[0.68rem] leading-snug text-[#9a8a68]">
            {t("deposit.side.bonusHint")}
          </p>
        </div>
      </div>

      <nav className="flex flex-col gap-1.5 p-3">
        {ITEMS.map((item) => {
          const isActive = item.key === active;
          const className = `inline-flex items-center gap-3 rounded-xl border px-3.5 py-3 text-[0.95rem] font-semibold transition ${
            isActive
              ? "border-[#c49a2a] bg-[#d4af37]/15 text-[#e8c547] shadow-[0_3px_10px_rgba(196,154,42,0.20)]"
              : "border-transparent text-[#c4b48a] hover:border-[#d4af37]/28 hover:bg-[#1a160c] hover:text-[#e8c547]"
          }`;

          if (item.href) {
            return (
              <Link key={item.key} href={item.href} className={className}>
                <SideIcon name={item.key} active={isActive} />
                {t(item.labelKey)}
              </Link>
            );
          }

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelect?.(item.key)}
              className={className}
            >
              <SideIcon name={item.key} active={isActive} />
              {t(item.labelKey)}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-[#d4af37]/20 px-4 py-4">
        <p className="flex items-start gap-2 text-[0.72rem] leading-relaxed text-[#9a8a68]">
          <LockIcon />
          {t("deposit.side.safe")}
        </p>
      </div>
    </aside>
  );
}

function SideIcon({
  name,
  active,
}: {
  name: WalletSideTab;
  active: boolean;
}) {
  const stroke = active ? "#8a6410" : "#c49a2a";
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke,
    strokeWidth: 1.7,
  } as const;

  if (name === "deposit") {
    return (
      <svg {...common} aria-hidden>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M12 10v5M9.5 12.5 12 10l2.5 2.5" />
      </svg>
    );
  }
  if (name === "withdraw") {
    return (
      <svg {...common} aria-hidden>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M12 15v-5M9.5 12.5 12 15l2.5-2.5" />
      </svg>
    );
  }
  if (name === "history") {
    return (
      <svg {...common} aria-hidden>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4.5L15 15" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden>
      <path d="M4 7h16v12H4V7Z" />
      <path d="M8 7V5h8v2M8 12h8M8 15h5" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#c49a2a"
      strokeWidth="1.7"
      className="mt-0.5 shrink-0"
      aria-hidden
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}
