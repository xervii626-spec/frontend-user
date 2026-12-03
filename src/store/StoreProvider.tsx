"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import { makeStore, AppStore } from "./store";
import { hydrateAuth } from "./features/auth/authSlice";
import { loadAuthSession } from "@/lib/auth-storage";

function createHydratedStore(): AppStore {
  const store = makeStore();
  if (typeof window !== "undefined") {
    const saved = loadAuthSession();
    store.dispatch(
      hydrateAuth(
        saved
          ? {
              accessToken: saved.accessToken,
              refreshToken: saved.refreshToken,
              player: saved.player,
              remember: saved.remember,
            }
          : {
              accessToken: null,
              refreshToken: null,
              player: null,
              remember: true,
            },
      ),
    );
  }
  return store;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = createHydratedStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
