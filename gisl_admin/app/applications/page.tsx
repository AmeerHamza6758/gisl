"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import AdminLayout from "@/components/layout/AdminLayout";
import { Button, Input } from "@/components/ui";
import Pagination from "@/components/common/Pagination";
import {
  useApplicationsAdmin,
  type Application,
  type ApplicationStatus,
  type ApplicationsQuery,
  type PaymentStatus,
} from "@/hooks/useApplicationsAdmin";
import { useCountryNames } from "@/hooks/useCountryNames";
import { usePackagesAdmin } from "@/hooks/usePackagesAdmin";
import { CURRENT_EVENT_SLUG } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/format";
import ApplicationDrawer from "./_components/ApplicationDrawer";
import FilterSelect from "./_components/FilterSelect";
import { APPLICATION_STATUS, PAYMENT_STATUS, StatusBadge } from "./_components/StatusBadge";

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 300;

const STATUS_FROM_URL: Record<string, ApplicationStatus> = {
  pending: "SUBMITTED",
  accepted: "ACCEPTED",
  rejected: "REJECTED",
  unpaid: "PENDING_PAYMENT",
};

const STATUS_OPTIONS = (Object.keys(APPLICATION_STATUS) as ApplicationStatus[]).map((value) => ({
  value,
  label: APPLICATION_STATUS[value].label,
}));
const PAYMENT_OPTIONS = (Object.keys(PAYMENT_STATUS) as PaymentStatus[]).map((value) => ({
  value,
  label: PAYMENT_STATUS[value].label,
}));

interface Filters {
  status: ApplicationStatus | "";
  paymentStatus: PaymentStatus | "";
  packageId: string;
  countryCode: string;
}

const NO_FILTERS: Filters = { status: "", paymentStatus: "", packageId: "", countryCode: "" };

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

  // Sidebar navigation (?status=…) changes the status filter
  const [urlStatus, setUrlStatus] = useState(statusFromUrl);
  if (urlStatus !== statusFromUrl) {
    setUrlStatus(statusFromUrl);
    setFilters((prev) => ({ ...prev, status: statusFromUrl }));
    setPage(1);
  }

  // Search is sent to the API only after the admin stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const query = useMemo<ApplicationsQuery>(
    () => ({
      event: CURRENT_EVENT_SLUG,
      status: filters.status || undefined,
      paymentStatus: filters.paymentStatus || undefined,
      packageId: filters.packageId ? Number(filters.packageId) : undefined,
      countryCode: filters.countryCode || undefined,
      search: search || undefined,
      page,
      limit: PAGE_SIZE,
    }),
    [filters, search, page],
  );

  const { data, isLoading, updateStatus, exportCsv, downloadCv } = useApplicationsAdmin(query);
  const { packages } = usePackagesAdmin(CURRENT_EVENT_SLUG);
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

  const handleUpdateStatus = async (application: Application, status: Exclude<ApplicationStatus, "PENDING_PAYMENT">) => {
    await updateStatus(application.id, status);
    setSelected((current) => (current?.id === application.id ? { ...current, status } : current));
  };

  return (
    <AdminLayout title="All applications" breadcrumbs={["Admin", "Applications", "All applications"]}>
      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
          <div className="flex flex-col gap-1">
            <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-9 text-[#0B1F44]">
              All applications
            </h2>
            <p className="font-chivo font-normal text-[14px] leading-5 text-[#6B7280]">
              Review every application submitted for your events.
            </p>
          </div>
          <Button type="button" variant="outline" size="md" showIcon={false} onClick={() => void exportCsv()}>
            Export CSV
          </Button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full">
          <div className="w-full md:w-[320px]">
            <Input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, email or reference..."
              aria-label="Search applications"
              leftIcon={
                <svg className="w-4 h-4 text-[#6B7280] shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.33" />
                  <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" />
                </svg>
              }
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <FilterSelect
              placeholder="Package"
              value={filters.packageId}
              onChange={(v) => setFilter("packageId", v)}
              options={packages.map((p) => ({ value: String(p.id), label: p.badge }))}
            />
            <FilterSelect
              placeholder="Status"
              value={filters.status}
              onChange={(v) => setFilter("status", v as Filters["status"])}
              options={STATUS_OPTIONS}
            />
            <FilterSelect
              placeholder="Payment"
              value={filters.paymentStatus}
              onChange={(v) => setFilter("paymentStatus", v as Filters["paymentStatus"])}
              options={PAYMENT_OPTIONS}
            />
            <FilterSelect
              placeholder="Country"
              value={filters.countryCode}
              onChange={(v) => setFilter("countryCode", v)}
              options={countries.map((c) => ({ value: c.code, label: c.name }))}
            />
            {hasFilters && (
              <button type="button" onClick={resetFilters} className="px-3 py-2 text-[13px] font-chivo text-[#1E4FB8] hover:underline cursor-pointer">
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="w-full bg-white border-2 border-[#D1D5DB] rounded-[20px] overflow-hidden shadow-xs flex flex-col">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[960px]">
              <thead>
                <tr className="h-11 bg-[#F4F6FA] border-b border-[#E5E7EB]">
                  {["Applicant", "Country", "Package", "Payment", "Status", "Submitted"].map((heading) => (
                    <th key={heading} className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      {heading}
                    </th>
                  ))}
                  <th className="py-3 px-4 w-[100px]">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {isLoading ? (
                  <EmptyRow>Loading applications...</EmptyRow>
                ) : data.items.length === 0 ? (
                  <EmptyRow>No applications found matching your criteria.</EmptyRow>
                ) : (
                  data.items.map((app) => (
                    <tr key={app.id} className="h-16 hover:bg-[#F9FAFB] transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex flex-col">
                          <span className="font-chivo font-medium text-[14px] leading-5 text-[#0B1F44]">{app.fullName}</span>
                          <span className="font-chivo font-normal text-[12px] leading-4 text-[#6B7280]">{app.email}</span>
                          <span className="font-mono text-[11px] leading-4 text-[#94A3B8]">{app.reference}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-chivo text-[14px] leading-5 text-[#1A1A1A]">{nameOf(app.countryCode)}</td>
                      <td className="py-3 px-4">
                        <div className="flex flex-col">
                          <span className="font-chivo text-[14px] leading-5 text-[#1A1A1A]">{app.package?.badge ?? "—"}</span>
                          <span className="font-chivo text-[12px] leading-4 text-[#6B7280]">{formatPrice(app.amount, app.currency)}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4"><StatusBadge style={PAYMENT_STATUS[app.paymentStatus]} /></td>
                      <td className="py-3 px-4"><StatusBadge style={APPLICATION_STATUS[app.status]} /></td>
                      <td className="py-3 px-4 font-chivo text-[14px] leading-5 text-[#1A1A1A]">{formatDate(app.createdAt)}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelected(app)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-chivo font-medium text-[13px] text-[#1E4FB8] hover:bg-[#F0F5FE] transition-colors cursor-pointer"
                          aria-label="View application"
                          title="View application"
                        >
                          <Image src="/icons/view.svg" alt="View" width={16} height={16} />
                          <span>View</span>
                        </button>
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

      {selected && (
        <ApplicationDrawer
          application={selected}
          countryName={nameOf(selected.countryCode)}
          onClose={() => setSelected(null)}
          onDownloadCv={() => void downloadCv(selected)}
          onUpdateStatus={(status) => void handleUpdateStatus(selected, status)}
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
