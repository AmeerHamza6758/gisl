"use client";

import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import Button from "@/components/ui/Button";
import { usePackagesAdmin, type EventPackage } from "@/hooks/usePackagesAdmin";
import { CURRENT_EVENT_SLUG } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import PackageFormModal from "./_components/PackageFormModal";

/** Participation packages (scholarships / paid tiers) for the current event */
export default function PackagesPage() {
  const { packages, isLoading, createPackage, updatePackage, deletePackage } =
    usePackagesAdmin(CURRENT_EVENT_SLUG);
  const [modal, setModal] = useState<{ open: boolean; editing: EventPackage | null }>({
    open: false,
    editing: null,
  });

  const openCreate = () => setModal({ open: true, editing: null });
  const openEdit = (pkg: EventPackage) => setModal({ open: true, editing: pkg });
  const closeModal = () => setModal({ open: false, editing: null });

  const handleDelete = (pkg: EventPackage) => {
    if (window.confirm(`Delete "${pkg.shortName}" permanently? Packages with applications can only be deactivated.`)) {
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
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-9 text-[#0B1F44]">
            Participation packages
          </h2>
          <p className="font-chivo text-[14px] leading-5 text-[#6B7280]">
            Categories applicants choose on the website for{" "}
            <span className="font-medium text-[#0B1F44]">{CURRENT_EVENT_SLUG}</span>. Prices update on the
            website immediately.
          </p>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-[24px] p-16 text-center text-sm font-chivo text-[#6B7280] border border-[#E2E8F0]">
            Loading packages...
          </div>
        ) : packages.length === 0 ? (
          <div className="bg-white rounded-[24px] p-16 text-center border border-[#E2E8F0] flex flex-col items-center gap-4">
            <p className="font-chivo text-sm text-[#6B7280]">No packages have been added yet.</p>
            <Button onClick={openCreate} variant="primary" size="sm" showIcon={false}>
              Create first package
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {packages.map((pkg) => (
              <PackageRow key={pkg.id} pkg={pkg} onEdit={() => openEdit(pkg)} onDelete={() => handleDelete(pkg)} />
            ))}
          </div>
        )}
      </div>

      {modal.open && (
        <PackageFormModal
          initial={modal.editing}
          nextOrder={packages.length}
          onClose={closeModal}
          onSubmit={(payload) =>
            modal.editing ? updatePackage(modal.editing.id, payload) : createPackage(payload)
          }
        />
      )}
    </AdminLayout>
  );
}

function PackageRow({ pkg, onEdit, onDelete }: { pkg: EventPackage; onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="bg-white rounded-[20px] p-6 border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row sm:items-start justify-between gap-6 hover:border-[#1E4FB8]/30 transition-all">
      <div className="flex flex-col gap-2 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
              pkg.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
            }`}
          >
            {pkg.isActive ? "Active" : "Inactive"}
          </span>
          {pkg.isFeatured && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FFF6D6] text-[#B38600]">
              Featured
            </span>
          )}
          <span className="font-chivo text-xs text-[#94A3B8]">
            Order: {pkg.order} · ?tier={pkg.slug}
          </span>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-montserrat font-bold text-base text-[#0B1F44]">{pkg.shortName}</h3>
          <span className="font-montserrat font-bold text-lg text-[#1E4FB8]">
            {formatPrice(pkg.price, pkg.currency)}
          </span>
          {pkg.priceNote && <span className="font-chivo text-xs text-[#6B7280]">{pkg.priceNote}</span>}
        </div>
        <p className="font-chivo text-sm text-[#4B5563]">{pkg.name}</p>
        <p className="font-chivo text-xs text-[#94A3B8]">{pkg.features.length} features</p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button type="button" onClick={onEdit} className="p-2 text-[#1E4FB8] hover:bg-[#E6EEFC] rounded-lg transition-colors cursor-pointer" aria-label="Edit package">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
        <button type="button" onClick={onDelete} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" aria-label="Delete package">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
