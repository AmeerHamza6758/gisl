"use client";

import FormSection from "./FormSection";
import {
  AlertIcon,
  CardIcon,
  ChevronRightIcon,
  LockIcon,
  ShieldCheckIcon,
  Spinner,
} from "./icons";

interface PaymentCardProps {
  feeTitle: string;
  amountLabel: string;
  isReady: boolean;
  isSubmitting: boolean;
  error: string | null;
}

/**
 * Card 2 of the apply page: Payment summary and secure Stripe checkout initiation.
 * When the applicant submits the form, their application is saved and they are
 * seamlessly redirected to Stripe's hosted checkout to complete the payment.
 */
export default function PaymentCard({
  feeTitle,
  amountLabel,
  isSubmitting,
  error,
}: PaymentCardProps) {
  return (
    <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-6 sm:p-8 shadow-[0px_12px_32px_rgba(11,31,68,0.08)] flex flex-col items-start gap-6">
      <FormSection
        number={5}
        title="Payment summary"
        description="Review your package selection and proceed to secure checkout."
      >
        {/* Itemized Order Breakdown */}
        <div className="w-full bg-[#F0F5FE] border border-[#D5E3FA] rounded-[16px] p-5 sm:p-6 flex flex-col gap-4">
          <div className="w-full flex items-center justify-between font-chivo text-sm sm:text-base leading-5">
            <span className="font-medium text-[#4B5563]">{feeTitle}</span>
            <span className="font-semibold text-[#0B1F44]">{amountLabel}</span>
          </div>

          <div className="w-full flex items-center justify-between font-chivo text-sm leading-5">
            <span className="text-[#6B7280]">Application review & credentials verification</span>
            <span className="text-[#10B981] font-semibold text-xs bg-[#10B981]/15 px-2.5 py-1 rounded-full">
              Included
            </span>
          </div>

          <div className="w-full h-[1px] bg-[#D5E3FA]" />

          <div className="w-full flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-montserrat font-bold text-base sm:text-lg text-[#0B1F44]">
                Total due today
              </span>
              <span className="font-chivo text-xs text-[#6B7280]">
                All taxes & transaction fees included
              </span>
            </div>
            <span className="font-montserrat font-bold text-2xl sm:text-3xl text-[#1E4FB8]">
              {amountLabel}
            </span>
          </div>
        </div>

        {/* Security & Stripe Trust Signals */}
        <div className="w-full bg-[#FAFBFD] border border-[#E5E7EB] rounded-[14px] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1E4FB8]/10 text-[#1E4FB8] flex items-center justify-center shrink-0">
              <ShieldCheckIcon size={20} strokeWidth={2} />
            </div>
            <div className="flex flex-col">
              <span className="font-montserrat font-semibold text-sm text-[#0B1F44] flex items-center gap-1.5">
                <LockIcon size={14} className="text-[#10B981]" />
                Official Stripe Secure Portal
              </span>
              <span className="font-chivo text-xs text-[#6B7280]">
                256-bit bank-grade encryption. Card numbers never touch our servers.
              </span>
            </div>
          </div>

          {/* Payment Methods Pill */}
          <div className="flex items-center gap-2 self-start sm:self-center shrink-0 bg-white border border-[#E5E7EB] px-3 py-1.5 rounded-lg text-xs font-chivo text-[#4B5563]">
            <CardIcon size={16} className="text-[#1E4FB8]" />
            <span>Cards, Apple Pay & Google Pay</span>
          </div>
        </div>

        {/* Workflow Explanation Banner */}
        <p className="font-chivo text-xs leading-5 text-[#6B7280]">
          Upon clicking the button below, your application will be verified and saved, and you will be
          directed to Stripe&apos;s encrypted payment screen to safely complete your payment.
        </p>
      </FormSection>

      {/* Error Alert if Submission Fails */}
      {error && (
        <div
          role="alert"
          className="w-full flex items-start gap-2.5 rounded-[12px] border-2 border-[#DC2626]/30 bg-[#FEF2F2] p-4 font-chivo text-sm leading-5 text-[#DC2626]"
        >
          <AlertIcon size={18} strokeWidth={2} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Primary Submit & Proceed Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-[54px] rounded-[12px] bg-[#FFC107] text-[#0B1F44] font-montserrat font-semibold text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-md hover:bg-[#E0A800] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-75 disabled:cursor-wait"
      >
        {isSubmitting ? (
          <>
            <Spinner className="h-5 w-5 text-[#0B1F44]" />
            <span>Saving application & redirecting to Stripe…</span>
          </>
        ) : (
          <>
            <span>Submit Application & Pay ({amountLabel})</span>
            <ChevronRightIcon size={20} strokeWidth={2.5} />
          </>
        )}
      </button>
    </div>
  );
}
