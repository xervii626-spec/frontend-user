import { baseApi } from "./baseApi";

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPublicSettings: build.query<
      {
        telegramRegisterUrl: string;
        bigWinThresholdMmk?: string;
        depositFeePercent: string;
        withdrawFeePercent: string;
        winFeePercent: string;
      },
      void
    >({
      query: () => "/settings/public",
    }),
  }),
});

export const { useGetPublicSettingsQuery } = settingsApi;
