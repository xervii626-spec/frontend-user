import Image from "next/image";

/** Soft champagne shimmer block (white+gold theme) */
export function SkeletonBar({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`animate-pulse rounded-md bg-[#f2e6c8] ${className}`}
    />
  );
}

/** Full-screen branded checking / loading screen (pearl + gold) */
export function BrandedChecking({ message }: { message: string }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fdf8ec]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/login-bg-white-gold.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <Image
          src="/brand/sd-logo-gold.png"
          alt="Shwe Dunn"
          width={92}
          height={92}
          className="h-[92px] w-[92px] animate-pulse object-contain drop-shadow-[0_6px_18px_rgba(138,100,16,0.30)]"
          priority
        />
        <p className="mt-3 font-[family-name:var(--font-cinzel)] text-[1.05rem] font-semibold tracking-[0.22em] text-[#2b1d08]">
          SHWE DUNN
        </p>
        <div className="mt-5 h-8 w-8 animate-spin rounded-full border-[3px] border-[#e7cf8f] border-t-[#c49a2a]" />
        <p className="mt-4 text-[0.85rem] font-medium tracking-wide text-[#6f6046]">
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
    <div className="w-full rounded-2xl border border-[#e7cf8f] bg-white/95 px-4 py-4 shadow-[0_8px_26px_rgba(138,100,16,0.10)] sm:px-5">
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
