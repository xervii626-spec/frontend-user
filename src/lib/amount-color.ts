/** Display-only MMK amount color (same bands as admin/agent payments). */
export function amountMmkColorClass(amount: string | number): string {
  const n = Number(amount);
  if (!Number.isFinite(n) || n < 50_000) return "text-[#1f9d55]";
  if (n < 100_000) return "text-[#a67c1a]";
  if (n < 500_000) return "text-[#d97a16]";
  return "text-[#d93a2b]";
}
