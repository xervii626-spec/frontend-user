"use client";

import Link from "next/link";
import { SdLogo } from "../brand/SdLogo";
import { LanguageSwitcher } from "@/components/locale/LanguageSwitcher";
import { useT } from "@/hooks/useT";
import type { MessageKey } from "@/i18n/messages";

const NAV: { key: MessageKey; href: string; active?: boolean }[] = [
  { key: "nav.home", href: "/login", active: true },
  { key: "nav.casino", href: "#" },
  { key: "nav.liveCasino", href: "#" },
  { key: "nav.slots", href: "#" },
  { key: "nav.promotions", href: "#" },
  { key: "nav.vip", href: "#" },
  { key: "nav.about", href: "#" },
];

type Props = {
  tone?: "light" | "dark";
};

export function SiteHeader({ tone = "dark" }: Props) {
  const t = useT();
  const dark = tone === "dark";

  return (
    <header
      className={`relative z-20 ${
        dark
          ? "bg-gradient-to-b from-black/55 to-transparent"
          : "bg-gradient-to-b from-white/70 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[92px] max-w-[1440px] items-center justify-between gap-8 px-6 md:px-12">
        <Link href="/login" className="shrink-0">
          <SdLogo
            size={72}
            showWordmark
            wordmarkSize="lg"
            tone={dark ? "dark" : "light"}
          />
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="hidden items-center gap-7 xl:gap-9 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                data-active={item.active ? "true" : "false"}
                className={dark ? "sd-nav-link-dark" : "sd-nav-link"}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher tone={dark ? "dark" : "light"} />
        </div>
      </div>
    </header>
  );
}
