import type { ApplicationStatus, PaymentStatus } from "@/hooks/useApplicationsAdmin";

interface BadgeStyle {
  label: string;
  className: string;
  dot: string;
}

export const APPLICATION_STATUS: Record<ApplicationStatus, BadgeStyle> = {
  PENDING_PAYMENT: { label: "Awaiting payment", className: "bg-[rgba(107,114,128,0.12)] text-[#6B7280]", dot: "bg-[#6B7280]" },
  SUBMITTED: { label: "Pending review", className: "bg-[rgba(245,158,11,0.12)] text-[#F59E0B]", dot: "bg-[#F59E0B]" },
  ACCEPTED: { label: "Accepted", className: "bg-[rgba(22,163,74,0.12)] text-[#16A34A]", dot: "bg-[#16A34A]" },
  REJECTED: { label: "Rejected", className: "bg-[rgba(220,38,38,0.12)] text-[#DC2626]", dot: "bg-[#DC2626]" },
};

export const PAYMENT_STATUS: Record<PaymentStatus, BadgeStyle> = {
  PAID: { label: "Paid", className: "bg-[rgba(22,163,74,0.12)] text-[#16A34A]", dot: "bg-[#16A34A]" },
  UNPAID: { label: "Unpaid", className: "bg-[rgba(107,114,128,0.12)] text-[#6B7280]", dot: "bg-[#6B7280]" },
  FAILED: { label: "Failed", className: "bg-[rgba(220,38,38,0.12)] text-[#DC2626]", dot: "bg-[#DC2626]" },
  REFUNDED: { label: "Refunded", className: "bg-[rgba(30,79,184,0.12)] text-[#1E4FB8]", dot: "bg-[#1E4FB8]" },
};

export function StatusBadge({ style }: { style: BadgeStyle }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg font-chivo font-medium text-[14px] leading-5 whitespace-nowrap ${style.className}`}
    >
      <span className={`w-2 h-2 rounded-full ${style.dot}`} />
      <span>{style.label}</span>
    </span>
  );
}
