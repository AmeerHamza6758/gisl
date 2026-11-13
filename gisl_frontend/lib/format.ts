const DAY_MS = 86_400_000;

/** Calendar day (UTC) of a date-only string like "2027-05-12"; null when invalid */
function toUtcDay(date?: string | null): number | null {
  if (!date) return null;
  const time = Date.parse(date.slice(0, 10));
  return Number.isNaN(time) ? null : time / DAY_MS;
}

/** Inclusive number of event days: 12–15 May → 4. Null when dates are missing or reversed. */
export function countEventDays(startDate?: string | null, endDate?: string | null): number | null {
  const start = toUtcDay(startDate);
  const end = toUtcDay(endDate);
  if (start === null || end === null || end < start) return null;
  return end - start + 1;
}

/** True once the event's last day is over */
export function hasEventEnded(endDate?: string | null, now = new Date()): boolean {
  const end = toUtcDay(endDate);
  if (end === null) return false;
  return Math.floor(now.getTime() / DAY_MS) > end;
}

export function areApplicationsOpen(
  event: { isActive: boolean; applicationDeadline?: string | null },
  now = Date.now(),
): boolean {
  if (!event.isActive) return false;
  const deadline = event.applicationDeadline ? Date.parse(event.applicationDeadline) : NaN;
  return Number.isNaN(deadline) || deadline >= now;
}

const utcDate = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en-GB", { timeZone: "UTC", ...options });

/** "15 February 2027"; empty when missing or invalid */
export function formatLongDate(date?: string | null): string {
  if (!date || Number.isNaN(Date.parse(date))) return "";
  return utcDate(date, { day: "numeric", month: "long", year: "numeric" });
}

const SHORT_MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** "10-NOV-2026"; empty when missing or invalid */
export function formatShortDate(date?: string | null): string {
  if (!date || Number.isNaN(Date.parse(date))) return "";
  const d = new Date(date);
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${day}-${SHORT_MONTHS[d.getUTCMonth()]}-${d.getUTCFullYear()}`;
}

/** "10–13 March 2027", or "28 Feb – 2 March 2027" across months; empty when missing */
export function formatDateRange(startDate?: string | null, endDate?: string | null): string {
  if (countEventDays(startDate, endDate) === null) return "";
  const start = new Date(startDate!);
  const end = new Date(endDate!);
  const sameMonth =
    start.getUTCMonth() === end.getUTCMonth() && start.getUTCFullYear() === end.getUTCFullYear();
  const from = sameMonth
    ? String(start.getUTCDate())
    : utcDate(startDate!, { day: "numeric", month: "short" });
  return `${from}${sameMonth ? "–" : " – "}${formatLongDate(endDate)}`;
}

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
