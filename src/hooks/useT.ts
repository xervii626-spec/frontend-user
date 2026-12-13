"use client";

import { useCallback } from "react";
import { translate, type MessageKey } from "@/i18n/messages";
import { useAppSelector } from "@/store/hooks";

/** Translate UI copy from Redux locale — one hook, no local string state. */
export function useT() {
  const locale = useAppSelector((s) => s.locale.locale);
  return useCallback((key: MessageKey) => translate(locale, key), [locale]);
}
