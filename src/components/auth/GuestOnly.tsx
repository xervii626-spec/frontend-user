"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { BrandedChecking } from "@/components/ui/Skeleton";

/** If already logged in, skip login → /games */
export function GuestOnly({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { accessToken, hydrated } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (!hydrated) return;
    if (accessToken) {
      router.replace("/games");
    }
  }, [hydrated, accessToken, router]);

  if (!hydrated) {
    return <BrandedChecking message="Loading…" />;
  }

  if (accessToken) {
    return <BrandedChecking message="Redirecting…" />;
  }

  return <>{children}</>;
}
