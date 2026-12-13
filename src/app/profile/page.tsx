"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LobbyHeader } from "@/components/lobby/LobbyHeader";
import { LanguageSwitcher } from "@/components/locale/LanguageSwitcher";
import { useLobbyLogout } from "@/hooks/useLobbyLogout";
import { formatMmk } from "@/lib/money-format";
import {
  useChangePasswordMutation,
  useMeQuery,
} from "@/store/api/authApi";
import { useGetRateQuery } from "@/store/api/paymentsApi";
import { useAppSelector } from "@/store/hooks";
import { useT } from "@/hooks/useT";

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfileView />
    </AuthGuard>
  );
}

function ProfileView() {
  const t = useT();
  const onLogout = useLobbyLogout();
  const stored = useAppSelector((s) => s.auth.player);
  const { data: me, isLoading } = useMeQuery();
  const { data: rateData } = useGetRateQuery();
  const [changePassword, { isLoading: savingPassword }] =
    useChangePasswordMutation();

  const [editingPassword, setEditingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState<string | null>(null);

  const player = me?.player ?? stored;
  const mmkPerUsd = rateData?.mmkPerUsd ?? "4500";
  const real = me?.balance?.realBalance ?? "0";
  const bonus = me?.balance?.bonusMoney ?? "0";
  const total = me?.balance?.totalBalance ?? real;

  function startEdit() {
    setEditingPassword(true);
    setNewPassword("");
    setPwError(null);
    setPwSuccess(null);
  }

  function cancelEdit() {
    setEditingPassword(false);
    setNewPassword("");
    setPwError(null);
  }

  async function onSavePassword() {
    setPwError(null);
    setPwSuccess(null);
    if (newPassword.length < 6) {
      setPwError(t("profile.pwMin"));
      return;
    }
    try {
      await changePassword({ newPassword }).unwrap();
      cancelEdit();
      setPwSuccess(t("profile.pwOk"));
    } catch (err) {
      setPwError(extractError(err, t("profile.pwFail")));
    }
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col text-[#2b1d08]">
      {/* Pearl silk + gold background (same as home) */}
      <div aria-hidden className="fixed inset-0 z-0 bg-[#fdf8ec]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/login-bg-white-gold.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col">
      <LobbyHeader
        active="profile"
        balanceUsd={real}
        mmkPerUsd={mmkPerUsd}
      />

      <main className="flex flex-1 items-center justify-center px-3 py-8 sm:px-4 lg:px-5">
        <div className="w-full max-w-md">
          <div className="mb-5 flex flex-col items-center text-center">
            <Image
              src="/brand/sd-logo-gold.png"
              alt="Shwe Dunn"
              width={84}
              height={84}
              className="h-[84px] w-[84px] object-contain"
            />
            <p className="mt-2 font-[family-name:var(--font-cinzel)] text-[1.45rem] font-semibold tracking-[0.16em] text-[#2b1d08]">
              SHWE DUNN
            </p>
            <p className="mt-1 truncate text-[0.95rem] font-semibold text-[#a67c1a]">
              @{player?.username ?? "—"}
            </p>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-[#e7cf8f] bg-white/95 shadow-[0_14px_40px_rgba(138,100,16,0.16)]">
            <div className="flex items-center justify-between gap-3 border-b border-[#f0e2bc] px-5 py-3 sm:px-6">
              <p className="text-sm font-bold text-[#2b1d08]">{t("profile.account")}</p>
              <div className="flex items-center gap-2">
                <LanguageSwitcher tone="light" />
                {!editingPassword ? (
                  <button
                    type="button"
                    onClick={startEdit}
                    className="rounded-full border border-[#d9b64f] bg-white px-3.5 py-1 text-[0.75rem] font-bold text-[#8a6410] transition hover:border-[#c49a2a] hover:bg-[#fdf3d7]"
                  >
                    {t("profile.edit")}
                  </button>
                ) : null}
              </div>
            </div>

            <dl className="divide-y divide-[#f5ead2]">
              <Row
                label={t("profile.username")}
                value={player?.username ?? "—"}
                loading={isLoading}
              />
              <Row
                label={t("profile.balance")}
                value={`${formatMmk(real, mmkPerUsd)} MMK`}
                loading={isLoading}
                gold
              />
              <Row
                label={t("profile.bonus")}
                value={`${formatMmk(bonus, mmkPerUsd)} MMK`}
                loading={isLoading}
                gold
              />
              <Row
                label={t("profile.total")}
                value={`${formatMmk(total, mmkPerUsd)} MMK`}
                loading={isLoading}
                gold
              />
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
                <dt className="shrink-0 text-sm font-semibold tracking-[0.04em] text-[#4a3f2a]">
                  {t("profile.password")}
                </dt>
                <dd className="min-w-0 flex-1 text-right">
                  {editingPassword ? (
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder={t("profile.newPasswordPh")}
                      autoComplete="new-password"
                      disabled={savingPassword}
                      className="ml-auto block w-full max-w-[14rem] rounded-lg border border-[#e7cf8f] bg-white px-3 py-2 text-left text-sm text-[#2b1d08] outline-none placeholder:text-[#b3a582] focus:border-[#c49a2a] disabled:opacity-60"
                    />
                  ) : (
                    <span className="text-sm font-semibold tracking-[0.2em] text-[#2b1d08] sm:text-base">
                      ••••••••
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            {editingPassword ? (
              <div className="border-t border-[#f0e2bc] px-5 py-4 sm:px-6">
                {pwError ? (
                  <p className="mb-3 text-sm text-[#b42318]">{pwError}</p>
                ) : null}
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={cancelEdit}
                    disabled={savingPassword}
                    className="flex-1 rounded-xl border border-[#d9b64f] bg-white px-3 py-2.5 text-sm font-semibold text-[#8a6410] transition hover:border-[#c49a2a] hover:bg-[#fdf3d7] disabled:opacity-60"
                  >
                    {t("profile.cancel")}
                  </button>
                  <button
                    type="button"
                    onClick={() => void onSavePassword()}
                    disabled={savingPassword}
                    className="flex-[1.2] rounded-xl bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-3 py-2.5 text-sm font-extrabold text-[#2b1d08] shadow-[0_4px_14px_rgba(196,154,42,0.35)] transition hover:brightness-105 disabled:opacity-60 disabled:shadow-none"
                  >
                    {savingPassword ? t("profile.saving") : t("profile.save")}
                  </button>
                </div>
              </div>
            ) : null}

            {pwSuccess ? (
              <p className="border-t border-[#f0e2bc] px-5 py-3 text-sm font-semibold text-[#1f9d55] sm:px-6">
                {pwSuccess}
              </p>
            ) : null}
          </div>

          <div className="mt-5 flex gap-3">
            <Link
              href="/wallet"
              className="flex-1 rounded-xl border border-[#d9b64f] bg-white px-4 py-3.5 text-center text-sm font-bold tracking-[0.06em] text-[#2b1d08] shadow-[0_4px_14px_rgba(138,100,16,0.12)] transition hover:border-[#c49a2a] hover:bg-[#fdf3d7] sm:text-base"
            >
              {t("profile.openWallet")}
            </Link>
            <button
              type="button"
              onClick={() => void onLogout()}
              className="flex-1 rounded-xl border border-[#e5a3a3] bg-[#fdf0ef] px-4 py-3.5 text-sm font-semibold tracking-[0.06em] text-[#b42318] transition hover:bg-[#fbe3e1] sm:text-base"
            >
              {t("profile.signOut")}
            </button>
          </div>
        </div>
      </main>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  loading,
  gold = false,
}: {
  label: string;
  value: string;
  loading?: boolean;
  gold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
      <dt className="shrink-0 text-sm font-semibold tracking-[0.04em] text-[#4a3f2a]">{label}</dt>
      <dd
        className={`truncate text-right text-sm tabular-nums sm:text-base ${
          gold
            ? "font-bold text-[#a67c1a]"
            : "font-semibold text-[#2b1d08]"
        }`}
      >
        {loading ? "…" : value}
      </dd>
    </div>
  );
}

function extractError(err: unknown, fallback: string): string {
  if (err && typeof err === "object" && "data" in err) {
    const data = (err as { data?: { message?: unknown } }).data;
    if (Array.isArray(data?.message)) return data.message.join(", ");
    if (typeof data?.message === "string" && data.message.trim()) {
      return data.message;
    }
  }
  return fallback;
}
