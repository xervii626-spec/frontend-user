import { baseApi } from "./baseApi";

export type PublicAdItem = {
  id: number;
  imageUrl: string;
  sortOrder: number;
};

export const adsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPublicAds: build.query<{ items: PublicAdItem[] }, void>({
      query: () => "/ads",
      providesTags: ["Ads"],
    }),
  }),
});

export const { useGetPublicAdsQuery } = adsApi;
