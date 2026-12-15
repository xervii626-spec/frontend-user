"use client";

import type { ReactNode } from "react";

/** Shared dark-gold lobby chrome (bg + text). */
export function LobbyShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full text-[#f5efe0]">
      <div aria-hidden className="fixed inset-0 z-0 bg-[#0a0a0a]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/login-bg-white-gold.jpg"
          alt=""
          className="h-full w-full object-cover opacity-[0.14] brightness-[0.55] contrast-125 saturate-75"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.10),transparent_55%),linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.88)_45%,rgba(0,0,0,0.94)_100%)]" />
      </div>
      <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
    </div>
  );
}
