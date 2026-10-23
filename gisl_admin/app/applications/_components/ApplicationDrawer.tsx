"use client";

import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import type { Application, ReviewStatus } from "@/hooks/useApplicationsAdmin";
import { formatDate, formatPrice } from "@/lib/format";
import { APPLICATION_STATUS, PAYMENT_STATUS, StatusBadge } from "./StatusBadge";

interface ApplicationDrawerProps {
  application: Application;
  countryName: string;
  onClose: () => void;
  onDownloadCv: () => void;
  onUpdateStatus: (status: ReviewStatus) => void;
}

const REFERRAL_LABELS: Record<string, string> = {
  SOCIAL_MEDIA: "Social media",
  UNIVERSITY: "University or professor",
  PEER_REFERRAL: "Colleague or peer",
  ONLINE_SEARCH: "Online search",
  NEWSLETTER: "Email newsletter",
  PARTNER_ORGANIZATION: "Partner organization",
  OTHER: "Other",
};

/** Full application details with CV download and review actions */
export default function ApplicationDrawer({
  application: a,
  countryName,
  onClose,
  onDownloadCv,
  onUpdateStatus,
}: ApplicationDrawerProps) {
  const canReview = a.paymentStatus === "PAID";

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Application ${a.reference}`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl h-full bg-white shadow-2xl overflow-y-auto flex flex-col"
      >
        <header className="sticky top-0 bg-white border-b border-[#F1F5F9] p-6 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-mono text-xs text-[#6B7280]">{a.reference}</span>
            <h2 className="font-montserrat font-bold text-xl text-[#0B1F44] truncate">{a.fullName}</h2>
            <div className="flex flex-wrap gap-2 pt-1">
              <StatusBadge style={APPLICATION_STATUS[a.status]} />
              <StatusBadge style={PAYMENT_STATUS[a.paymentStatus]} />
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-[#94A3B8] hover:text-[#0B1F44] p-1 cursor-pointer" aria-label="Close">
            ✕
          </button>
        </header>

        <div className="p-6 flex flex-col gap-6 font-chivo text-sm">
          <Section title="Package & payment">
            <Row label="Package">{a.package?.shortName ?? "—"}</Row>
            <Row label="Amount">{formatPrice(a.amount, a.currency)}</Row>
            <Row label="Paid at">{formatDate(a.paidAt)}</Row>
            <Row label="Submitted">{formatDate(a.createdAt)}</Row>
          </Section>

          <Section title="Applicant">
            <Row label="Email">
              <a href={`mailto:${a.email}`} className="text-[#1E4FB8] hover:underline break-all">{a.email}</a>
            </Row>
            <Row label="Phone / WhatsApp">{`${a.phoneCode} ${a.phoneNumber}`}</Row>
            <Row label="Country">{countryName}</Row>
            <Row label="Date of birth">{formatDate(a.dateOfBirth)}</Row>
            <Row label="Education or job">{a.educationOrJob}</Row>
            <Row label="Organization">{a.organization}</Row>
            <Row label="Heard about us">{REFERRAL_LABELS[a.referralSource] ?? a.referralSource}</Row>
          </Section>

          <Section title="Motivation">
            <p className="text-[#1A1A1A] leading-relaxed whitespace-pre-wrap">{a.motivation}</p>
          </Section>

          <Section title="CV">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#1A1A1A] truncate">{a.cvOriginalName}</span>
              <Button type="button" variant="outline" size="sm" showIcon={false} onClick={onDownloadCv}>
                Download CV
              </Button>
            </div>
          </Section>
        </div>

        <footer className="mt-auto sticky bottom-0 bg-white border-t border-[#F1F5F9] p-6 flex flex-col gap-3">
          {!canReview && (
            <p className="font-chivo text-xs text-[#6B7280]">
              Only paid applications can be reviewed.
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <ReviewButton disabled={!canReview || a.status === "ACCEPTED"} className="bg-[#16A34A] text-white" onClick={() => onUpdateStatus("ACCEPTED")}>
              Accept
            </ReviewButton>
            <ReviewButton disabled={!canReview || a.status === "REJECTED"} className="bg-[#DC2626] text-white" onClick={() => onUpdateStatus("REJECTED")}>
              Reject
            </ReviewButton>
            <ReviewButton disabled={!canReview || a.status === "SUBMITTED"} className="bg-[#F4F6FA] text-[#0B1F44]" onClick={() => onUpdateStatus("SUBMITTED")}>
              Mark as pending review
            </ReviewButton>
          </div>
        </footer>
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
    <div className="grid grid-cols-[150px_1fr] gap-3">
      <span className="text-[#6B7280]">{label}</span>
      <span className="text-[#1A1A1A] min-w-0">{children}</span>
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
      className={`px-4 py-2 rounded-xl font-chivo font-medium text-sm transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}
