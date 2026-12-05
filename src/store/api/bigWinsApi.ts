import { baseApi } from "./baseApi";

/** Public ticker item (masked names). */
export type BigWinItem = {
  id: number;
  displayName: string;
  amountMmk: string;
  gameId: number | null;
  gameName?: string | null;
  createdAt: string;
};

/** Logged-in player's own big-win history row. */
export type PlayerBigWinItem = {
  id: number;
  playerId: number;
  username: string;
  nickname: string;
  amountUsd: string;
  amountMmk: string;
  rateUsed: string;
  gameId: number | null;
  gameName: string | null;
  gameLabel: string | null;
  agentId: number | null;
  createdAt: string;
};

export const bigWinsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getRecentBigWins: build.query<
      { thresholdMmk: string; items: BigWinItem[] },
      { limit?: number } | void
    >({
      query: (params) => ({
        url: "/big-wins/recent",
        params: { limit: params?.limit ?? 20 },
      }),
      providesTags: ["BigWins"],
    }),
    getMyBigWins: build.query<
      {
        page: number;
        limit: number;
        total: number;
        items: PlayerBigWinItem[];
      },
      { page?: number; limit?: number } | void
    >({
      query: (params) => ({
        url: "/player/big-wins",
        params: {
          page: params?.page ?? 1,
          limit: params?.limit ?? 20,
        },
      }),
      providesTags: ["MyBigWins"],
    }),
    getMyBigWin: build.query<PlayerBigWinItem, number>({
      query: (id) => `/player/big-wins/${id}`,
      providesTags: (_r, _e, id) => [{ type: "MyBigWins", id }],
    }),
  }),
});

export const {
  useGetRecentBigWinsQuery,
  useGetMyBigWinsQuery,
  useGetMyBigWinQuery,
} = bigWinsApi;
