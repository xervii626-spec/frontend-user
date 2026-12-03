"use client";

import { useState } from "react";
import {
  useGetAnnouncementInboxQuery,
  useMarkAnnouncementReadMutation,
} from "@/store/api/announcementsApi";

export function AnnouncementBox() {
  const { data, isFetching } = useGetAnnouncementInboxQuery(
    { limit: 5 },
    { pollingInterval: 30_000 },
  );
  const [markRead, { isLoading }] = useMarkAnnouncementReadMutation();
  const [error, setError] = useState<string | null>(null);

  const latest = (data?.items ?? []).find((x) => !x.readAt);
  if (!latest) return null;

  async function onDismiss() {
    setError(null);
    try {
      await markRead(latest!.announcementId).unwrap();
    } catch {
      setError("Could not mark as read");
    }
  }

  return (
    <div className="mb-4 overflow-hidden rounded-2xl border border-[#e7cf8f] bg-white/95 px-4 py-3.5 shadow-[0_8px_26px_rgba(138,100,16,0.10)] sm:px-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-[#a67c1a]">
            ANNOUNCEMENT
            {(data?.unreadCount ?? 0) > 0
              ? ` · ${data!.unreadCount} NEW`
              : ""}
            {isFetching ? " · …" : ""}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#2b1d08]">
            {latest.name}
          </p>
          <p className="mt-0.5 text-[0.82rem] text-[#6f6046]">
            {latest.description}
          </p>
          {error ? (
            <p className="mt-1 text-[0.75rem] text-[#b42318]">{error}</p>
          ) : null}
        </div>

        {!latest.readAt ? (
          <button
            type="button"
            disabled={isLoading}
            onClick={onDismiss}
            className="shrink-0 rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-5 py-2.5 text-sm font-extrabold tracking-[0.12em] text-[#2b1d08] shadow-[0_4px_14px_rgba(196,154,42,0.35)] disabled:opacity-45"
          >
            {isLoading ? "…" : "GOT IT"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
