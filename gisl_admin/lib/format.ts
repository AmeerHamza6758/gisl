/** formatPrice(1849, "USD") → "$18.49", formatPrice(1850) → "$18.50", formatPrice(60000) → "$600"; "—" when missing */
export function formatPrice(amountInCents: number | null | undefined, currency = "USD"): string {
  const cents = Number(amountInCents);
  if (amountInCents == null || !Number.isFinite(cents)) return "—";
  const amount = cents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** "2027-01-14T10:30:00Z" → "14 Jan 2027" */
export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function saveBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
