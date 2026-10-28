"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui";
import PackageIcon from "@/components/common/PackageIcon";
import type { EventPackage, PackageIconType } from "@/hooks/usePackagesAdmin";
import { formatPrice, formatDate } from "@/lib/format";

interface PackageDetailsDrawerProps {
  pkg: EventPackage;
  eventName?: string;
  onClose: () => void;
  onEdit: () => void;
}

const ICON_THEMES: Record<PackageIconType, { bg: string; color: string; border: string }> = {
  AWARD: { bg: "bg-[#FFF6D6]", color: "#B38600", border: "border-[#FDE68A]" },
  TICKET: { bg: "bg-[#E6EEFC]", color: "#1E4FB8", border: "border-[#BFDBFE]" },
  PRESENTATION: { bg: "bg-[#EDE9FE]", color: "#6D28D9", border: "border-[#DDD6FE]" },
  MAIL: { bg: "bg-[#FEF3C7]", color: "#D97706", border: "border-[#FDE68A]" },
};

export default function PackageDetailsDrawer({
  pkg,
  eventName,
  onClose,
  onEdit,
}: PackageDetailsDrawerProps) {
  const displaySubBadge = pkg.subBadge || (pkg.totalSeats ? `${pkg.totalSeats} SEATS` : null);
  const theme = ICON_THEMES[pkg.iconType] ?? ICON_THEMES.TICKET;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Package details for ${pkg.name}`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl h-full bg-white shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <header className="sticky top-0 bg-white border-b border-[#F1F5F9] p-6 flex items-start justify-between gap-4 z-10">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${theme.bg} ${theme.border}`}
            >
              <PackageIcon type={pkg.iconType} color={theme.color} />
            </div>

            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-mono text-xs text-[#6B7280]">slug: {pkg.slug}</span>
              <h2 className="font-montserrat font-bold text-xl text-[#0B1F44] truncate" title={pkg.name}>
                {pkg.name}
              </h2>
              <div className="flex flex-wrap gap-2 pt-1">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-chivo text-xs font-semibold ${
                    pkg.isActive
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-gray-100 text-gray-600 border border-gray-200"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      pkg.isActive ? "bg-emerald-600" : "bg-gray-400"
                    }`}
                  />
                  {pkg.isActive ? "Active" : "Inactive"}
                </span>

                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#E6EEFC] text-[#1E4FB8] border border-blue-200">
                  {pkg.badge}
                </span>

                {displaySubBadge && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFF6D6] text-[#B38600] border border-amber-200">
                    {displaySubBadge}
                  </span>
                )}

                {pkg.isFeatured && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFC107] text-[#0B1F44] font-medium">
                    Featured
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#6B7280] hover:text-[#0B1F44] hover:bg-[#F4F6FA] rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label="Close drawer"
          >
            <Image src="/icons/close.svg" alt="Close" width={20} height={20} />
          </button>
        </header>

        {/* Content Body */}
        <div className="p-6 flex flex-col gap-6 flex-1">
          {/* Key Metrics Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
              <span className="font-chivo text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                Price & Payment
              </span>
              <div className="font-montserrat font-bold text-2xl text-[#0B1F44]">
                {formatPrice(pkg.price, pkg.currency)}
              </div>
              {pkg.priceNote ? (
                <span className="font-chivo text-xs text-[#6B7280]">{pkg.priceNote}</span>
              ) : (
                <span className="font-chivo text-xs text-[#94A3B8]">Standard fee</span>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
              <span className="font-chivo text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                Associated Event
              </span>
              <div className="font-montserrat font-bold text-base text-[#0B1F44] truncate" title={eventName || pkg.eventSlug}>
                {eventName || pkg.eventSlug}
              </div>
              <span className="font-chivo text-xs text-[#6B7280]">
                Slug: <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">{pkg.eventSlug}</code>
              </span>
            </div>
          </section>

          {/* Allocation & Ordering Details */}
          <section className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <span className="font-chivo text-xs text-[#6B7280] block">Seat Allocation</span>
              <span className="font-chivo font-medium text-sm text-[#0B1F44]">
                {pkg.totalSeats ? `${pkg.totalSeats} seats` : "Unlimited / Open"}
              </span>
            </div>
            <div>
              <span className="font-chivo text-xs text-[#6B7280] block">Display Order</span>
              <span className="font-chivo font-medium text-sm text-[#0B1F44]">
                #{pkg.order}
              </span>
            </div>
            <div>
              <span className="font-chivo text-xs text-[#6B7280] block">Icon Scheme</span>
              <span className="font-chivo font-medium text-sm text-[#0B1F44] capitalize">
                {pkg.iconType.toLowerCase()}
              </span>
            </div>
          </section>

          {/* Notice Card if present */}
          {pkg.notice && (
            <section className="p-4 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex flex-col gap-1">
              <span className="font-chivo text-xs font-bold text-[#B45309] uppercase tracking-wider">
                Featured Notice Note
              </span>
              <p className="font-chivo text-sm text-[#92400E] leading-relaxed whitespace-pre-line">
                {pkg.notice}
              </p>
            </section>
          )}

          {/* Features List */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-montserrat font-semibold text-sm text-[#0B1F44] uppercase tracking-wider">
                Package Inclusions & Features ({pkg.features?.length || 0})
              </h3>
            </div>

            {!pkg.features || pkg.features.length === 0 ? (
              <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-center text-sm font-chivo text-[#64748B]">
                No specific feature bullet points added for this package tier.
              </div>
            ) : (
              <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#E2E8F0] flex flex-col gap-3">
                {pkg.features.map((feat, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#E6EEFC] text-[#1E4FB8] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      ✓
                    </div>
                    <span className="font-chivo text-sm text-[#334155] leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Timestamps */}
          {(pkg.createdAt || pkg.updatedAt) && (
            <section className="text-xs font-chivo text-[#94A3B8] flex flex-wrap gap-4 pt-2 border-t border-[#F1F5F9]">
              {pkg.createdAt && <span>Created: {formatDate(pkg.createdAt)}</span>}
              {pkg.updatedAt && <span>Updated: {formatDate(pkg.updatedAt)}</span>}
            </section>
          )}
        </div>

        {/* Footer Actions */}
        <footer className="sticky bottom-0 bg-white border-t border-[#F1F5F9] p-6 flex items-center justify-end gap-3 mt-auto">
          <Button variant="outline-gray" size="md" showIcon={false} onClick={onClose}>
            Close
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            showIcon={false}
            onClick={() => {
              onClose();
              onEdit();
            }}
          >
            Edit Package
          </Button>
        </footer>
      </aside>
    </div>
  );
}
