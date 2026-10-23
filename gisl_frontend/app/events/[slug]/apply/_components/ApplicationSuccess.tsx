import Link from "next/link";
import type { CheckoutResult } from "@/hooks/useApplicationCheckout";
import { formatPrice } from "@/lib/format";
import { CheckCircleIcon } from "./icons";

interface ApplicationSuccessProps {
  result: CheckoutResult;
  eventSlug: string;
  eventName: string;
}

const PAYMENT_LABELS: Record<CheckoutResult["paymentStatus"], string> = {
  PAID: "Paid",
  UNPAID: "Processing",
  FAILED: "Failed",
  REFUNDED: "Refunded",
};

/** Shown after the payment is confirmed; every value comes from the backend */
export default function ApplicationSuccess({ result, eventSlug, eventName }: ApplicationSuccessProps) {
  const isPaid = result.paymentStatus === "PAID";

  return (
    <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-8 md:p-12 shadow-[0px_12px_32px_rgba(11,31,68,0.08)] text-center flex flex-col items-center gap-6">
      <div className="w-16 h-16 rounded-full bg-[#10B981]/10 flex items-center justify-center text-[#10B981]">
        <CheckCircleIcon size={36} strokeWidth={2.5} />
      </div>

      <div className="flex flex-col items-center gap-2 max-w-lg">
        <h2 className="font-montserrat text-2xl md:text-3xl font-semibold text-[#0B1F44]">
          Application Submitted Successfully!
        </h2>
        <p className="font-chivo text-base text-[#6B7280]">
          Thank you, <span className="font-semibold text-[#0B1F44]">{result.fullName}</span>. Your
          application for the <span className="font-semibold text-[#0B1F44]">{eventName}</span> has
          been received.
        </p>
      </div>

      <dl className="w-full max-w-md bg-[#F0F5FE] rounded-xl p-6 text-left flex flex-col gap-3 border border-[#E6EEFC]">
        <SummaryRow label="Application ID:">
          <span className="font-mono font-bold text-[#0B1F44]">{result.reference}</span>
        </SummaryRow>
        <SummaryRow label="Funding Package:">
          <span className="font-semibold text-[#0B1F44]">{result.packageName}</span>
        </SummaryRow>
        <SummaryRow label="Payment Status:">
          <span className={`font-bold ${isPaid ? "text-[#10B981]" : "text-[#D97706]"}`}>
            {PAYMENT_LABELS[result.paymentStatus]} ({formatPrice(result.amount, result.currency)})
          </span>
        </SummaryRow>
        <SummaryRow label="Confirmation Email:">
          <span className="font-semibold text-[#0B1F44] truncate max-w-[200px]">{result.email}</span>
        </SummaryRow>
      </dl>

      {!isPaid && (
        <p className="font-chivo text-sm text-[#6B7280] max-w-md">
          Your payment is being confirmed by the bank. You’ll receive an email at {result.email} once
          it completes.
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
        <Link
          href={`/events/${eventSlug}`}
          className="inline-flex items-center justify-center px-6 py-3 bg-[#FFC107] text-[#0B1F44] font-chivo font-medium rounded-xl hover:bg-[#E0A800] transition-colors"
        >
          Back to Event Details
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center px-6 py-3 bg-white border border-[#D1D5DB] text-[#0B1F44] font-chivo font-medium rounded-xl hover:bg-[#F4F6FA] transition-colors"
        >
          Print Receipt
        </button>
      </div>
    </div>
  );
}

function SummaryRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <dt className="text-[#6B7280]">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
