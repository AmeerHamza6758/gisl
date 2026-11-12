"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AdminLayout from "@/components/layout/AdminLayout";
import { Button, Input, GlobalLoader } from "@/components/ui";
import Pagination from "@/components/common/Pagination";
import {
  downloadDocument,
  useApplicationsAdmin,
  type Application,
  type ApplicationDocument,
  type ApplicationStatus,
  type ApplicationsQuery,
  type PaymentStatus,
  type ReviewStatus,
} from "@/hooks/useApplicationsAdmin";
import { useCountryNames } from "@/hooks/useCountryNames";
import { usePackagesAdmin } from "@/hooks/usePackagesAdmin";
import { useEventsAdmin } from "@/hooks/useEventsAdmin";
import { formatDate, formatPrice } from "@/lib/format";
import ApplicationDrawer from "./_components/ApplicationDrawer";
import DocumentPreviewModal from "./_components/DocumentPreviewModal";
import RowActions from "./_components/RowActions";
import FilterSelect from "./_components/FilterSelect";
import { APPLICATION_STATUS, PAYMENT_STATUS, StatusBadge } from "./_components/StatusBadge";

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 300;

const STATUS_FROM_URL: Record<string, ApplicationStatus> = {
  pending: "under_review",
  accepted: "approved",
  rejected: "rejected",
  unpaid: "pending_payment",
  submitted: "submitted",
  paid: "submitted", // old links
  refunded: "refunded",
};

