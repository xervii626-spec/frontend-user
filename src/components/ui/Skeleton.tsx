import Image from "next/image";

/** Dark-gold shimmer block (lobby theme) */
export function SkeletonBar({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`animate-pulse rounded-md bg-[#2a2418] ${className}`}
    />
  );
}

/** Full-screen branded checking / loading screen (dark + gold) */
export function BrandedChecking({ message }: { message: string }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/login-bg-white-gold.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-[0.14] brightness-[0.55] contrast-125 saturate-75"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_55%),linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.90)_100%)]"
      />
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <Image
          src="/brand/sd-logo-gold.png"
          alt="Shwe Dunn"
          width={92}
          height={92}
          className="h-[92px] w-[92px] animate-pulse object-contain drop-shadow-[0_6px_18px_rgba(196,154,42,0.40)]"
          priority
        />
        <p className="mt-3 font-[family-name:var(--font-cinzel)] text-[1.05rem] font-semibold tracking-[0.22em] text-[#e8c547]">
          SHWE DUNN
        </p>
        <div className="mt-5 h-8 w-8 animate-spin rounded-full border-[3px] border-[#d4af37]/35 border-t-[#e8c547]" />
        <p className="mt-4 text-[0.85rem] font-medium tracking-wide text-[#9a8a68]">
          {message}
        </p>
        <div className="mt-6 w-52 space-y-2.5">
          <SkeletonBar className="h-3 w-full" />
          <SkeletonBar className="mx-auto h-3 w-3/4" />
          <SkeletonBar className="mx-auto h-3 w-1/2" />
        </div>
      </div>
    </div>
  );
}

/** Quest-row shaped skeleton (matches Quests page cards) */
export function QuestCardSkeleton() {
  return (
    <div className="w-full rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 px-4 py-4 shadow-[0_8px_26px_rgba(0,0,0,0.35)] sm:px-5">
      <SkeletonBar className="h-5 w-2/5" />
      <SkeletonBar className="mt-2 h-3.5 w-3/5" />
      <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-4">
        <div>
          <SkeletonBar className="h-2.5 w-12" />
          <SkeletonBar className="mt-1.5 h-4 w-20" />
        </div>
        <div>
          <SkeletonBar className="h-2.5 w-12" />
          <SkeletonBar className="mt-1.5 h-4 w-20" />
        </div>
        <div className="min-w-[160px] flex-1">
          <SkeletonBar className="h-2.5 w-full rounded-full" />
        </div>
        <SkeletonBar className="h-10 w-28 rounded-full" />
      </div>
    </div>
  );
}

/** Table/list rows skeleton (wallet + deposit history areas) */
export function RowsSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-2.5" aria-hidden>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-3 px-1 py-1.5"
        >
          <div className="min-w-0 flex-1 space-y-2">
            <SkeletonBar className="h-3.5 w-2/5" />
            <SkeletonBar className="h-3 w-3/5" />
          </div>
          <SkeletonBar className="h-4 w-24 shrink-0" />
          <SkeletonBar className="h-6 w-16 shrink-0 rounded-full" />
        </div>
      ))}
    </div>
  );
}
