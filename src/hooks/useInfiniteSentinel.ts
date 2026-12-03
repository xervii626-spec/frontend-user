"use client";

import { useEffect, useRef } from "react";

/** Fires `onLoadMore` when the sentinel enters the viewport. */
export function useInfiniteSentinel(
  onLoadMore: () => void,
  enabled: boolean,
) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) onLoadMore();
      },
      { root: null, rootMargin: "160px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [enabled, onLoadMore]);

  return ref;
}
