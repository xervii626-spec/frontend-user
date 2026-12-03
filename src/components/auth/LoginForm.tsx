"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLoginMutation } from "@/store/api/authApi";
import { useGetPublicSettingsQuery } from "@/store/api/settingsApi";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials } from "@/store/features/auth/authSlice";
import { saveAuthSession } from "@/lib/auth-storage";
import { saveDailyLoginPrompt } from "@/lib/daily-login-prompt";
import { SdLogo } from "@/components/brand/SdLogo";

function parseApiError(err: unknown): string {
  if (!err || typeof err !== "object") return "Login failed. Please try again.";
  const e = err as {
    status?: number | string;
    data?: { message?: string | string[] };
    error?: string;
  };
  const msg = e.data?.message;
  if (Array.isArray(msg)) return msg.join(", ");
  if (typeof msg === "string") return msg;
  if (e.status === "FETCH_ERROR") {
    return "Cannot reach API. Is the backend running on port 5000?";
  }
  return "Invalid username or password";
}

export function LoginForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const { data: publicSettings } = useGetPublicSettingsQuery();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const registerUrl = publicSettings?.telegramRegisterUrl?.trim() || "";

  function onRegisterClick() {
    if (!registerUrl) return;
    window.open(registerUrl, "_blank", "noopener,noreferrer");
  }

  const canSubmit = useMemo(
    () => username.trim().length >= 3 && password.length >= 6 && !isLoading,
    [username, password, isLoading],
  );

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!canSubmit) return;

    try {
      const res = await login({
        username: username.trim(),
        password,
      }).unwrap();

      const player = {
        id: res.player.id,
        username: res.player.username,
        nickname: res.player.nickname,
        currency: res.player.currency,
        country: res.player.country ?? null,
        isBlocked: res.player.isBlocked,
      };

      if (!res.refreshToken) {
        setError("Login response missing refresh token. Update the API.");
        return;
      }
      dispatch(
        setCredentials({
          accessToken: res.accessToken,
          refreshToken: res.refreshToken,
          player,
          remember,
        }),
      );
      saveAuthSession({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
        player,
        remember,
      });
      saveDailyLoginPrompt(res.dailyLogin);

      router.replace("/games");
    } catch (err) {
      setError(parseApiError(err));
    }
  }

  return (
    <div className="sd-login-card sd-animate-in-delay relative w-full max-w-[460px] rounded-[20px] border border-[#e7cf8f] bg-white/90 px-6 py-6 backdrop-blur-[10px] md:px-7 md:py-7">
      <div className="mb-5 text-center">
        <SdLogo size={96} className="mx-auto mb-3 justify-center" />
        <h2 className="font-[family-name:var(--font-cinzel)] text-[1.5rem] font-semibold tracking-[0.16em] text-[#2b1d08] md:text-[1.6rem]">
          WELCOME BACK
        </h2>
        <p className="mt-1.5 text-[0.85rem] text-[#6f6046]">
          Sign in to continue your winning journey.
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-[#e5a3a3] bg-[#fdf0ef] px-3 py-2.5 text-center text-sm text-[#b42318]"
        >
          {error}
        </div>
      ) : null}

      <form className="space-y-3.5" onSubmit={onSubmit}>
        <label className="block">
          <span className="mb-1.5 block text-[0.65rem] font-semibold tracking-[0.18em] text-[#a67c1a]">
            USERNAME
          </span>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#a67c1a]">
              <UserIcon />
            </span>
            <input
              type="text"
              name="username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              disabled={isLoading}
              className="sd-input w-full rounded-xl border border-[#e7cf8f] bg-white py-[0.7rem] pl-10 pr-3 text-sm text-[#2b1d08] placeholder:text-[#b3a582] disabled:opacity-60"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[0.65rem] font-semibold tracking-[0.18em] text-[#a67c1a]">
            PASSWORD
          </span>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#a67c1a]">
              <LockIcon />
            </span>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              disabled={isLoading}
              className="sd-input w-full rounded-xl border border-[#e7cf8f] bg-white py-[0.7rem] pl-10 pr-10 text-sm text-[#2b1d08] placeholder:text-[#b3a582] disabled:opacity-60"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a67c1a]"
            >
              <EyeIcon open={showPassword} />
            </button>
          </div>
        </label>

        <div className="flex items-center justify-between gap-3 pt-0.5 text-[0.8rem]">
          <label className="inline-flex cursor-pointer items-center gap-2 text-[#6f6046]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="size-3.5 rounded-sm accent-[#c49a2a]"
            />
            Remember me
          </label>
          <span className="text-[0.75rem] text-[#9a8a68]">
            Contact support to reset password
          </span>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="sd-gold-btn mt-0.5 flex w-full items-center justify-center gap-2 rounded-full py-3 text-[0.82rem] font-extrabold tracking-[0.18em] text-[#2b1d08] disabled:cursor-not-allowed disabled:opacity-55"
        >
          {isLoading ? "SIGNING IN…" : "SIGN IN"}
          {!isLoading ? (
            <span aria-hidden className="text-base font-bold">
              →
            </span>
          ) : null}
        </button>
      </form>

      {registerUrl ? (
        <p className="mt-5 text-center text-[0.85rem] text-[#6f6046]">
          New to Shwe Dunn?{" "}
          <button
            type="button"
            onClick={onRegisterClick}
            className="inline-flex min-h-11 items-center font-semibold text-[#a67c1a] underline-offset-2 hover:underline"
          >
            Register via Telegram →
          </button>
        </p>
      ) : (
        <p className="mt-5 text-center text-[0.8rem] text-[#9a8a68]">
          Ask your agent for a register link.
        </p>
      )}
    </div>
  );
}

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function EyeIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" />
      <path d="M4 4l16 16" />
    </svg>
  );
}
