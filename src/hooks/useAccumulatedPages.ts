"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type IdRow = { id: number };

/**
 * Accumulates paged API results for infinite scroll.
 * Resets when `filterKey` changes.
 */
export function useAccumulatedPages<T extends IdRow>(options: {
  pageItems: T[] | undefined;
  total: number | undefined;
  page: number;
  setPage: (page: number | ((p: number) => number)) => void;
  filterKey: string;
  isFetching: boolean;
}) {
  const { pageItems, total = 0, page, setPage, filterKey, isFetching } =
    options;
  const [rows, setRows] = useState<T[]>([]);
  const filterRef = useRef(filterKey);

  useEffect(() => {
    if (filterRef.current === filterKey) return;
    filterRef.current = filterKey;
    setRows([]);
    setPage(1);
  }, [filterKey, setPage]);

  useEffect(() => {
    if (!pageItems) return;
    setRows((prev) => {
      if (page === 1) return pageItems;
      const seen = new Set(prev.map((r) => r.id));
      return [...prev, ...pageItems.filter((r) => !seen.has(r.id))];
    });
  }, [pageItems, page]);

  const hasMore = rows.length < total;
  const loadMore = useCallback(() => {
    if (isFetching || !hasMore) return;
    setPage((p) => p + 1);
  }, [hasMore, isFetching, setPage]);

  return { rows, total, hasMore, loadMore, setRows };
}
