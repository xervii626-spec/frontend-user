"use client";

import { useT } from "@/hooks/useT";
import type { MessageKey } from "@/i18n/messages";

const TRUST: {
  titleKey: MessageKey;
  descKey: MessageKey;
  icon: "shield" | "trophy" | "medal" | "headset";
}[] = [
  {
    titleKey: "login.trust.secure",
    descKey: "login.trust.secureDesc",
    icon: "shield",
  },
  {
    titleKey: "login.trust.payouts",
    descKey: "login.trust.payoutsDesc",
    icon: "trophy",
  },
  {
    titleKey: "login.trust.licensed",
    descKey: "login.trust.licensedDesc",
    icon: "medal",
  },
  {
    titleKey: "login.trust.support",
    descKey: "login.trust.supportDesc",
    icon: "headset",
  },
];

export function LoginHero() {
  const t = useT();

  return (
    <div className="sd-animate-in flex w-full max-w-[640px] flex-col items-start">
      <h1 className="font-[family-name:var(--font-cinzel)] text-[2.6rem] font-semibold leading-none tracking-[0.12em] text-[#e8c547] md:text-[3.35rem] lg:text-[3.6rem]">
        SHWE DUNN
      </h1>
      <p className="mt-2 font-[family-name:var(--font-cinzel)] text-[0.95rem] font-medium tracking-[0.42em] text-[#a67c1a] md:text-[1.05rem]">
        {t("login.brandSub")}
      </p>

      <div className="my-5 flex w-full max-w-[420px] items-center gap-3 text-[#c49a2a]">
        <span className="h-px flex-1 bg-gradient-to-r from-[#d4af37]/15 via-[#d4af37]/90 to-[#d4af37]/55" />
        <span
          className="inline-block size-2.5 rotate-45 bg-[#c49a2a] shadow-[0_0_10px_rgba(196,154,42,0.45)]"
          aria-hidden
        />
        <span className="h-px flex-1 bg-gradient-to-l from-[#d4af37]/15 via-[#d4af37]/90 to-[#d4af37]/55" />
      </div>

      <p className="font-[family-name:var(--font-cinzel)] text-[1.85rem] font-semibold leading-tight md:text-[2.25rem]">
        <span className="text-[#f5efe0]">{t("login.playAt")} </span>
        <span className="bg-[linear-gradient(180deg,#f6e19a_0%,#d4af37_55%,#a67c1a_100%)] bg-clip-text text-transparent">
          Shwe Dunn
        </span>
      </p>

      <p className="mt-3 max-w-lg text-[1.02rem] leading-relaxed text-[#9a8a68]">
        {t("login.tagline")}
        <br className="hidden sm:block" />
        {t("login.tagline2")}
      </p>

      <div className="mt-10 grid w-full max-w-[760px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
        {TRUST.map((item, i) => (
          <div
            key={item.titleKey}
            className={`flex items-start gap-3 lg:px-2 ${
              i > 0 ? "lg:border-l lg:border-[#d4af37]/35" : ""
            }`}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center text-[#e8c547] sm:h-14 sm:w-14">
              <TrustIcon name={item.icon} />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-[0.78rem] font-bold leading-[1.55] tracking-[0.02em] text-[#f5efe0]">
                {t(item.titleKey)}
              </p>
              <p className="mt-1.5 text-[0.72rem] leading-[1.6] text-[#9a8a68]">
                {t(item.descKey)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrustIcon({ name }: { name: (typeof TRUST)[number]["icon"] }) {
  const common = {
    width: 48,
    height: 48,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "shield") {
    return (
      <svg {...common} aria-hidden>
        <path d="M12 2.5 20 5.8v6.2c0 5.4-3.5 9.2-8 10.3-4.5-1.1-8-4.9-8-10.3V5.8L12 2.5Z" />
        <path d="m8.5 12 2.4 2.4 4.6-4.8" />
      </svg>
    );
  }
  if (name === "trophy") {
    return (
      <svg {...common} aria-hidden>
        <path d="M8 3.5h8v4a4 4 0 0 1-8 0v-4Z" />
        <path d="M8 5H4.8A2.3 2.3 0 0 0 7 9.2M16 5h3.2A2.3 2.3 0 0 1 17 9.2" />
        <path d="M10 18.5h4M12 11.5v7M9 21.5h6" />
      </svg>
    );
  }
  if (name === "medal") {
    return (
      <svg {...common} aria-hidden>
        <path d="m8.5 2.8 3.5 4.2 3.5-4.2" />
        <circle cx="12" cy="13.2" r="5.2" />
        <path d="M12 11.2v2l1.4 1.4" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden>
      <path d="M4 12.8v-1.3A8.2 8.2 0 0 1 20 11.5v1.3" />
      <path d="M4 12.8a2.3 2.3 0 0 0 2.3 2.3H8v-4.2H6.3A2.3 2.3 0 0 0 4 12.8ZM20 12.8a2.3 2.3 0 0 1-2.3 2.3H16v-4.2h1.7a2.3 2.3 0 0 1 2.3 2.2Z" />
      <path d="M12 18.2v2.5M9.2 20.7h5.6" />
    </svg>
  );
}
