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
  | "profile";

type LobbyHeaderProps = {
  active?: NavKey;
  balanceUsd?: string;
  mmkPerUsd?: string;
};

const NAV: { key: NavKey; label: string; href: string }[] = [
  { key: "games", label: "Games", href: "/games" },
  { key: "quests", label: "Quests", href: "/quests" },
  { key: "announcements", label: "Announce", href: "/announcements" },
  { key: "wallet", label: "Wallet", href: "/wallet" },
  { key: "deposit", label: "Deposit", href: "/deposit" },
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
      <div className="relative flex h-[96px] w-full items-center justify-between gap-3 px-3 sm:h-[112px] sm:px-4 lg:px-5">
        <Link href="/games" className="flex shrink-0 items-center gap-3.5 sm:gap-4">
          <Image
            src="/brand/sd-logo-gold.png"
            alt="Shwe Dunn"
            width={88}
            height={88}
            className="relative h-[72px] w-[72px] object-contain sm:h-[84px] sm:w-[84px]"
            priority
          />
          <p className="font-[family-name:var(--font-cinzel)] text-[1.55rem] font-semibold tracking-[0.12em] text-[#2b1d08] sm:text-[1.95rem] lg:text-[2.15rem]">
            SHWE DUNN
          </p>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-4 md:flex lg:gap-6 xl:gap-8">
          {NAV.map((item) => {
            const isActive = item.key === active;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`rounded-full px-4 py-2 font-[family-name:var(--font-cinzel)] text-[1.05rem] font-semibold tracking-[0.06em] transition lg:px-5 lg:text-[1.15rem] ${
                  isActive
                    ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_4px_14px_rgba(196,154,42,0.35)]"
                    : "text-[#6f6046] hover:bg-[#f7ead0] hover:text-[#8a6410]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div className="flex items-center gap-2 rounded-full border border-[#b8922a]/40 bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-3.5 py-2 shadow-[0_6px_18px_rgba(196,154,42,0.30)] sm:px-4 sm:py-2.5">
            <p className="text-[0.95rem] font-extrabold tabular-nums tracking-wide text-[#1a1205] sm:text-[1.05rem]">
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
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.06em] transition sm:px-3.5 sm:py-2 sm:text-[0.8rem] ${
              active === "profile"
                ? "border-[#c49a2a] bg-[#f7ead0] text-[#2b1d08]"
                : "border-[#d9b64f] bg-white text-[#8a6410] hover:border-[#c49a2a] hover:bg-[#fdf3d7]"
            }`}
          >
            <ProfileIcon />
            Profile
          </Link>
        </div>
      </div>

      <nav className="flex items-center justify-between gap-2 overflow-x-auto border-t border-[#f0e2bc] px-3 py-2.5 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
        {NAV.map((item) => {
          const isActive = item.key === active;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`shrink-0 rounded-full px-3.5 py-1.5 font-[family-name:var(--font-cinzel)] text-[0.92rem] font-semibold tracking-[0.04em] transition ${
                isActive
                  ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_10px_rgba(196,154,42,0.35)]"
                  : "text-[#6f6046] hover:bg-[#f7ead0] hover:text-[#8a6410]"
              }`}
            >
              {item.label}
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
        width="20"
        height="20"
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
      width="20"
      height="20"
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
