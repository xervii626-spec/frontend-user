import { baseApi } from "./baseApi";

export type RateResponse = {
  mmkPerUsd: string;
  walletCurrency: string;
  displayCurrency: string;
};

export type AgentPaymentMethodOption = {
  id: number;
  agentId: number;
  type: "deposit" | "withdraw" | string;
  name: string;
  logoUrl?: string | null;
  phone: string | null;
  accountName: string | null;
  isActive: boolean;
  short: string;
};

export type PaymentRequestItem = {
  id: number;
  playerId: number;
  agentId?: number | null;
  methodId?: number | null;
  type: "deposit" | "withdraw" | string;
  status: "pending" | "approved" | "rejected" | "cancelled" | string;
  amountMmk: string;
  amountUsd: string;
  rateUsed: string;
  method: string | null;
  methodPhone?: string | null;
  reference: string | null;
  playerNote: string | null;
  createdAt: string;
  reviewedAt: string | null;
};

export type PaymentListResponse = {
  page: number;
  limit: number;
  total: number;
  items: PaymentRequestItem[];
};

export type CreatePaymentBody = {
  amountMmk: string;
  methodId: number;
  method?: string;
  reference?: string;
  playerNote?: string;
};

export const paymentsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getRate: build.query<RateResponse, void>({
      query: () => "/payments/rate",
      keepUnusedDataFor: 300,
    }),
    getPaymentMethods: build.query<
      { agentId: number | null; items: AgentPaymentMethodOption[] },
      { type?: "deposit" | "withdraw" } | void
    >({
      query: (params) => ({
        url: "/payments/methods",
        params: { type: params?.type },
      }),
      providesTags: ["Wallet"],
      keepUnusedDataFor: 120,
    }),
    getMyPayments: build.query<
      PaymentListResponse,
      { page?: number; limit?: number } | void
    >({
      query: (params) => ({
        url: "/payments/me",
        params: {
          page: params?.page ?? 1,
          limit: params?.limit ?? 20,
        },
      }),
      providesTags: ["Wallet"],
      keepUnusedDataFor: 60,
    }),
    createDeposit: build.mutation<PaymentRequestItem, CreatePaymentBody>({
      query: (body) => ({
        url: "/payments/deposit",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Wallet", "Me"],
    }),
    createWithdraw: build.mutation<PaymentRequestItem, CreatePaymentBody>({
      query: (body) => ({
        url: "/payments/withdraw",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Wallet", "Me"],
    }),
    cancelPayment: build.mutation<PaymentRequestItem, { id: number }>({
      query: ({ id }) => ({
        url: `/payments/me/${id}/cancel`,
        method: "POST",
      }),
      invalidatesTags: ["Wallet", "Me"],
    }),
  }),
});

export const {
  useGetRateQuery,
  useGetPaymentMethodsQuery,
  useGetMyPaymentsQuery,
  useCreateDepositMutation,
  useCreateWithdrawMutation,
  useCancelPaymentMutation,
} = paymentsApi;
