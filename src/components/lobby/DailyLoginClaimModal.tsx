"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  useClaimDailyLoginMutation,
  useGetDailyLoginQuery,
  type DailyLoginStatus,
} from "@/store/api/bonusApi";
import {
  clearDailyLoginPrompt,
  dismissClaimDate,
  readDailyLoginPrompt,
  readDismissedClaimDate,
  type DailyLoginPrompt,
} from "@/lib/daily-login-prompt";

function toPrompt(status: DailyLoginStatus): DailyLoginPrompt {
  return {
    show: true,
    status: {
      canClaim: status.canClaim,
      amountMmk: status.amountMmk,
      claimDate: status.claimDate,
      timezone: status.timezone,
      playOnly: status.playOnly,
    },
  };
}

/**
 * On reaching home, check the server first: if today's daily login
 * is not claimed yet, offer the claim. Falls back to the login-response
 * prompt while the check is in flight / if it fails.
 */
export function DailyLoginClaimModal() {
  const [prompt, setPrompt] = useState<DailyLoginPrompt | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [claim, { isLoading }] = useClaimDailyLoginMutation();
  const { data: status } = useGetDailyLoginQuery();

  // Instant fallback from the login response (if any)
  useEffect(() => {
    const p = readDailyLoginPrompt();
    if (p?.show && p.status.canClaim) setPrompt(p);
  }, []);

  // Server check is the source of truth once it lands
  useEffect(() => {
    if (!status || done) return;
    if (status.canClaim) {
      if (readDismissedClaimDate() !== status.claimDate) {
        setPrompt(toPrompt(status));
      }
    } else {
      // Already claimed today — never show
      clearDailyLoginPrompt();
      setPrompt(null);
    }
  }, [status, done]);

  if (!prompt) return null;

  async function onClaim() {
    setError(null);
    try {
      const res = await claim().unwrap();
      setDone(`Claimed ${Number(res.amountMmk).toLocaleString("en-US", { maximumFractionDigits: 0 })} MMK`);
      clearDailyLoginPrompt();
    } catch (err) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string | string[] } }).data?.message
          : null;
      setError(
        Array.isArray(msg)
          ? msg.join(", ")
          : typeof msg === "string"
            ? msg
            : "Could not claim",
      );
    }
  }

  function onClose() {
    // Don't offer again for this claimDate (next Yangon day it re-checks)
    dismissClaimDate(prompt?.status.claimDate ?? status?.claimDate);
    clearDailyLoginPrompt();
    setPrompt(null);
    setDone(null);
  }

  const amountLabel = Number(prompt.status.amountMmk).toLocaleString("en-US", {
    maximumFractionDigits: 0,
  });

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(43,29,8,0.5)] p-4 backdrop-blur-[3px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="daily-login-title"
        className="relative w-full max-w-[400px] pt-11"
      >
        {/* Logo medallion overlapping the card */}
        <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2">
          <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full border-2 border-[#d9b64f] bg-white shadow-[0_10px_28px_rgba(138,100,16,0.35)]">
            <Image
              src="/brand/sd-logo-gold.png"
              alt="Shwe Dunn"
              width={62}
              height={62}
              className="object-contain"
              priority
            />
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[22px] border border-[#e7cf8f] bg-[linear-gradient(180deg,#ffffff_0%,#fffaf0_100%)] shadow-[0_28px_90px_rgba(43,29,8,0.35)]">
          {/* Gold ribbon */}
          <div
            className="h-1.5 bg-[linear-gradient(90deg,#c49a2a_0%,#f6e19a_50%,#c49a2a_100%)]"
            aria-hidden
          />

          <div className="flex flex-col items-center px-6 pb-5 pt-12 text-center">
            <p
              id="daily-login-title"
              className="font-[family-name:var(--font-cinzel)] text-[0.85rem] font-semibold tracking-[0.24em] text-[#a67c1a]"
            >
              DAILY LOGIN BONUS
            </p>

            {/* Ornament divider */}
            <div className="mt-3 flex w-44 items-center gap-2.5" aria-hidden>
              <span className="h-px flex-1 bg-[linear-gradient(90deg,transparent,#d9b64f)]" />
              <span className="inline-block size-1.5 rotate-45 bg-[#c49a2a]" />
              <span className="h-px flex-1 bg-[linear-gradient(90deg,#d9b64f,transparent)]" />
            </div>

            {done ? (
              <>
                <span className="mt-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#1f9d55]/40 bg-[#eefaf2]">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1f9d55"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="m4.5 12.5 5 5 10-11" />
                  </svg>
                </span>
                <p className="mt-4 text-[1.15rem] font-bold text-[#157347]">
                  {done}
                </p>
                <p className="mt-1.5 text-[0.8rem] text-[#6f6046]">
                  Added to your play bonus balance.
                </p>
              </>
            ) : (
              <>
                <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#d9b64f] bg-[#fdf3d7] px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#8a6410]">
                  TODAY&apos;S REWARD
                </span>
                <p className="mt-3 font-[family-name:var(--font-cinzel)] text-[2.7rem] font-bold leading-none tracking-wide sm:text-[2.95rem]">
                  <span className="bg-[linear-gradient(180deg,#d9a92c_0%,#b8860b_55%,#8a6410_100%)] bg-clip-text text-transparent">
                    {amountLabel}
                  </span>
                  <span className="ml-2 text-[1.05rem] tracking-[0.16em] text-[#a67c1a]">
                    MMK
                  </span>
                </p>

                <div className="mt-5 flex items-center gap-2">
                  <span className="rounded-full bg-[#fff3d6] px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-[#8a6410]">
                    BET ONLY
                  </span>
                  <span className="rounded-full bg-[#fff3d6] px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-[#8a6410]">
                    INSTANT CREDIT
                  </span>
                  <span className="rounded-full bg-[#fff3d6] px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-[#8a6410]">
                    EVERY DAY
                  </span>
                </div>

                <p className="mt-4 text-[0.72rem] tracking-wide text-[#9a8a68]">
                  Play-only bonus · cannot withdraw · resets daily (
                  {prompt.status.timezone})
                </p>
              </>
            )}

            {error ? (
              <p className="mt-3 rounded-xl border border-[#e5a3a3] bg-[#fdf0ef] px-3 py-2 text-sm text-[#b42318]">
                {error}
              </p>
            ) : null}
          </div>

          <div className="flex gap-2.5 border-t border-[#f0e2bc] bg-white/70 px-5 py-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-[#d9b64f] bg-white px-4 py-3 text-sm font-semibold tracking-[0.14em] text-[#8a6410] transition hover:border-[#c49a2a] hover:bg-[#fdf3d7]"
            >
              {done ? "CLOSE" : "LATER"}
            </button>
            {!done ? (
              <button
                type="button"
                disabled={isLoading}
                onClick={onClaim}
                className="flex-[1.4] rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-4 py-3 text-sm font-extrabold tracking-[0.18em] text-[#2b1d08] shadow-[0_10px_28px_rgba(196,154,42,0.40)] transition hover:brightness-105 disabled:opacity-50 disabled:shadow-none"
              >
                {isLoading ? "CLAIMING…" : "CLAIM NOW"}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