const STATUS_OPTIONS: { value: ApplicationStatus; label: string }[] = [
  { value: "submitted", label: "Submitted" },
  { value: "under_review", label: "Under review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "pending_payment", label: "Awaiting payment" },
  { value: "refunded", label: "Refunded" },
];

const PAYMENT_OPTIONS: { value: PaymentStatus; label: string }[] = [
  { value: "succeeded", label: "Paid (Succeeded)" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

interface Filters {
  event: string;
  status: ApplicationStatus | "";
  paymentStatus: PaymentStatus | "";
  packageId: string;
  countryCode: string;
  startDate: string;
  endDate: string;
}

const NO_FILTERS: Filters = {
  event: "",
  status: "",
  paymentStatus: "",
  packageId: "",
  countryCode: "",
  startDate: "",
  endDate: "",
};

export default function ApplicationsPage() {
  return (
    <Suspense fallback={null}>
      <ApplicationsContent />
    </Suspense>
  );
}

function ApplicationsContent() {
  const searchParams = useSearchParams();
  const statusFromUrl = STATUS_FROM_URL[searchParams?.get("status") ?? ""] ?? "";

  const [filters, setFilters] = useState<Filters>({ ...NO_FILTERS, status: statusFromUrl });
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Application | null>(null);
  const [preview, setPreview] = useState<{ application: Application; document: ApplicationDocument } | null>(null);

  // Sidebar navigation (?status=…) changes the status filter
  const [urlStatus, setUrlStatus] = useState(statusFromUrl);
  if (urlStatus !== statusFromUrl) {
    setUrlStatus(statusFromUrl);
    setFilters((prev) => ({ ...prev, status: statusFromUrl }));
    setPage(1);
  }

  // Search debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const query = useMemo<ApplicationsQuery>(
    () => ({
      event: filters.event || undefined,
      status: filters.status || undefined,
      paymentStatus: filters.paymentStatus || undefined,
      packageId: filters.packageId ? Number(filters.packageId) : undefined,
      countryCode: filters.countryCode || undefined,
      startDate: filters.startDate || undefined,
      endDate: filters.endDate || undefined,
      search: search || undefined,
      page,
      limit: PAGE_SIZE,
    }),
    [filters, search, page],
  );

  const {
    data,
    isLoading,
    refresh,
    updateStatus,
    refundApplication,
    syncStripe,
    exportCsv,
  } = useApplicationsAdmin(query);

  const { events } = useEventsAdmin();
  const { packages } = usePackagesAdmin(filters.event);
  const { countries, nameOf } = useCountryNames();

  const setFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const hasFilters = Object.values(filters).some(Boolean) || Boolean(searchInput);

  const resetFilters = () => {
    setFilters(NO_FILTERS);
    setSearchInput("");
    setPage(1);
  };

  const eventOptions = useMemo(
    () => [
      { value: "", label: "All Events" },
      ...events.map((e) => ({
        value: e.slug,
        label: e.shortName || e.name,
      })),
    ],
    [events],
  );

  const handleUpdateStatus = async (application: Application, status: ReviewStatus) => {
    const ok = await updateStatus(application.id, status);
    if (ok) {
      setSelected((curr) => (curr?.id === application.id ? { ...curr, status } : curr));
    }
  };

  const handleRefund = async (application: Application, reason: string) => {
    const ok = await refundApplication(application.id, reason);
    if (ok) {
      setSelected((curr) =>
        curr?.id === application.id
          ? { ...curr, status: "refunded", paymentStatus: "refunded" }
          : curr,
      );
    }
  };

  const handleSyncStripe = async (application: Application) => {
    const ok = await syncStripe(application.id);
    if (ok) {
      refresh();
    }
  };

  return (
    <AdminLayout
      title="All applications"
      breadcrumbs={["Admin", "Applications", "All applications"]}
      actions={
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="md"
            showIcon={false}
            onClick={() => refresh()}
          >
            Refresh
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            showIcon={false}
            onClick={() => void exportCsv()}
          >
            Export CSV
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-6 w-full">
        {/* Header */}
        <div className="flex flex-col gap-1">
          <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-9 text-[#0B1F44]">
            All applications
          </h2>
          <p className="font-chivo font-normal text-[14px] leading-5 text-[#6B7280]">
            Review, approve, reject, or refund applications submitted across all events.
          </p>
        </div>

        {/* Filters Card */}
        <div className="bg-white border-2 border-[#D1D5DB] rounded-[20px] p-5 shadow-xs flex flex-col gap-4">
          {/* Top Row: Search & Dropdowns */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 w-full">
            <div className="w-full lg:w-[300px]">
              <Input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search name, email, ref..."
                aria-label="Search applications"
                leftIcon={
                  <svg className="w-4 h-4 text-[#6B7280] shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.33" />
                    <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" />
                  </svg>
                }
              />
            </div>
            {/* Bottom Row: Date Range Filters & Clear */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F1F5F9]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-chivo font-medium text-xs text-[#6B7280] uppercase tracking-wider">
                  Submission Date:
                </span>

                <div className="flex items-center gap-2">
                  <label className="font-chivo text-xs text-[#6B7280]">From</label>
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) => setFilter("startDate", e.target.value)}
                    className="bg-white border-2 border-[#D1D5DB] rounded-lg px-2.5 py-1.5 font-chivo text-xs font-medium text-[#0B1F44] focus:outline-none focus:border-[#1E4FB8] cursor-pointer"
                    title="Filter from start date"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <label className="font-chivo text-xs text-[#6B7280]">To</label>
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) => setFilter("endDate", e.target.value)}
                    className="bg-white border-2 border-[#D1D5DB] rounded-lg px-2.5 py-1.5 font-chivo text-xs font-medium text-[#0B1F44] focus:outline-none focus:border-[#1E4FB8] cursor-pointer"
                    title="Filter to end date"
                  />
                </div>

                {(filters.startDate || filters.endDate) && (
                  <span className="font-chivo text-xs text-[#1E4FB8] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                    {filters.startDate ? `From ${filters.startDate}` : ""} {filters.endDate ? `To ${filters.endDate}` : ""}
                  </span>
                )}
              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-3 py-1.5 text-[13px] font-chivo font-medium text-[#DC2626] hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                >
                  Reset all filters
                </button>
              )}
            </div>

          </div>
          <div className="flex flex-wrap items-center gap-2">
            <FilterSelect
              placeholder="All Events"
              value={filters.event}
              onChange={(v) => setFilter("event", v)}
              options={eventOptions}
            />

            <FilterSelect
              placeholder="All Packages"
              value={filters.packageId}
              onChange={(v) => setFilter("packageId", v)}
              options={packages.map((p) => ({ value: String(p.id), label: p.badge }))}
            />

            <FilterSelect
              placeholder="All Statuses"
              value={filters.status}
              onChange={(v) => setFilter("status", v as Filters["status"])}
              options={STATUS_OPTIONS}
            />

            <FilterSelect
              placeholder="All Payments"
              value={filters.paymentStatus}
              onChange={(v) => setFilter("paymentStatus", v as Filters["paymentStatus"])}
              options={PAYMENT_OPTIONS}
            />

            <FilterSelect
              placeholder="All Countries"
              value={filters.countryCode}
              onChange={(v) => setFilter("countryCode", v)}
              options={countries.map((c) => ({ value: c.code, label: c.name }))}
            />
          </div>

        </div>

        {/* Table Container */}
        <div className="w-full bg-white border-2 border-[#D1D5DB] rounded-[20px] overflow-hidden shadow-xs flex flex-col">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[960px]">
              <thead>
                <tr className="h-11 bg-[#F4F6FA] border-b border-[#E5E7EB]">
                  {["Full Name", "Email", "Phone", "Package", "Country", "Payment", "Status", "Submitted"].map((heading) => (
                    <th key={heading} className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      {heading}
                    </th>
                  ))}
                  <th className="py-3 px-4 w-[112px] text-right">
                    <span className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {isLoading ? (
                  <tr>
                    <td colSpan={8} className="py-12">
                      <GlobalLoader fullScreen={false} text="Loading applications..." />
                    </td>
                  </tr>
                ) : data.items.length === 0 ? (
                  <EmptyRow>No applications found matching your criteria.</EmptyRow>
                ) : (
                  data.items.map((app) => (
                    <tr key={app.id} className="h-16 hover:bg-[#F9FAFB] transition-colors">
                      <td className="py-3 px-4 font-chivo text-[14px] leading-5 text-[#1A1A1A]">
                        {app.fullName}
                      </td>
                      <td className="py-3 px-4 font-chivo text-[14px] leading-5 text-[#1A1A1A]">
                        {app.email}
                      </td>
                      <td className="py-3 px-4 font-chivo text-[14px] leading-5 text-[#1A1A1A]">
                        {app.phoneNumber}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-chivo font-medium text-[13px] text-[#0B1F44]">
                            {app.package?.badge ?? "—"}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[10px] uppercase bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded">
                              {app.eventSlug}
                            </span>
                            <span className="font-chivo text-[12px] text-[#6B7280]">
                              {formatPrice(app.priceMinorAtApply, app.currency)}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4 font-chivo text-[14px] leading-5 text-[#1A1A1A]">
                        {nameOf(app.countryCode)}
                      </td>

                      <td className="py-3 px-4">
                        <StatusBadge style={PAYMENT_STATUS[app.paymentStatus]} />
                      </td>

                      <td className="py-3 px-4">
                        <StatusBadge style={APPLICATION_STATUS[app.status]} />
                      </td>

                      <td className="py-3 px-4 font-chivo text-[14px] leading-5 text-[#1A1A1A]">
                        {formatDate(app.createdAt)}
                      </td>

                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <RowActions
                          applicantName={app.fullName}
                          onViewCv={() => setPreview({ application: app, document: "cv" })}
                          onViewDetails={() => setSelected(app)}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={data.page}
            totalPages={data.totalPages}
            totalItems={data.total}
            itemsPerPage={PAGE_SIZE}
            onPageChange={setPage}
            itemLabel="applications"
          />
        </div>
      </div>

      {/* Slide-over Drawer */}
      {selected && (
        <ApplicationDrawer
          application={selected}
          countryName={nameOf}
          onClose={() => setSelected(null)}
          onDownloadDocument={(document) => void downloadDocument(selected, document)}
          onViewDocument={(document) => setPreview({ application: selected, document })}
          onUpdateStatus={(status) => void handleUpdateStatus(selected, status)}
          onRefund={(reason) => void handleRefund(selected, reason)}
          onSyncStripe={() => void handleSyncStripe(selected)}
        />
      )}

      {preview && (
        <DocumentPreviewModal
          key={`${preview.application.id}-${preview.document}`}
          application={preview.application}
          document={preview.document}
          onClose={() => setPreview(null)}
        />
      )}
    </AdminLayout>
  );
}

function EmptyRow({ children }: { children: React.ReactNode }) {
  return (
    <tr>
      <td colSpan={7} className="py-12 text-center text-[#6B7280] font-chivo text-[14px]">
        {children}
      </td>
    </tr>
  );
}
