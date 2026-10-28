import type { ApplicationStatus, PaymentStatus } from "@/hooks/useApplicationsAdmin";

interface BadgeStyle {
  label: string;
  className: string;
  dot: string;
}

const DEFAULT_BADGE: BadgeStyle = {
  label: "Unknown",
  className: "bg-[rgba(107,114,128,0.12)] text-[#6B7280]",
  dot: "bg-[#6B7280]",
};

/** Typed against the enum so a new backend status can't ship without a badge */
export const APPLICATION_STATUS: Record<ApplicationStatus, BadgeStyle> = {
  pending_payment: { label: "Awaiting payment", className: "bg-[rgba(107,114,128,0.12)] text-[#6B7280]", dot: "bg-[#6B7280]" },
  submitted: { label: "Submitted", className: "bg-[rgba(8,145,178,0.12)] text-[#0891B2]", dot: "bg-[#0891B2]" },
  under_review: { label: "Under review", className: "bg-[rgba(245,158,11,0.12)] text-[#F59E0B]", dot: "bg-[#F59E0B]" },
  approved: { label: "Approved", className: "bg-[rgba(22,163,74,0.12)] text-[#16A34A]", dot: "bg-[#16A34A]" },
  rejected: { label: "Rejected", className: "bg-[rgba(220,38,38,0.12)] text-[#DC2626]", dot: "bg-[#DC2626]" },
  expired: { label: "Expired", className: "bg-[rgba(107,114,128,0.12)] text-[#6B7280]", dot: "bg-[#6B7280]" },
  cancelled: { label: "Cancelled", className: "bg-[rgba(107,114,128,0.12)] text-[#6B7280]", dot: "bg-[#6B7280]" },
  refunded: { label: "Refunded", className: "bg-[rgba(30,79,184,0.12)] text-[#1E4FB8]", dot: "bg-[#1E4FB8]" },
};

export const PAYMENT_STATUS: Record<PaymentStatus, BadgeStyle> = {
  // New database payment status enums
  pending: { label: "Pending", className: "bg-[rgba(107,114,128,0.12)] text-[#6B7280]", dot: "bg-[#6B7280]" },
  succeeded: { label: "Paid", className: "bg-[rgba(22,163,74,0.12)] text-[#16A34A]", dot: "bg-[#16A34A]" },
  failed: { label: "Failed", className: "bg-[rgba(220,38,38,0.12)] text-[#DC2626]", dot: "bg-[#DC2626]" },
  refunded: { label: "Refunded", className: "bg-[rgba(30,79,184,0.12)] text-[#1E4FB8]", dot: "bg-[#1E4FB8]" },
  partially_refunded: { label: "Partially Refunded", className: "bg-[rgba(30,79,184,0.12)] text-[#1E4FB8]", dot: "bg-[#1E4FB8]" },
  // Backward compatibility
  PAID: { label: "Paid", className: "bg-[rgba(22,163,74,0.12)] text-[#16A34A]", dot: "bg-[#16A34A]" },
  UNPAID: { label: "Unpaid", className: "bg-[rgba(107,114,128,0.12)] text-[#6B7280]", dot: "bg-[#6B7280]" },
  FAILED: { label: "Failed", className: "bg-[rgba(220,38,38,0.12)] text-[#DC2626]", dot: "bg-[#DC2626]" },
  REFUNDED: { label: "Refunded", className: "bg-[rgba(30,79,184,0.12)] text-[#1E4FB8]", dot: "bg-[#1E4FB8]" },
};

export function StatusBadge({ style }: { style?: BadgeStyle }) {
  const badge = style || DEFAULT_BADGE;
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg font-chivo font-medium text-[14px] leading-5 whitespace-nowrap ${badge.className}`}
    >
      <span className={`w-2 h-2 rounded-full ${badge.dot}`} />
      <span>{badge.label}</span>
    </span>
  );
}
