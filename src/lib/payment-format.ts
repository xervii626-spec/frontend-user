import type { PaymentRequestItem } from "@/store/api/paymentsApi";

export function formatPaymentRequestId(id: number, type: string): string {
  const prefix = type === "withdraw" ? "WRQ" : "DRQ";
  return `${prefix}-${String(id).padStart(6, "0")}`;
}

export function formatPaymentDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function formatStatusLabel(status: string): string {
  return status.toUpperCase();
}

export function statusPillClass(status: string): string {
  const s = status.toLowerCase();
  if (s === "pending") {
    return "border-[#d9b64f] bg-[#fdf3d7] text-[#8a6410]";
  }
  if (s === "approved") {
    return "border-[#1f9d55]/40 bg-[#eefaf2] text-[#157347]";
  }
  if (s === "rejected" || s === "cancelled") {
    return "border-[#e57373]/50 bg-[#fdf0ef] text-[#b42318]";
  }
  return "border-[#e7cf8f] bg-[#fffaf0] text-[#6f6046]";
}

export function isPendingDeposit(p: PaymentRequestItem): boolean {
  return p.type === "deposit" && p.status === "pending";
}

export function isPendingPayment(
  p: PaymentRequestItem,
  type?: "deposit" | "withdraw",
): boolean {
  if (p.status !== "pending") return false;
  if (!type) return true;
  return p.type === type;
}
