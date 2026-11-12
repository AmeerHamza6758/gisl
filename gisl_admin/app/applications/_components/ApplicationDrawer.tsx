"use client";

import { useState, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import {
  DOCUMENT_LABELS,
  type Application,
  type ApplicationDocument,
  type ForumModule,
  type Gender,
  type ReviewStatus,
} from "@/hooks/useApplicationsAdmin";
import { formatDate, formatPrice } from "@/lib/format";
import { APPLICATION_STATUS, PAYMENT_STATUS, StatusBadge } from "./StatusBadge";

interface ApplicationDrawerProps {
  application: Application;
  countryName: (code: string) => string;
  onClose: () => void;
  onDownloadDocument: (document: ApplicationDocument) => void;
  onViewDocument: (document: ApplicationDocument) => void;
  onUpdateStatus: (status: ReviewStatus) => Promise<boolean | void> | void;
  onRefund: (reason: string) => Promise<boolean | void> | void;
  onSyncStripe: () => Promise<boolean | void> | void;
}

const GENDER_LABELS: Record<Gender, string> = {
  MALE: "Male",
  FEMALE: "Female",
  OTHER: "Other",
  PREFER_NOT_TO_SAY: "Prefer not to say",
};

const FORUM_MODULE_LABELS: Record<ForumModule, string> = {
  CLIMATE_ENERGY_CITIES: "01. Climate Action, Green Energy & Sustainable Cities",
  AI_TECH_INNOVATION: "02. AI, Technology & Innovation for Sustainability",
  BUSINESS_GREEN_ECONOMY: "03. Sustainable Business, Green Economy & Resource Security",
  YOUTH_LEADERSHIP_COOPERATION: "04. Youth Leadership, Global Cooperation & Sustainable Development",
};

/** Full application details with document downloads, review actions, Stripe sync, and refund workflow */
export default function ApplicationDrawer({
  application: a,
  countryName,
  onClose,
  onDownloadDocument,
  onViewDocument,
  onUpdateStatus,
  onRefund,
  onSyncStripe,
}: ApplicationDrawerProps) {
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [refundReason, setRefundReason] = useState("Requested by applicant / admin");
  const [isRefunding, setIsRefunding] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState<string | null>(null);

  const isPaid =
    a.paymentStatus === "PAID" ||
    a.paymentStatus === "succeeded" ||
    a.status === "submitted" ||
    a.status === "under_review" ||
    a.status === "approved";

  const isRefunded =
    a.paymentStatus === "refunded" ||
    a.paymentStatus === "REFUNDED" ||
    a.status === "refunded";

  const canReview = isPaid && !isRefunded;
  const hasAnswers = Boolean(a.professionalIntro || a.contributionPlan || a.forumModule);
  const documents: { type: ApplicationDocument; present: boolean }[] = [
    { type: "photo", present: Boolean(a.profilePhotoKey) },
    { type: "passport", present: Boolean(a.passportKey) },
    { type: "cv", present: Boolean(a.resumeLink) },
  ];
  const canRefund = isPaid && !isRefunded;

  const handleStatusChange = async (status: ReviewStatus) => {
    setIsUpdatingStatus(status);
    try {
      await onUpdateStatus(status);
    } finally {
      setIsUpdatingStatus(null);
    }
  };

  const handleSyncStripe = async () => {
    setIsSyncing(true);
    try {
      await onSyncStripe();
    } finally {
      setIsSyncing(false);
    }
  };

  const handleConfirmRefund = async () => {
    if (!refundReason.trim()) return;
    setIsRefunding(true);
    try {
      await onRefund(refundReason.trim());
      setShowRefundModal(false);
    } finally {
      setIsRefunding(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Application ${a.reference}`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl h-full bg-white shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <header className="sticky top-0 bg-white border-b border-[#F1F5F9] p-6 flex items-start justify-between gap-4 z-10">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-mono text-xs text-[#6B7280]">{a.reference}</span>
            <h2 className="font-montserrat font-bold text-xl text-[#0B1F44] truncate">{a.fullName}</h2>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <StatusBadge style={APPLICATION_STATUS[a.status]} />
              <StatusBadge style={PAYMENT_STATUS[a.paymentStatus]} />
              {a.eventSlug && (
                <span className="px-2.5 py-0.5 rounded-full font-mono text-xs font-medium bg-[#F4F6FA] text-[#0B1F44] border border-[#E5E7EB]">
                  {a.eventSlug}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#94A3B8] hover:text-[#0B1F44] p-1.5 rounded-lg hover:bg-[#F4F6FA] transition-colors cursor-pointer"
            aria-label="Close"
          >
            ✕
          </button>
        </header>

        {/* Content */}
        <div className="p-6 flex flex-col gap-6 font-chivo text-sm">
          {/* Refunded Banner */}
          {isRefunded && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3">
              <svg className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="flex flex-col gap-0.5 text-xs">
                <span className="font-semibold text-sm">Payment Refunded</span>
                <span>This application has been refunded via Stripe. Further review or status changes are disabled.</span>
              </div>
            </div>
          )}

          {/* Package & Payment Section */}
          <Section title="Package & Payment">
            <Row label="Event">{a.eventSlug}</Row>
            <Row label="Package">{a.package?.badge ?? "—"}</Row>
            <Row label="Amount">{formatPrice(a.priceMinorAtApply, a.currency)}</Row>
            <Row label="Payment status">
              <div className="flex items-center gap-2">
                <StatusBadge style={PAYMENT_STATUS[a.paymentStatus]} />
                <button
                  type="button"
                  disabled={isSyncing}
                  onClick={handleSyncStripe}
                  className="text-xs text-[#1E4FB8] hover:underline cursor-pointer disabled:opacity-50"
                  title="Check live status from Stripe"
                >
                  {isSyncing ? "Syncing..." : "Sync with Stripe"}
                </button>
              </div>
            </Row>
            <Row label="Paid at">{formatDate(a.paidAt)}</Row>
            <Row label="Submitted">{formatDate(a.createdAt)}</Row>
          </Section>

          {/* Applicant Profile */}
          <Section title="Applicant Profile">
            <Row label="First name">{a.firstName || "—"}</Row>
            <Row label="Last name">{a.lastName || "—"}</Row>
            <Row label="Email">
              <a href={`mailto:${a.email}`} className="text-[#1E4FB8] hover:underline break-all">
                {a.email}
              </a>
            </Row>
            <Row label="Phone / WhatsApp">
              <a
                href={`https://wa.me/${a.phoneNumber.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="text-[#1E4FB8] hover:underline"
              >
                {a.phoneNumber}
              </a>
            </Row>
            <Row label="Date of birth">{formatDate(a.dateOfBirth)}</Row>
            <Row label="Gender">{a.gender ? GENDER_LABELS[a.gender] : "—"}</Row>
            <Row label="Nationality">{a.nationalityCode ? countryName(a.nationalityCode) : "—"}</Row>
            <Row label="Country of residence">{countryName(a.countryCode)}</Row>
          </Section>

          {hasAnswers && (
            <Section title="Application Questions">
              <Answer question="Professional introduction">{a.professionalIntro}</Answer>
              <Answer question="Contribution to the forum">{a.contributionPlan}</Answer>
              <Row label="Forum module">{a.forumModule ? FORUM_MODULE_LABELS[a.forumModule] : "—"}</Row>
            </Section>
          )}

          <Section title="Documents">
            {documents.map(({ type, present }) => (
              <div
                key={type}
                className="flex items-center justify-between p-3.5 rounded-xl border border-[#E2E8F0] bg-white gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <svg className="w-6 h-6 text-[#1E4FB8] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-[#1A1A1A] text-sm truncate font-medium">{DOCUMENT_LABELS[type]}</span>
                </div>
                {present ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <Button type="button" variant="outline" size="sm" showIcon={false} onClick={() => onViewDocument(type)}>
                      View
                    </Button>
                    <Button type="button" variant="outline" size="sm" showIcon={false} onClick={() => onDownloadDocument(type)}>
                      Download
                    </Button>
                  </div>
                ) : (
                  <span className="text-xs text-[#94A3B8] shrink-0">Not provided</span>
                )}
              </div>
            ))}
          </Section>
        </div>

        {/* Footer Actions */}
        <footer className="mt-auto sticky bottom-0 bg-white border-t border-[#F1F5F9] p-6 flex flex-col gap-3 z-10 shadow-lg">
          {!canReview && !isRefunded && (
            <p className="font-chivo text-xs text-[#6B7280]">
              Only paid applications can be reviewed. If the user paid, click &quot;Sync with Stripe&quot; above.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <ReviewButton
              disabled={!canReview || a.status === "approved" || Boolean(isUpdatingStatus)}
              className="bg-[#16A34A] text-white hover:bg-[#15803D]"
              onClick={() => void handleStatusChange("approved" as ReviewStatus)}
            >
              {isUpdatingStatus === "approved" ? "Updating..." : "Approve"}
            </ReviewButton>

            <ReviewButton
              disabled={!canReview || a.status === "rejected" || Boolean(isUpdatingStatus)}
              className="bg-[#DC2626] text-white hover:bg-[#B91C1C]"
              onClick={() => void handleStatusChange("rejected" as ReviewStatus)}
            >
              {isUpdatingStatus === "rejected" ? "Updating..." : "Reject"}
            </ReviewButton>

            <ReviewButton
              disabled={!canReview || a.status === "under_review" || Boolean(isUpdatingStatus)}
              className="bg-[#F4F6FA] text-[#0B1F44] hover:bg-[#E5E7EB]"
              onClick={() => void handleStatusChange("under_review" as ReviewStatus)}
            >
              {isUpdatingStatus === "under_review" ? "Updating..." : "Mark Under Review"}
            </ReviewButton>

            {canRefund && (
              <button
                type="button"
                onClick={() => setShowRefundModal(true)}
                className="ml-auto px-4 py-2 rounded-xl font-chivo font-medium text-sm text-[#DC2626] border border-[#DC2626]/40 hover:bg-[#DC2626]/10 transition-colors cursor-pointer"
              >
                Issue Refund
              </button>
            )}
          </div>
        </footer>

        {/* Refund Confirmation Modal */}
        {showRefundModal && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl flex flex-col gap-4 animate-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-montserrat font-bold text-lg text-[#0B1F44]">Confirm Refund</h3>
                  <p className="font-chivo text-xs text-[#6B7280]">
                    This action will refund the payment via Stripe.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-700 flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="font-medium">Applicant:</span>
                  <span>{a.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Refund Amount:</span>
                  <span className="font-bold text-[#0B1F44]">{formatPrice(a.priceMinorAtApply, a.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Application Ref:</span>
                  <span className="font-mono">{a.reference}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-chivo font-medium text-xs text-[#0B1F44]">
                  Refund Reason (internal & audit log)
                </label>
                <input
                  type="text"
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  placeholder="Reason for refund..."
                  className="w-full px-3 py-2 text-sm border border-[#D1D5DB] rounded-xl focus:outline-none focus:border-[#1E4FB8]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={isRefunding}
                  onClick={() => setShowRefundModal(false)}
                  className="px-4 py-2 rounded-xl text-sm font-chivo font-medium text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isRefunding || !refundReason.trim()}
                  onClick={handleConfirmRefund}
                  className="px-4 py-2 rounded-xl text-sm font-chivo font-medium bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isRefunding ? "Processing Refund..." : "Confirm & Refund"}
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="font-montserrat font-semibold text-base text-[#0B1F44]">{title}</h3>
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-3 items-baseline">
      <span className="text-[#6B7280] font-normal text-xs">{label}</span>
      <span className="text-[#1A1A1A] font-medium text-sm min-w-0">{children}</span>
    </div>
  );
}

function Answer({ question, children }: { question: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[#6B7280] font-normal text-xs">{question}</span>
      <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#1A1A1A] leading-relaxed whitespace-pre-wrap text-[13px]">
        {children || "—"}
      </div>
    </div>
  );
}

function ReviewButton({
  disabled,
  className,
  onClick,
  children,
}: {
  disabled: boolean;
  className: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`px-4 py-2 rounded-xl font-chivo font-medium text-sm transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-xs ${className}`}
    >
      {children}
    </button>
  );
}
