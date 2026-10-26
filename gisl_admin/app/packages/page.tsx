"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import AdminLayout from "@/components/layout/AdminLayout";
import Button from "@/components/ui/Button";
import GlobalLoader from "@/components/ui/GlobalLoader";
import PackageIcon from "@/components/common/PackageIcon";
import { usePackagesAdmin, type EventPackage, type PackageIconType } from "@/hooks/usePackagesAdmin";
import { useEventsAdmin } from "@/hooks/useEventsAdmin";
import { CURRENT_EVENT_SLUG } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import PackageFormModal from "./_components/PackageFormModal";

export default function PackagesPage() {
  return (
    <React.Suspense fallback={null}>
      <PackagesContent />
    </React.Suspense>
  );
}

function PackagesContent() {
  const searchParams = useSearchParams();
  const { events } = useEventsAdmin();
  const initialEvent = searchParams?.get("event") || CURRENT_EVENT_SLUG;
  const [selectedEventSlug, setSelectedEventSlug] = useState<string>(initialEvent);

  useEffect(() => {
    const eventParam = searchParams?.get("event");
    if (eventParam) {
      setSelectedEventSlug(eventParam);
    }
  }, [searchParams]);

  const activeSlug = events.some((e) => e.slug === selectedEventSlug)
    ? selectedEventSlug
    : events[0]?.slug || selectedEventSlug;
  const currentEvent = events.find((e) => e.slug === activeSlug);


  const { packages, isLoading, createPackage, updatePackage, deletePackage } =
    usePackagesAdmin(activeSlug);
  const [modal, setModal] = useState<{ open: boolean; editing: EventPackage | null }>({
    open: false,
    editing: null,
  });
  const [viewingPackage, setViewingPackage] = useState<EventPackage | null>(null);

  const openCreate = () => setModal({ open: true, editing: null });
  const openEdit = (pkg: EventPackage) => setModal({ open: true, editing: pkg });
  const closeModal = () => setModal({ open: false, editing: null });

  const handleDelete = (pkg: EventPackage) => {
    if (window.confirm(`Are you sure you want to delete "${pkg.badge}"? It will be safely soft-deleted.`)) {
      void deletePackage(pkg.id);
    }
  };

  return (
    <AdminLayout
      title="Packages"
      breadcrumbs={["Admin", "Events", "Packages"]}
      actions={
        <Button onClick={openCreate} variant="primary" size="sm" showIcon={false}>
          + Add Package
        </Button>
      }
    >
      <div className="flex flex-col gap-6 w-full max-w-full overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-9 text-[#0B1F44]">
              Participation packages
            </h2>
            <p className="font-chivo text-[14px] leading-5 text-[#6B7280]">
              Categories applicants choose on the website for{" "}
              <span className="font-medium text-[#0B1F44]">
                {currentEvent ? `${currentEvent.name} (${currentEvent.shortName})` : activeSlug}
              </span>
              . Prices update on the website immediately.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label className="font-chivo text-xs font-semibold text-[#6B7280] uppercase tracking-wider shrink-0">
              Select Event:
            </label>
            <select
              value={activeSlug}
              onChange={(e) => setSelectedEventSlug(e.target.value)}
              className="h-10 px-3 bg-white border border-[#D1D5DB] rounded-lg font-chivo text-sm text-[#0B1F44] outline-none cursor-pointer shadow-xs min-w-[200px]"
            >
              {events.map((ev) => (
                <option key={ev.id} value={ev.slug}>
                  {ev.shortName || ev.name} ({ev.slug})
                </option>
              ))}
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-[24px] p-12 border border-[#E2E8F0] flex items-center justify-center">
            <GlobalLoader fullScreen={false} text={`Loading packages for ${activeSlug}...`} />
          </div>
        ) : packages.length === 0 ? (
          <div className="bg-white rounded-[24px] p-16 text-center border border-[#E2E8F0] flex flex-col items-center gap-4">
            <p className="font-chivo text-sm text-[#6B7280]">
              No packages have been added yet for this event ({activeSlug}).
            </p>
            <Button onClick={openCreate} variant="primary" size="sm" showIcon={false}>
              Create first package
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 w-full max-w-full">
            {packages.map((pkg) => (
              <PackageRow
                key={pkg.id}
                pkg={pkg}
                onView={() => setViewingPackage(pkg)}
                onEdit={() => openEdit(pkg)}
                onDelete={() => handleDelete(pkg)}
              />
            ))}
          </div>
        )}
      </div>

      {modal.open && (
        <PackageFormModal
          initial={modal.editing}
          nextOrder={packages.length}
          events={events}
          defaultEventSlug={activeSlug}
          onClose={closeModal}
          onSubmit={async (payload) => {
            if (modal.editing) {
              await updatePackage(modal.editing.id, payload);
            } else {
              await createPackage(payload);
              if (payload.eventSlug && payload.eventSlug !== activeSlug) {
                setSelectedEventSlug(payload.eventSlug);
              }
            }
          }}
        />
      )}

      {viewingPackage && (
        <PackageViewModal
          pkg={viewingPackage}
          eventName={
            events.find((e) => e.slug === viewingPackage.eventSlug)?.name ||
            viewingPackage.event?.name
          }
          onClose={() => setViewingPackage(null)}
          onEdit={() => {
            const p = viewingPackage;
            setViewingPackage(null);
            openEdit(p);
          }}
        />
      )}
    </AdminLayout>
  );
}

