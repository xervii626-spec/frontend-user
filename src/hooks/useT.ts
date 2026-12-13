"use client";

import { useCallback } from "react";
import { translate, translateVars, type MessageKey } from "@/i18n/messages";
import { useAppSelector } from "@/store/hooks";

/** Translate UI copy from Redux locale — one hook, no local string state. */
export function useT() {
  const locale = useAppSelector((s) => s.locale.locale);
  return useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) =>
      vars ? translateVars(locale, key, vars) : translate(locale, key),
    [locale],
  );
}
