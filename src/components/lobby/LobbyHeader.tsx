"use client";

import Image from "next/image";
import Link from "next/link";
import { formatMmk } from "@/lib/money-format";
import { useT } from "@/hooks/useT";
import type { MessageKey } from "@/i18n/messages";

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
  bonusUsd?: string;
  mmkPerUsd?: string;
  /** Dark gold home lobby vs light pages */
  tone?: "light" | "dark";
};

const NAV: {
  key: NavKey;
  labelKey: MessageKey;
  shortKey: MessageKey;
  href: string;
}[] = [
  {
    key: "games",
    labelKey: "lobby.nav.games",
    shortKey: "lobby.nav.gamesShort",
    href: "/games",
  },
  {
    key: "quests",
    labelKey: "lobby.nav.quests",
    shortKey: "lobby.nav.questsShort",
    href: "/quests",
  },
  {
    key: "big-wins",
    labelKey: "lobby.nav.bigWins",
    shortKey: "lobby.nav.bigWinsShort",
    href: "/big-wins",
  },
  {
    key: "announcements",
    labelKey: "lobby.nav.announce",
    shortKey: "lobby.nav.announceShort",
    href: "/announcements",
  },
  {
    key: "wallet",
    labelKey: "lobby.nav.wallet",
    shortKey: "lobby.nav.walletShort",
    href: "/wallet",
  },
  {
    key: "deposit",
    labelKey: "lobby.nav.deposit",
    shortKey: "lobby.nav.depositShort",
    href: "/deposit",
  },
];

export function LobbyHeader({
  active = "games",
  balanceUsd = "0",
  bonusUsd = "0",
  mmkPerUsd = "4500",
  tone = "light",
}: LobbyHeaderProps) {
  const t = useT();
  const balanceMmk = formatMmk(balanceUsd, mmkPerUsd);
  const bonusMmk = formatMmk(bonusUsd, mmkPerUsd);
  const dark = tone === "dark";

  return (
    <header
      className={`w-full border-b backdrop-blur ${
        dark
          ? "border-[#d4af37]/25 bg-black/80 shadow-[0_2px_24px_rgba(0,0,0,0.45)]"
          : "border-[#e7cf8f] bg-white/90 shadow-[0_2px_18px_rgba(138,100,16,0.07)]"
      }`}
    >
      <div className="mx-auto grid h-[84px] w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-2 sm:h-[96px] sm:gap-3 sm:px-3 lg:px-5">
        <Link
          href="/games"
          className="flex min-w-0 items-center justify-self-start gap-2 sm:gap-2.5"
        >
          <Image
            src="/brand/sd-logo-gold.png"
            alt="Shwe Dunn"
            width={72}
            height={72}
            className="h-[48px] w-[48px] object-contain sm:h-[60px] sm:w-[60px]"
            priority
          />
          <p
            className={`hidden font-[family-name:var(--font-cinzel)] text-[1.2rem] font-semibold tracking-[0.1em] 2xl:block 2xl:text-[1.55rem] ${
              dark ? "text-[#e8c547]" : "text-[#2b1d08]"
            }`}
          >
            SHWE DUNN
          </p>
        </Link>

        <nav aria-label="Main" className="hidden justify-self-center md:block">
          <div
            className={`flex max-w-full flex-nowrap items-center justify-center gap-0.5 overflow-x-auto rounded-full border p-1 [scrollbar-width:none] lg:gap-1 lg:p-1.5 [&::-webkit-scrollbar]:hidden ${
              dark
                ? "border-[#d4af37]/30 bg-[#141414]/90"
                : "border-[#f0e2bc] bg-[#fffaf0]/80"
            }`}
          >
            {NAV.map((item) => {
              const isActive = item.key === active;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2 py-1.5 text-[0.78rem] font-semibold leading-tight tracking-normal transition lg:px-2.5 lg:py-1.5 lg:text-[0.88rem] xl:px-3 xl:text-[0.92rem] ${
                    isActive
                      ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_12px_rgba(196,154,42,0.35)]"
                      : dark
                        ? "text-[#c4b48a] hover:bg-[#d4af37]/15 hover:text-[#e8c547]"
                        : "text-[#6f6046] hover:bg-[#f7ead0] hover:text-[#8a6410]"
                  }`}
                >
                  <span className="xl:hidden">{t(item.shortKey)}</span>
                  <span className="hidden xl:inline">{t(item.labelKey)}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="flex shrink-0 items-center justify-self-end gap-1 sm:gap-1.5">
          <div className="min-w-0 rounded-lg border border-[#b8922a]/50 bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-2 py-0.5 text-center leading-none shadow-[0_3px_10px_rgba(196,154,42,0.25)] sm:px-2.5">
            <p className="text-[0.48rem] font-bold uppercase tracking-[0.1em] text-[#3a2a0c]/70">
              {t("profile.balance")}
            </p>
            <p className="text-[0.68rem] font-extrabold tabular-nums tracking-wide text-[#1a1205]">
              {balanceMmk} MMK
            </p>
            <p className="mt-px text-[0.48rem] font-bold uppercase tracking-[0.1em] text-[#3a2a0c]/70">
              {t("profile.bonus")}
            </p>
            <p className="text-[0.68rem] font-extrabold tabular-nums tracking-wide text-[#1a1205]">
              {bonusMmk} MMK
            </p>
          </div>

          <Link
            href="/profile"
            aria-current={active === "profile" ? "page" : undefined}
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-1.5 text-[0.7rem] font-semibold tracking-normal transition sm:px-2.5 sm:py-2 sm:text-[0.75rem] ${
              active === "profile"
                ? dark
                  ? "border-[#c49a2a] bg-[#d4af37]/20 text-[#e8c547]"
                  : "border-[#c49a2a] bg-[#f7ead0] text-[#2b1d08]"
                : dark
                  ? "border-[#d4af37]/40 bg-[#141414] text-[#e8c547] hover:border-[#d4af37] hover:bg-[#1a160c]"
                  : "border-[#d9b64f] bg-white text-[#8a6410] hover:border-[#c49a2a] hover:bg-[#fdf3d7]"
            }`}
          >
            <ProfileIcon />
            <span className="hidden lg:inline">{t("lobby.nav.profile")}</span>
          </Link>
        </div>
      </div>

      <nav
        aria-label="Mobile"
        className={`flex gap-1.5 overflow-x-auto px-3 py-2 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden ${
          dark ? "border-t border-[#d4af37]/20" : "border-t border-[#f0e2bc]"
        }`}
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
                  : dark
                    ? "border border-[#d4af37]/30 bg-[#141414] text-[#c4b48a]"
                    : "border border-[#f0e2bc] bg-white/70 text-[#6f6046]"
              }`}
            >
              {t(item.shortKey)}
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
