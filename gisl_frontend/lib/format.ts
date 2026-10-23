/**
 * Formats an amount in the smallest currency unit: formatPrice(1849, "USD") → "$18.49",
 * formatPrice(60000, "USD") → "$600" (no decimals for whole amounts).
 */
export function formatPrice(amountInCents: number, currency = "USD"): string {
  const amount = amountInCents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
