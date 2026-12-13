"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { LOCALES, localeMeta, type Locale } from "@/lib/locale";
import { useT } from "@/hooks/useT";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setLocale } from "@/store/features/locale/localeSlice";

type Props = {
  /** Light login header vs dark/gold lobby profile */
  tone?: "light" | "dark";
  className?: string;
};

export function LanguageSwitcher({ tone = "light", className = "" }: Props) {
  const t = useT();
  const dispatch = useAppDispatch();
  const locale = useAppSelector((s) => s.locale.locale);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = localeMeta(locale);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pick(next: Locale) {
    dispatch(setLocale(next));
    setOpen(false);
  }

  const btn =
    tone === "dark"
      ? "border-[#d4af37]/45 bg-black/35 text-[#e8c547] hover:border-[#d4af37] hover:bg-black/50"
      : "border-[#d4af37]/55 bg-white/85 text-[#2b1d08] hover:border-[#c49a2a] hover:bg-white";

  const menu =
    tone === "dark"
      ? "border-[#d4af37]/35 bg-[#0a1612] text-[#f5efe0]"
      : "border-[#e7cf8f] bg-white text-[#2b1d08]";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.06em] shadow-sm transition sm:px-3 sm:py-2 sm:text-[0.78rem] ${btn}`}
      >
        <Image
          src={current.flagSrc}
          alt=""
          width={22}
          height={14}
          className="h-3.5 w-[22px] rounded-[2px] object-cover"
        />
        <span>{current.short}</span>
        <svg
          viewBox="0 0 12 12"
          className={`h-3 w-3 opacity-70 transition ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path
            d="M2.5 4.5 6 8l3.5-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={t("lang.label")}
          className={`absolute right-0 z-50 mt-1.5 min-w-[10.5rem] overflow-hidden rounded-xl border py-1 shadow-lg ${menu}`}
        >
          {LOCALES.map((item) => {
            const active = item.id === locale;
            return (
              <li key={item.id} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => pick(item.id)}
                  className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition ${
                    active
                      ? tone === "dark"
                        ? "bg-[#d4af37]/18 text-[#e8c547]"
                        : "bg-[#fdf3d7] text-[#8a6410]"
                      : tone === "dark"
                        ? "hover:bg-white/5"
                        : "hover:bg-[#faf6ea]"
                  }`}
                >
                  <Image
                    src={item.flagSrc}
                    alt=""
                    width={24}
                    height={16}
                    className="h-4 w-6 rounded-[2px] object-cover"
                  />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
