"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatMmk } from "@/lib/money-format";

export type NavKey =
  | "games"
  | "wallet"
  | "deposit"
  | "quests"
  | "announcements"
  | "big-wins"
  | "profile";

type LobbyHeaderProps = {
  active?: NavKey;
  balanceUsd?: string;
  mmkPerUsd?: string;
};

const NAV: { key: NavKey; label: string; short: string; href: string }[] = [
  { key: "games", label: "Games", short: "Games", href: "/games" },
  { key: "quests", label: "Quests", short: "Quests", href: "/quests" },
  { key: "big-wins", label: "Big Wins", short: "Wins", href: "/big-wins" },
  {
    key: "announcements",
    label: "Announce",
    short: "News",
    href: "/announcements",
  },
  { key: "wallet", label: "Wallet", short: "Wallet", href: "/wallet" },
  { key: "deposit", label: "Deposit", short: "Deposit", href: "/deposit" },
];

export function LobbyHeader({
  active = "games",
  balanceUsd = "0",
  mmkPerUsd = "4500",
}: LobbyHeaderProps) {
  const [hidden, setHidden] = useState(false);
  const mmk = formatMmk(balanceUsd, mmkPerUsd);

  return (
    <header className="w-full border-b border-[#e7cf8f] bg-white/90 shadow-[0_2px_18px_rgba(138,100,16,0.07)] backdrop-blur">
      <div className="mx-auto flex h-[84px] w-full max-w-[1440px] items-center gap-2 px-3 sm:h-[96px] sm:gap-3 sm:px-4 lg:px-6">
        <Link
          href="/games"
          className="flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <Image
            src="/brand/sd-logo-gold.png"
            alt="Shwe Dunn"
            width={72}
            height={72}
            className="h-[56px] w-[56px] object-contain sm:h-[68px] sm:w-[68px]"
            priority
          />
          <p className="hidden font-[family-name:var(--font-cinzel)] text-[1.35rem] font-semibold tracking-[0.1em] text-[#2b1d08] xl:block xl:text-[1.7rem]">
            SHWE DUNN
          </p>
        </Link>

        <nav
          aria-label="Main"
          className="hidden min-w-0 flex-1 items-center justify-center md:flex"
        >
          <div className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[#f0e2bc] bg-[#fffaf0]/80 p-1 lg:gap-1.5 lg:p-1.5">
            {NAV.map((item) => {
              const isActive = item.key === active;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`rounded-full px-2.5 py-1.5 font-[family-name:var(--font-cinzel)] text-[0.82rem] font-semibold tracking-[0.04em] transition lg:px-3.5 lg:py-2 lg:text-[0.95rem] xl:px-4 xl:text-[1.02rem] ${
                    isActive
                      ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_12px_rgba(196,154,42,0.35)]"
                      : "text-[#6f6046] hover:bg-[#f7ead0] hover:text-[#8a6410]"
                  }`}
                >
                  <span className="lg:hidden">{item.short}</span>
                  <span className="hidden lg:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-[#b8922a]/40 bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-2.5 py-1.5 shadow-[0_4px_14px_rgba(196,154,42,0.28)] sm:gap-2 sm:px-3.5 sm:py-2">
            <p className="text-[0.85rem] font-extrabold tabular-nums tracking-wide text-[#1a1205] sm:text-[0.95rem]">
              {hidden ? "••••" : `${mmk} MMK`}
            </p>
            <button
              type="button"
              aria-label={hidden ? "Show balance" : "Hide balance"}
              onClick={() => setHidden((v) => !v)}
              className="text-[#1a1205]/80 hover:text-[#1a1205]"
            >
              <EyeIcon open={!hidden} />
            </button>
          </div>

          <Link
            href="/profile"
            aria-current={active === "profile" ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.06em] transition sm:px-3 sm:py-2 sm:text-[0.78rem] ${
              active === "profile"
                ? "border-[#c49a2a] bg-[#f7ead0] text-[#2b1d08]"
                : "border-[#d9b64f] bg-white text-[#8a6410] hover:border-[#c49a2a] hover:bg-[#fdf3d7]"
            }`}
          >
            <ProfileIcon />
            <span className="hidden sm:inline">Profile</span>
          </Link>
        </div>
      </div>

      <nav
        aria-label="Mobile"
        className="flex gap-1.5 overflow-x-auto border-t border-[#f0e2bc] px-3 py-2 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
      >
        {NAV.map((item) => {
          const isActive = item.key === active;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`shrink-0 rounded-full px-3 py-1.5 font-[family-name:var(--font-cinzel)] text-[0.86rem] font-semibold tracking-[0.04em] transition ${
                isActive
                  ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_10px_rgba(196,154,42,0.35)]"
                  : "border border-[#f0e2bc] bg-white/70 text-[#6f6046]"
              }`}
            >
              {item.short}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

function ProfileIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19.5c1.6-3.2 4.1-4.8 7-4.8s5.4 1.6 7 4.8" />
    </svg>
  );
}

function EyeIcon({ open }: { open: boolean }) {
  if (open) {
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
        <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    );
  }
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
      <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" />
      <path d="m4 4 16 16" />
    </svg>
  );
}