const ICON_THEMES: Record<PackageIconType, { bg: string; color: string; border: string }> = {
  AWARD: { bg: "bg-[#FFF6D6]", color: "#B38600", border: "border-[#FDE68A]" },
  TICKET: { bg: "bg-[#E6EEFC]", color: "#1E4FB8", border: "border-[#BFDBFE]" },
  PRESENTATION: { bg: "bg-[#EDE9FE]", color: "#6D28D9", border: "border-[#DDD6FE]" },
  MAIL: { bg: "bg-[#FEF3C7]", color: "#D97706", border: "border-[#FDE68A]" },
};

function PackageRow({
  pkg,
  onView,
  onEdit,
  onDelete,
}: {
  pkg: EventPackage;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const displaySubBadge = pkg.subBadge || (pkg.totalSeats ? `${pkg.totalSeats} SEATS` : null);
  const theme = ICON_THEMES[pkg.iconType] ?? ICON_THEMES.TICKET;

  return (
    <div className="w-full max-w-full bg-white rounded-[20px] p-5 sm:p-6 border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 hover:border-[#1E4FB8]/30 transition-all overflow-hidden">
      <div className="flex items-center gap-4 min-w-0 flex-1">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${theme.bg} ${theme.border}`}>
          <PackageIcon type={pkg.iconType} color={theme.color} />
        </div>
        <div className="flex flex-col gap-1.5 min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <span className="font-montserrat font-bold text-base sm:text-lg text-[#0B1F44] truncate" title={pkg.name}>
              {pkg.name}
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#E6EEFC] text-[#1E4FB8] shrink-0">
              {pkg.badge}
            </span>
            {displaySubBadge && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFF6D6] text-[#B38600] shrink-0">
                {displaySubBadge}
              </span>
            )}
            {!pkg.isActive && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-500 shrink-0">
                Inactive
              </span>
            )}
            {pkg.isFeatured && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFC107] text-[#0B1F44] shrink-0">
                Featured
              </span>
            )}
          </div>
          <p className="font-chivo text-sm text-[#6B7280]">
            Price: <strong className="text-[#0B1F44] font-medium">{formatPrice(pkg.price, pkg.currency)}</strong>
            {pkg.priceNote && <span className="ml-1 text-xs text-[#94A3B8]">({pkg.priceNote})</span>}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
        <button
          type="button"
          onClick={onView}
          className="p-2 text-[#1E4FB8] hover:bg-[#E6EEFC] rounded-lg transition-colors cursor-pointer"
          aria-label="View package details"
          title="View package details"
        >
          <Image src="/icons/view.svg" alt="View" width={18} height={18} />
        </button>
        <button
          type="button"
          onClick={onEdit}
          className="p-2 text-[#1E4FB8] hover:bg-[#E6EEFC] rounded-lg transition-colors cursor-pointer"
          aria-label="Edit package"
          title="Edit package"
        >
          <Image src="/icons/edit.svg" alt="Edit" width={18} height={18} />
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
          aria-label="Delete package"
          title="Delete package"
        >
          <Image src="/icons/delete.svg" alt="Delete" width={18} height={18} />
        </button>
      </div>
    </div>
  );
}

function PackageViewModal({
  pkg,
  eventName,
  onClose,
  onEdit,
}: {
  pkg: EventPackage;
  eventName?: string;
  onClose: () => void;
  onEdit: () => void;
}) {
  const displaySubBadge = pkg.subBadge || (pkg.totalSeats ? `${pkg.totalSeats} SEATS` : null);
  const theme = ICON_THEMES[pkg.iconType] ?? ICON_THEMES.TICKET;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white w-full max-w-2xl max-h-[calc(100vh-32px)] overflow-y-auto rounded-[24px] shadow-2xl p-6 sm:p-8 flex flex-col gap-6 border border-[#E2E8F0]">
        <div className="flex items-start justify-between pb-4 border-b border-[#F1F5F9] gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${theme.bg} ${theme.border}`}>
              <PackageIcon type={pkg.iconType} color={theme.color} />
            </div>
            <div className="flex flex-col min-w-0">
              <h2 className="font-montserrat font-bold text-xl text-[#0B1F44] truncate" title={pkg.name}>
                {pkg.name}
              </h2>
              <div className="flex items-center gap-2 flex-wrap mt-1">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#E6EEFC] text-[#1E4FB8]">
                  {pkg.badge}
                </span>
                {displaySubBadge && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFF6D6] text-[#B38600]">
                    {displaySubBadge}
                  </span>
                )}
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    pkg.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {pkg.isActive ? "Active" : "Inactive"}
                </span>
                {pkg.isFeatured && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFC107] text-[#0B1F44]">
                    Featured
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#94A3B8] hover:text-[#0B1F44] p-1 cursor-pointer transition-colors shrink-0"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
            <span className="font-chivo text-xs font-semibold text-[#64748B] uppercase tracking-wider">
              Price & Payment
            </span>
            <div className="font-montserrat font-bold text-2xl text-[#0B1F44]">
              {formatPrice(pkg.price, pkg.currency)}
            </div>
            {pkg.priceNote && (
              <span className="font-chivo text-xs text-[#6B7280]">{pkg.priceNote}</span>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-1">
            <span className="font-chivo text-xs font-semibold text-[#64748B] uppercase tracking-wider">
              Associated Event
            </span>
            <div className="font-montserrat font-bold text-base text-[#0B1F44] truncate">
              {eventName || pkg.eventSlug}
            </div>
            <span className="font-chivo text-xs text-[#6B7280]">
              Slug: <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">{pkg.eventSlug}</code>
            </span>
          </div>
        </div>

        {pkg.notice && (
          <div className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex flex-col gap-1">
            <span className="font-chivo text-xs font-bold text-[#B45309] uppercase tracking-wider">
              Featured Notice
            </span>
            <p className="font-chivo text-sm text-[#92400E] leading-relaxed">
              {pkg.notice}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="font-chivo text-xs font-semibold text-[#0B1F44] uppercase tracking-wider">
              Package Features ({pkg.features?.length || 0})
            </span>
            <span className="font-chivo text-xs text-[#64748B]">
              Display order: {pkg.order}
            </span>
          </div>

          {!pkg.features || pkg.features.length === 0 ? (
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-center text-sm font-chivo text-[#64748B]">
              No features specified for this package.
            </div>
          ) : (
            <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#E2E8F0] flex flex-col gap-2.5">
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
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#F1F5F9]">
          <Button type="button" variant="ghost" size="md" showIcon={false} onClick={onClose}>
            Close
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            showIcon={false}
            onClick={() => {
              onClose();
              onEdit();
            }}
          >
            Edit Package
          </Button>
        </div>
      </div>
    </div>
  );
}
