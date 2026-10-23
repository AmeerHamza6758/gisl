"use client";

import { PaymentElement } from "@stripe/react-stripe-js";
import FormSection from "./FormSection";
import { AlertIcon, CardIcon, ChevronRightIcon, Spinner } from "./icons";

interface PaymentCardProps {
  feeTitle: string;
  amountLabel: string;
  isReady: boolean;
  isSubmitting: boolean;
  error: string | null;
}

/**
 * Card 2 of the apply page. Card details are entered in Stripe's Payment Element
 * (an iframe), so card numbers never touch our servers.
 */
export default function PaymentCard({
  feeTitle,
  amountLabel,
  isReady,
  isSubmitting,
  error,
}: PaymentCardProps) {
  return (
    <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-6 sm:p-8 shadow-[0px_12px_32px_rgba(11,31,68,0.08)] flex flex-col items-start gap-6">
      <FormSection number={5} title="Payment">
        <div className="w-full h-12 rounded-[12px] bg-[#F0F5FE] border-2 border-[#1E4FB8] flex items-center justify-center gap-2 font-chivo font-medium text-sm text-[#0B1F44]">
          <CardIcon size={18} strokeWidth={2} className="text-[#1E4FB8]" />
          <span>Card</span>
        </div>

        <div className="w-full min-h-[120px]">
          <PaymentElement
            options={{
              layout: "tabs",
              fields: { billingDetails: { name: "never", email: "never" } },
            }}
          />
        </div>
      </FormSection>

      <div className="w-full bg-[#F0F5FE] rounded-[12px] p-4 flex flex-col gap-3">
        <div className="w-full flex items-center justify-between font-chivo text-sm leading-5">
          <span className="text-[#6B7280]">{feeTitle}</span>
          <span className="font-medium text-[#0B1F44]">{amountLabel}</span>
        </div>
        <div className="w-full h-[2px] bg-[#E6EEFC]" />
        <div className="w-full flex items-center justify-between">
          <span className="font-montserrat font-semibold text-base sm:text-lg text-[#0B1F44]">
            Total due today
          </span>
          <span className="font-montserrat font-semibold text-2xl sm:text-[28px] leading-9 text-[#1E4FB8]">
            {amountLabel}
          </span>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="w-full flex items-start gap-2 rounded-[12px] border-2 border-[#DC2626]/30 bg-[#FEF2F2] p-3 font-chivo text-sm leading-5 text-[#DC2626]"
        >
          <AlertIcon size={18} strokeWidth={2} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {!isReady && !error && (
        <p className="w-full font-chivo text-xs leading-4 text-[#6B7280]">Loading secure payment form…</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-[52px] rounded-[12px] bg-[#FFC107] text-[#0B1F44] font-chivo font-medium text-base flex items-center justify-center gap-2 shadow-sm hover:bg-[#E0A800] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-75 disabled:cursor-wait"
      >
        {isSubmitting ? (
          <>
            <Spinner />
            <span>Processing payment…</span>
          </>
        ) : (
          <>
            <span>Pay {amountLabel} & submit application</span>
            <ChevronRightIcon size={20} strokeWidth={2} />
          </>
        )}
      </button>
    </div>
  );
}
