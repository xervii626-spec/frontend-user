import { baseApi } from "./baseApi";
import type { StoredPlayer } from "@/lib/auth-storage";

export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  refreshExpiresAt?: string;
  player: StoredPlayer & {
    gender?: boolean | null;
    wallet?: unknown;
    createdAt?: string;
  };
  dailyLogin?: {
    kind: string;
    claimDate: string;
    timezone: string;
    canClaim: boolean;
    claimedToday: boolean;
    amountUsd: string;
    amountMmk: string;
    mmkPerUsd: string;
    playOnly: boolean;
    claimedAt: string | null;
  };
};

export type MeResponse = {
  player: StoredPlayer & {
    gender?: boolean | null;
  };
  balance: {
    realBalance: string;
    bonusWin: string;
    frozenMoney: string;
    bonusMoney: string;
    totalBalance: string;
    bonusTotalBalance: string;
  };
};

export type ChangePasswordRequest = {
  newPassword: string;
};

export const authApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
    }),
    me: build.query<MeResponse, void>({
      query: () => "/auth/me",
      providesTags: ["Me"],
    }),
    changePassword: build.mutation<{ success: boolean }, ChangePasswordRequest>({
      query: (body) => ({
        url: "/auth/change-password",
        method: "POST",
        body,
      }),
    }),
    logout: build.mutation<{ success: boolean }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Me", "Wallet"],
    }),
  }),
});

export const {
  useLoginMutation,
  useMeQuery,
  useLazyMeQuery,
  useChangePasswordMutation,
  useLogoutMutation,
} = authApi;
