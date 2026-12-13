"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearCredentials } from "@/store/features/auth/authSlice";
import { clearAuthSession } from "@/lib/auth-storage";
import { useMeQuery } from "@/store/api/authApi";
import { usePlayerRealtime } from "@/hooks/usePlayerRealtime";
import { BrandedChecking } from "@/components/ui/Skeleton";
import { AnnouncementToast } from "@/components/lobby/AnnouncementToast";
import { BigWinToast } from "@/components/lobby/BigWinToast";

/** Protect player routes — token + background /me (blocked check) */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { accessToken, hydrated, player } = useAppSelector((s) => s.auth);
  const { bigWinToast, dismissBigWin } = usePlayerRealtime();

  const { isError, isLoading, data, isUninitialized } = useMeQuery(undefined, {
    skip: !hydrated || !accessToken,
    // Revalidate at most once per minute on remount — don't block UI
    refetchOnMountOrArgChange: 60,
  });

  useEffect(() => {
    if (!hydrated) return;
    if (!accessToken) {
      router.replace("/login");
    }
  }, [hydrated, accessToken, router]);

  useEffect(() => {
    if (!hydrated || !accessToken) return;
    // Only decide after the first /me attempt finishes
    if (isUninitialized || isLoading) return;
    if (data?.player?.isBlocked) {
      dispatch(clearCredentials());
      clearAuthSession();
      router.replace("/login");
      return;
    }
    // Don't kick on transient refetch errors if we still have cached /me
    if (isError && !data) {
      dispatch(clearCredentials());
      clearAuthSession();
      router.replace("/login");
    }
  }, [
    hydrated,
    accessToken,
    isUninitialized,
    isLoading,
    isError,
    data,
    dispatch,
    router,
  ]);

  if (!hydrated) {
    return <BrandedChecking message="Loading…" />;
  }

  if (!accessToken) {
    return <BrandedChecking message="Redirecting to login…" />;
  }

  // Only block cold start when we have no session hint yet
  if (!player && !data && (isLoading || isUninitialized)) {
    return <BrandedChecking message="Checking session…" />;
  }

  return (
    <>
      {children}
      <AnnouncementToast />
      <BigWinToast toast={bigWinToast} onDismiss={dismissBigWin} />
    </>
  );
}
