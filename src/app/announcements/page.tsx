"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LobbyHeader } from "@/components/lobby/LobbyHeader";
import { RowsSkeleton, SkeletonBar } from "@/components/ui/Skeleton";
import { formatPaymentDateTime } from "@/lib/payment-format";
import { useMeQuery } from "@/store/api/authApi";
import { useGetRateQuery } from "@/store/api/paymentsApi";
import {
  useGetAnnouncementInboxQuery,
  useMarkAllAnnouncementsReadMutation,
  useMarkAnnouncementReadMutation,
  type InboxAnnouncement,
} from "@/store/api/announcementsApi";
import {
  useGetNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
  type PlayerNotification,
} from "@/store/api/notificationsApi";
import { useT } from "@/hooks/useT";

export default function AnnouncementsPage() {
  return (
    <AuthGuard>
      <AnnouncementsView />
    </AuthGuard>
  );
}

function AnnouncementsView() {
  const t = useT();
  const router = useRouter();
  const { data: me } = useMeQuery();
  const { data: rateData } = useGetRateQuery();

  const {
    data: inbox,
    isLoading: inboxLoading,
    isFetching: inboxFetching,
    isError: inboxError,
    refetch: refetchInbox,
  } = useGetAnnouncementInboxQuery({ limit: 20 });
  const {
    data: notifData,
    isLoading: notifLoading,
    isFetching: notifFetching,
    isError: notifError,
    refetch: refetchNotifs,
  } = useGetNotificationsQuery({ limit: 20 });

  const [markAnnouncementRead] = useMarkAnnouncementReadMutation();
  const [markAllAnnouncementsRead] = useMarkAllAnnouncementsReadMutation();
  const [markNotificationRead] = useMarkNotificationReadMutation();
  const [markAllNotificationsRead] = useMarkAllNotificationsReadMutation();

  const announcements = inbox?.items ?? [];
  const notifications = notifData?.items ?? [];
  const unreadTotal =
    (inbox?.unreadCount ?? 0) + (notifData?.unreadCount ?? 0);
  const loading =
    (inboxLoading || notifLoading) &&
    announcements.length === 0 &&
    notifications.length === 0;

  function onReadAll() {
    if (unreadTotal === 0) return;
    void markAllAnnouncementsRead();
    void markAllNotificationsRead();
  }

  function onNotificationPress(item: PlayerNotification) {
    if (!item.readAt) void markNotificationRead(item.id);
    if (item.type === "payment") router.push("/wallet");
  }

  function onAnnouncementPress(item: InboxAnnouncement) {
    if (!item.readAt) void markAnnouncementRead(item.announcementId);
  }

  return (
    <div className="relative min-h-screen w-full text-[#2b1d08]">
      {/* Pearl silk + gold background (same as home) */}
      <div aria-hidden className="fixed inset-0 z-0 bg-[#fdf8ec]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/login-bg-white-gold.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10">
        <LobbyHeader
          active="announcements"
          balanceUsd={me?.balance?.realBalance ?? "0"}
          mmkPerUsd={rateData?.mmkPerUsd ?? "4500"}
        />

        <main className="mx-auto w-full max-w-[900px] px-3 pb-6 pt-4 sm:px-4">
          <div className="mb-5 flex flex-col items-center text-center">
            <Image
              src="/brand/sd-logo-gold.png"
              alt="Shwe Dunn"
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
            <h1 className="mt-2 font-[family-name:var(--font-cinzel)] text-[1.7rem] font-semibold tracking-[0.14em] text-[#2b1d08]">
              {t("announce.title")}
            </h1>
            <span
              aria-hidden
              className="mt-2 h-[2px] w-16 rounded-full bg-[linear-gradient(90deg,transparent,#c49a2a,transparent)]"
            />
          </div>

          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-[0.85rem] font-semibold text-[#6f6046]">
              {loading ? (
                t("announce.loading")
              ) : unreadTotal > 0 ? (
                <>
                  <span className="font-extrabold text-[#a67c1a]">
                    {t("announce.new", { count: unreadTotal })}
                  </span>{" "}
                  {t("announce.andNotifs")}
                </>
              ) : (
                t("announce.caughtUp")
              )}
              {inboxFetching || notifFetching ? (
                <span className="ml-2 text-[0.72rem] font-medium text-[#a67c1a]">
                  Updating…
                </span>
              ) : null}
            </p>
            <button
              type="button"
              onClick={onReadAll}
              disabled={unreadTotal === 0}
              className="shrink-0 rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-4 py-2 text-[0.72rem] font-extrabold tracking-[0.12em] text-[#2b1d08] shadow-[0_4px_14px_rgba(196,154,42,0.35)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
            >
              {t("announce.readAll")}
            </button>
          </div>

          {loading ? (
            <div className="flex flex-col gap-2.5">
              <AnnouncementCardSkeleton />
              <AnnouncementCardSkeleton />
              <AnnouncementCardSkeleton />
            </div>
          ) : announcements.length === 0 && notifications.length === 0 ? (
            <EmptyState
              error={inboxError || notifError}
              failTitle={t("announce.loadFail")}
              emptyTitle={t("announce.empty")}
              retryLabel={t("common.retry")}
              onRetry={() => {
                void refetchInbox();
                void refetchNotifs();
              }}
            />
          ) : (
            <>
              <SectionTitle>{t("announce.title")}</SectionTitle>
              {notifications.length === 0 ? (
                <EmptyText>{t("announce.empty")}</EmptyText>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {notifications.map((item) => (
                    <NotificationCard
                      key={item.id}
                      item={item}
                      onPress={() => onNotificationPress(item)}
                    />
                  ))}
                </div>
              )}

              <SectionTitle>ANNOUNCEMENTS</SectionTitle>
              {announcements.length === 0 ? (
                <EmptyText>No announcements yet.</EmptyText>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {announcements.map((item) => (
                    <AnnouncementCard
                      key={item.id}
                      item={item}
                      onPress={() => onAnnouncementPress(item)}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2.5 mt-6 text-[0.72rem] font-extrabold tracking-[0.2em] text-[#a67c1a]">
      {children}
    </h2>
  );
}

function EmptyText({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#e7cf8f] bg-white/70 px-4 py-6 text-center text-sm text-[#9a8a68]">
      {children}
    </div>
  );
}

/** Announcement-card shaped loading placeholder */
function AnnouncementCardSkeleton() {
  return (
    <div className="flex gap-3 rounded-2xl border border-[#e7cf8f] bg-white/95 px-4 py-3.5 shadow-[0_8px_26px_rgba(138,100,16,0.08)]">
      <SkeletonBar className="h-10 w-10 shrink-0 rounded-full" />
      <div className="min-w-0 flex-1 space-y-2 pt-0.5">
        <SkeletonBar className="h-4 w-2/5" />
        <SkeletonBar className="h-3 w-4/5" />
        <SkeletonBar className="h-3 w-3/5" />
      </div>
    </div>
  );
}

/** Designed empty state when there is nothing in the inbox yet */
function EmptyState({
  error,
  failTitle,
  emptyTitle,
  retryLabel,
  onRetry,
}: {
  error?: boolean;
  failTitle: string;
  emptyTitle: string;
  retryLabel: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex flex-col items-center rounded-[22px] border border-[#e7cf8f] bg-white/95 px-6 py-12 text-center shadow-[0_14px_40px_rgba(138,100,16,0.14)]">
      <span className="flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 border-[#d9b64f] bg-[#fffaf0] shadow-[0_8px_22px_rgba(196,154,42,0.25)]">
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#a67c1a"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M6 9.5a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 13.5 6 9.5" />
          <path d="M10 19a2.2 2.2 0 0 0 4 0" />
        </svg>
      </span>

      <p className="mt-5 font-[family-name:var(--font-cinzel)] text-[1.15rem] font-semibold tracking-[0.1em] text-[#2b1d08]">
        {error ? failTitle : emptyTitle}
      </p>
      <p className="mt-2 max-w-sm text-[0.85rem] leading-relaxed text-[#6f6046]">
        {error ? failTitle : emptyTitle}
      </p>

      {error ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-6 py-2.5 text-[0.78rem] font-extrabold tracking-[0.12em] text-[#2b1d08] shadow-[0_4px_14px_rgba(196,154,42,0.35)] transition hover:brightness-105"
        >
          {retryLabel}
        </button>
      ) : (
        <span
          aria-hidden
          className="mt-6 h-[2px] w-16 rounded-full bg-[linear-gradient(90deg,transparent,#c49a2a,transparent)]"
        />
      )}
    </div>
  );
}

function UnreadDot() {
  return (
    <span
      aria-hidden
      className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#c49a2a] shadow-[0_0_8px_rgba(196,154,42,0.7)]"
    />
  );
}

function NotificationCard({
  item,
  onPress,
}: {
  item: PlayerNotification;
  onPress: () => void;
}) {
  const unread = !item.readAt;
  return (
    <button
      type="button"
      onClick={onPress}
      className={`flex w-full gap-3 rounded-2xl border px-4 py-3.5 text-left shadow-[0_8px_26px_rgba(138,100,16,0.08)] transition hover:border-[#c49a2a] ${
        unread
          ? "border-[#d9b64f] bg-[#fffaf0]"
          : "border-[#e7cf8f] bg-white/95"
      }`}
    >
      {unread ? <UnreadDot /> : <span className="w-2.5 shrink-0" aria-hidden />}
      <span className="min-w-0 flex-1">
        <span
          className={`block truncate text-[0.95rem] text-[#2b1d08] ${
            unread ? "font-extrabold" : "font-semibold"
          }`}
        >
          {item.title}
        </span>
        <span className="mt-0.5 block text-[0.85rem] leading-relaxed text-[#6f6046]">
          {item.body}
        </span>
        <span className="mt-1.5 block text-[0.72rem] text-[#9a8a68]">
          {formatPaymentDateTime(item.createdAt)}
          {item.type === "payment" ? " · tap to view wallet" : ""}
        </span>
      </span>
    </button>
  );
}

function AnnouncementCard({
  item,
  onPress,
}: {
  item: InboxAnnouncement;
  onPress: () => void;
}) {
  const unread = !item.readAt;
  return (
    <button
      type="button"
      onClick={onPress}
      className={`flex w-full gap-3 rounded-2xl border px-4 py-3.5 text-left shadow-[0_8px_26px_rgba(138,100,16,0.08)] transition hover:border-[#c49a2a] ${
        unread
          ? "border-[#d9b64f] bg-[#fffaf0]"
          : "border-[#e7cf8f] bg-white/95"
      }`}
    >
      {unread ? <UnreadDot /> : <span className="w-2.5 shrink-0" aria-hidden />}
      <span className="min-w-0 flex-1">
        <span
          className={`block text-[0.95rem] text-[#2b1d08] ${
            unread ? "font-extrabold" : "font-semibold"
          }`}
        >
          {item.name}
        </span>
        {item.description ? (
          <span className="mt-0.5 block whitespace-pre-wrap text-[0.85rem] leading-relaxed text-[#6f6046]">
            {item.description}
          </span>
        ) : null}
        <span className="mt-1.5 block text-[0.72rem] text-[#9a8a68]">
          {formatPaymentDateTime(item.sentAt ?? item.createdAt)}
        </span>
      </span>
    </button>
  );
}
