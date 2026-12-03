"use client";

import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { baseApi, resolveApiBase } from "@/store/api/baseApi";

type PlayerSsePayload = {
  type?: "payment_status" | string;
  action?: "approved" | "rejected" | string;
  at?: string;
  payload?: {
    id: number;
    type: string;
    status: string;
    amountMmk: string;
    amountUsd: string;
  };
};

/**
 * Player SSE via short ticket.
 * One-shot payment_status on approve/reject → refresh wallet + me.
 */
export function usePlayerRealtime() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((s) => s.auth.accessToken);
  const hydrated = useAppSelector((s) => s.auth.hydrated);
  const esRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (!hydrated || !token) {
      esRef.current?.close();
      esRef.current = null;
      return;
    }

    let cancelled = false;
    let es: EventSource | null = null;
    let renewTimer: ReturnType<typeof setTimeout> | null = null;

    async function connect() {
      try {
        const base = resolveApiBase();
        const res = await fetch(`${base}/payments/events/ticket`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) return;
        const body = (await res.json()) as { ticket?: string };
        if (!body.ticket || cancelled) return;

        es = new EventSource(
          `${base}/payments/events?ticket=${encodeURIComponent(body.ticket)}`,
        );
        esRef.current = es;

        es.onmessage = (msg) => {
          let payload: PlayerSsePayload = {};
          try {
            payload = JSON.parse(msg.data) as PlayerSsePayload;
          } catch {
            return;
          }
          if (payload.type === "payment_status") {
            dispatch(baseApi.util.invalidateTags(["Wallet", "Me"]));
          }
        };

        renewTimer = setTimeout(() => {
          es?.close();
          if (!cancelled) void connect();
        }, 50_000);
      } catch {
        // ignore; reconnect on next effect/token change
      }
    }

    void connect();

    return () => {
      cancelled = true;
      if (renewTimer) clearTimeout(renewTimer);
      es?.close();
      if (esRef.current === es) esRef.current = null;
    };
  }, [hydrated, token, dispatch]);
}
