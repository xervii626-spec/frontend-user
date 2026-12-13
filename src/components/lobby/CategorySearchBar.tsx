"use client";

import { useT } from "@/hooks/useT";
import type { MessageKey } from "@/i18n/messages";

export type LobbyCategory = "slots" | "live" | "jackpot" | "popular";

const CATEGORIES: { key: LobbyCategory; labelKey: MessageKey }[] = [
  { key: "slots", labelKey: "cat.slots" },
  { key: "live", labelKey: "cat.live" },
  { key: "jackpot", labelKey: "cat.jackpot" },
  { key: "popular", labelKey: "cat.popular" },
];

type Props = {
  category: LobbyCategory;
  search: string;
  onCategoryChange: (c: LobbyCategory) => void;
  onSearchChange: (v: string) => void;
};

export function CategorySearchBar({
  category,
  search,
  onCategoryChange,
  onSearchChange,
}: Props) {
  const t = useT();

  return (
    <div className="flex w-full flex-col gap-3 rounded-2xl border border-[#e7cf8f] bg-white/95 p-2.5 shadow-[0_8px_26px_rgba(138,100,16,0.10)] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {CATEGORIES.map((c) => {
          const active = c.key === category;
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => onCategoryChange(c.key)}
              className={`rounded-full px-4 py-2 text-[0.95rem] font-bold tracking-[0.02em] transition sm:text-[1rem] ${
                active
                  ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_4px_14px_rgba(196,154,42,0.35)]"
                  : "text-[#7a6a45] hover:bg-[#f7ead0] hover:text-[#8a6410]"
              }`}
            >
              {t(c.labelKey)}
            </button>
          );
        })}
      </div>

      <div className="relative w-full sm:max-w-sm lg:max-w-md">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#c49a2a]">
          <SearchIcon />
        </span>
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("cat.search")}
          className="w-full rounded-full border border-[#e7cf8f] bg-white py-2.5 pl-11 pr-4 text-[0.92rem] text-[#2b1d08] shadow-[inset_0_1px_4px_rgba(138,100,16,0.08)] outline-none placeholder:text-[#b3a582] focus:border-[#c49a2a]"
        />
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}
