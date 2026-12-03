import { baseApi } from "./baseApi";

export type PlayerNotification = {
  id: number;
  type: string;
  title: string;
  body: string;
  refType: string | null;
  refId: number | null;
  readAt: string | null;
  createdAt: string;
};

export const notificationsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getNotifications: build.query<
      { unreadCount: number; items: PlayerNotification[] },
      { limit?: number } | void
    >({
      query: (params) => ({
        url: "/notifications",
        params: { limit: params?.limit ?? 20 },
      }),
      providesTags: ["Notifications"],
    }),
    markNotificationRead: build.mutation<{ ok: boolean }, number>({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: "POST",
      }),
      invalidatesTags: ["Notifications"],
    }),
    markAllNotificationsRead: build.mutation<{ ok: boolean }, void>({
      query: () => ({
        url: "/notifications/read-all",
        method: "POST",
      }),
      invalidatesTags: ["Notifications"],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
} = notificationsApi;
