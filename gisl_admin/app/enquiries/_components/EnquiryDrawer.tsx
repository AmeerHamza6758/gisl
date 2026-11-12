"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import { confirmDelete } from "@/lib/utils/confirm";
import type { ContactEnquiry } from "@/hooks/useContactAdmin";

interface EnquiryDrawerProps {
  enquiry: ContactEnquiry;
  countryName: string;
  onClose: () => void;
  onUpdateStatus: (id: number, status: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

const REASON_LABELS: Record<string, string> = {
  GENERAL: "General Enquiry",
  PROGRAMME_APPLICATION: "Programme Application",
  PARTNERSHIP: "Partnership & Sponsorship",
  PRESS: "Press & Media",
  AMBASSADOR_PROGRAMME: "Ambassador Programme",
};

const STATUS_CONFIG: Record<
  string,
  { label: string; className: string; dot: string }
> = {
  NEW: {
    label: "New",
    className: "bg-[#FFF6D6] text-[#D97706] border-[#FFD34D]",
    dot: "bg-[#D97706]",
  },
  IN_PROGRESS: {
    label: "In Progress",
    className: "bg-[#E6EEFC] text-[#1E4FB8] border-[#93C5FD]",
    dot: "bg-[#1E4FB8]",
  },
  RESOLVED: {
    label: "Resolved",
    className: "bg-green-100 text-green-700 border-green-300",
    dot: "bg-green-600",
  },
  ARCHIVED: {
    label: "Archived",
    className: "bg-gray-100 text-gray-600 border-gray-300",
    dot: "bg-gray-500",
  },
};

function formatFullDateTime(value: string | null | undefined): string {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return value;
  }
}

export default function EnquiryDrawer({
  enquiry,
  countryName,
  onClose,
  onUpdateStatus,
  onDelete,
}: EnquiryDrawerProps) {
  const [currentStatus, setCurrentStatus] = useState<string>(enquiry.status);
  const [syncedStatus, setSyncedStatus] = useState<string>(enquiry.status);
  if (syncedStatus !== enquiry.status) {
    setSyncedStatus(enquiry.status);
    setCurrentStatus(enquiry.status);
  }
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleStatusChange = async (newStatus: string) => {
    if (newStatus === currentStatus || isUpdating) return;
    setIsUpdating(true);
    try {
      await onUpdateStatus(enquiry.id, newStatus);
      setCurrentStatus(newStatus);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = await confirmDelete({
      title: "Delete Enquiry?",
      message: `Are you sure you want to permanently delete this enquiry from "${enquiry.fullName}"?`,
      itemName: `${enquiry.fullName} (${enquiry.email})`,
      confirmText: "Yes, Delete Enquiry",
    });
    if (!confirmed) {
      return;
    }
    setIsDeleting(true);
    try {
      await onDelete(enquiry.id);
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  const statusStyle =
    STATUS_CONFIG[currentStatus] || STATUS_CONFIG.NEW;
  const reasonText =
    REASON_LABELS[enquiry.reason] || enquiry.reason;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Enquiry #${enquiry.id} - ${enquiry.fullName}`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-full bg-white shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white border-b border-[#F1F5F9] p-6 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#6B7280]">
                ENQ-{String(enquiry.id).padStart(4, "0")}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-chivo text-xs font-semibold border ${statusStyle.className}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                {statusStyle.label}
              </span>
            </div>
            <h2 className="font-montserrat font-bold text-xl text-[#0B1F44] truncate">
              {enquiry.fullName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#94A3B8] hover:text-[#0B1F44] hover:bg-[#F1F5F9] rounded-lg transition-colors cursor-pointer"
            aria-label="Close"
          >
            <Image src="/icons/close.svg" alt="Close" width={20} height={20} />
          </button>
        </header>

        {/* Content */}
        <div className="p-6 flex flex-col gap-6 font-chivo text-sm flex-1">
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-semibold text-[#0B1F44] uppercase tracking-wider">
                Current Status
              </span>
              <span className="text-xs text-[#6B7280]">
                Change status to keep enquiry workflow organized
              </span>
            </div>
            <select
              value={currentStatus}
              disabled={isUpdating}
              onChange={(e) => handleStatusChange(e.target.value)}
              className={`text-xs font-bold rounded-lg px-3 py-2 border outline-none cursor-pointer disabled:opacity-50 transition-all ${statusStyle.className}`}
            >
              <option value="NEW">NEW</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="RESOLVED">RESOLVED</option>
              <option value="ARCHIVED">ARCHIVED</option>
            </select>
          </div>

          {/* Enquirer details */}
          <Section title="Enquirer Details">
            <Row label="Full Name">{enquiry.fullName}</Row>
            <Row label="Email">
              <a
                href={`mailto:${enquiry.email}`}
                className="text-[#1E4FB8] hover:underline font-medium break-all flex items-center gap-1.5"
              >
                <span>{enquiry.email}</span>
                <Image src="/icons/mail.svg" alt="Email" width={14} height={14} />
              </a>
            </Row>
            <Row label="Enquiry Purpose">
              {reasonText}
            </Row>
            <Row label="Country">
              {countryName || enquiry.countryCode || "—"}
            </Row>
            <Row label="Received At">
              {formatFullDateTime(enquiry.createdAt)}
            </Row>
            {enquiry.updatedAt && enquiry.updatedAt !== enquiry.createdAt && (
              <Row label="Last Updated">
                {formatFullDateTime(enquiry.updatedAt)}
              </Row>
            )}
          </Section>

          {/* Reason */}
          {/* <Section title="Enquiry Purpose">
            <Row label="Topic">
              <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold bg-[#F0F5FE] text-[#1E4FB8] border border-[#E6EEFC]">
                {reasonText}
              </span>
            </Row>
          </Section> */}

          {/* Message */}
          <Section title="Full Message">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4.5 text-[#1A1A1A] leading-relaxed whitespace-pre-wrap select-text">
              {enquiry.message || "— No message provided —"}
            </div>
          </Section>
        </div>

        {/* Footer actions */}
        <footer className="mt-auto sticky bottom-0 bg-white border-t border-[#F1F5F9] p-6 flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
            className="!border-red-200 !text-red-600 hover:!bg-red-50"
            icon={<Image src="/icons/delete.svg" alt="Delete" width={16} height={16} />}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${enquiry.email}?subject=${encodeURIComponent(
                `Re: ${reasonText} - Global International Sports League`
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button
                type="button"
                variant="primary"
                size="sm"
                icon={<Image src="/icons/mail.svg" alt="Reply" width={16} height={16} className="brightness-0 invert" />}
              >
                Reply via Email
              </Button>
            </a>
          </div>
        </footer>
      </aside>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="font-montserrat font-semibold text-sm text-[#0B1F44] tracking-wide uppercase">
        {title}
      </h3>
      <div className="flex flex-col gap-2.5 bg-white rounded-xl border border-[#F1F5F9] p-4">
        {children}
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-3 items-baseline">
      <span className="text-xs font-medium text-[#6B7280]">{label}</span>
      <span className="text-xs text-[#1A1A1A] min-w-0">{children}</span>
    </div>
  );
}
