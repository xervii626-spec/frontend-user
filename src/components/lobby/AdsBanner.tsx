"use client";

import { useEffect, useRef, useState } from "react";
import { useGetPublicAdsQuery } from "@/store/api/adsApi";
import { resolveMediaUrl } from "@/lib/media-url";

type Props = {
  intervalMs?: number;
};

export function AdsBanner({ intervalMs = 5500 }: Props) {
  const { data, isLoading, isError } = useGetPublicAdsQuery();
  const slides = data?.items ?? [];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const multi = slides.length > 1;

  useEffect(() => {
    setIndex(0);
  }, [slides.length]);

  useEffect(() => {
    if (!multi || paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [multi, paused, slides.length, intervalMs]);

  function goPrev() {
    if (!multi) return;
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }

  function goNext() {
    if (!multi) return;
    setIndex((i) => (i + 1) % slides.length);
  }

  function onTouchStart(e: React.TouchEvent) {
    touchX.current = e.changedTouches[0]?.clientX ?? null;
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchX.current == null || !multi) return;
    const x = e.changedTouches[0]?.clientX ?? touchX.current;
    const delta = x - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  }

  if (isLoading) {
    return (
      <section className="mb-3 sm:mb-4">
        <div className="flex min-h-[200px] items-center justify-center rounded-2xl border border-[#d4af37]/28 bg-[#141414]/90 shadow-[0_10px_34px_rgba(0,0,0,0.4)] sm:min-h-[280px] lg:min-h-[360px]">
          <p className="animate-pulse text-sm tracking-[0.14em] text-[#9a8a68]">
            Loading ads…
          </p>
        </div>
      </section>
    );
  }

  if (isError || slides.length === 0) {
    return null;
  }

  return (
    <section
      className="mb-3 sm:mb-4"
      aria-roledescription="carousel"
      aria-label="Promotions"
    >
      <div
        className="group relative overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#141414] shadow-[0_10px_34px_rgba(0,0,0,0.45)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative h-[200px] w-full sm:h-[280px] lg:h-[360px]">
          {slides.map((slide, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={slide.id}
              src={resolveMediaUrl(slide.imageUrl) ?? slide.imageUrl}
              alt="Promotion banner"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              draggable={false}
            />
          ))}
        </div>

        {multi ? (
          <>
            <button
              type="button"
              aria-label="Previous ad"
              onClick={goPrev}
              className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/70 text-[#e8c547] opacity-0 shadow-lg transition-all duration-500 ease-out hover:border-[#d4af37] hover:bg-black/85 group-hover:opacity-100 sm:left-3 sm:h-10 sm:w-10"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next ad"
              onClick={goNext}
              className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/70 text-[#e8c547] opacity-0 shadow-lg transition-all duration-500 ease-out hover:border-[#d4af37] hover:bg-black/85 group-hover:opacity-100 sm:right-3 sm:h-10 sm:w-10"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </>
        ) : null}
      </div>

      {multi ? (
        <div className="mt-2 flex items-center justify-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show ad ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === index
                  ? "w-6 bg-[#d4af37]"
                  : "w-2 bg-[#d4af37]/35 hover:bg-[#d4af37]/70"
              }`}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
