"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { baseApi } from "@/store/api/baseApi";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useGetAnnouncementInboxQuery,
  useMarkAnnouncementReadMutation,
  type InboxAnnouncement,
} from "@/store/api/announcementsApi";

/**
 * Drop-down toast when a NEW announcement lands in the inbox.
 * Announcements arrive by in-app refetch only (mount / window focus /
 * mutations) — no polling. First load sets the baseline silently so
 * old announcements never toast; only ones arriving afterwards do.
 * Animation: slow drop-in (700ms) → hold 3s → slow rise out (700ms).
 */
export function AnnouncementToast() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const accessToken = useAppSelector((s) => s.auth.accessToken);
  const playerId = useAppSelector((s) => s.auth.player?.id ?? null);

  const { data } = useGetAnnouncementInboxQuery(
    { limit: 10 },
    { skip: !accessToken },
  );
  const [markRead] = useMarkAnnouncementReadMutation();

  const seenRef = useRef<Set<number>>(new Set());
  const baselinePlayerRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);

  const [toast, setToast] = useState<InboxAnnouncement | null>(null);
  const [show, setShow] = useState(false);

  // In-app refetch trigger: returning to the tab/window refreshes inbox
  useEffect(() => {
    if (!accessToken) return;
    const refresh = () => {
      if (document.visibilityState === "visible") {
        dispatch(baseApi.util.invalidateTags(["Announcements"]));
      }
    };
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [accessToken, dispatch]);

  // Detect announcements that arrive after the baseline
  useEffect(() => {
    if (!data || !playerId) return;

    if (baselinePlayerRef.current !== playerId) {
      // First load for this player — baseline only, never toast old items
      baselinePlayerRef.current = playerId;
      seenRef.current = new Set(data.items.map((i) => i.id));
      return;
    }

    const fresh = data.items.filter((i) => !seenRef.current.has(i.id));
    if (fresh.length === 0) return;
    fresh.forEach((i) => seenRef.current.add(i.id));

    // Already reading announcements — no toast needed
    if (pathname === "/announcements") return;

    setToast(fresh[0]);
  }, [data, playerId, pathname]);

  // Drop in slowly, hold 3s, rise out slowly
  useEffect(() => {
    if (!toast) return;
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];

    const raf = window.requestAnimationFrame(() => setShow(true));
    timersRef.current.push(
      window.setTimeout(() => setShow(false), 700 + 3000),
      window.setTimeout(() => setToast(null), 700 + 3000 + 700),
    );
    return () => {
      window.cancelAnimationFrame(raf);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, [toast]);

  function dismiss() {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    setShow(false);
    window.setTimeout(() => setToast(null), 700);
  }

  function onOpen() {
    if (toast) void markRead(toast.announcementId);
    dismiss();
    router.push("/announcements");
  }

  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[90] flex justify-center px-3 sm:top-4">
      <div
        role="button"
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter") onOpen();
        }}
        className={`pointer-events-auto w-full max-w-[430px] cursor-pointer overflow-hidden rounded-2xl border border-[#d9b64f] bg-white text-left shadow-[0_20px_50px_rgba(43,29,8,0.35)] transition-all duration-700 ease-out ${
          show
            ? "translate-y-0 opacity-100"
            : "-translate-y-[130%] opacity-0"
        }`}
      >
        <div
          className="h-1 bg-[linear-gradient(90deg,#c49a2a_0%,#f6e19a_50%,#c49a2a_100%)]"
          aria-hidden
        />
        <div className="flex items-start gap-3 px-4 py-3">
          <Image
            src="/brand/sd-logo-gold.png"
            alt=""
            width={40}
            height={40}
            className="mt-0.5 h-10 w-10 shrink-0 object-contain"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[0.62rem] font-extrabold tracking-[0.2em] text-[#a67c1a]">
              NEW ANNOUNCEMENT
            </p>
            <p className="mt-0.5 truncate text-[0.92rem] font-extrabold text-[#2b1d08]">
              {toast.name}
            </p>
            {toast.description ? (
              <p className="mt-0.5 line-clamp-2 text-[0.8rem] leading-snug text-[#6f6046]">
                {toast.description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e7cf8f] bg-white text-[0.8rem] font-bold text-[#8a6410] transition hover:bg-[#fdf3d7]"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
