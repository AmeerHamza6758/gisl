"use client";

import React, { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import Pagination from "@/components/ui/Pagination";
import { useContactAdmin } from "@/hooks/useContactAdmin";
import Button from "@/components/ui/Button";

const STATUS_FILTERS = [
  { label: "All", value: "" },
  { label: "New", value: "NEW" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Resolved", value: "RESOLVED" },
  { label: "Archived", value: "ARCHIVED" },
];

export default function EnquiriesPage() {
  const [selectedStatus, setSelectedStatus] = useState("");
  const {
    enquiries,
    pagination,
    isLoading,
    query,
    setQuery,
    updateStatus,
    deleteEnquiry,
  } = useContactAdmin();

  const handleFilterChange = (status: string) => {
    setSelectedStatus(status);
    setQuery({
      ...query,
      status: status || undefined,
      page: 1,
    });
  };

  return (
    <AdminLayout
      title="Messages & Enquiries"
      breadcrumbs={["Admin", "Messages", "Enquiries"]}
      actions={
        <Button
          onClick={() => setQuery({ ...query, page: 1 })}
          variant="outline"
          size="sm"
          showIcon={false}
        >
          Refresh
        </Button>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#E2E8F0]">
          <div className="flex flex-wrap items-center gap-2">
            {STATUS_FILTERS.map((f) => {
              const isSelected = selectedStatus === f.value;
              return (
                <button
                  key={f.label}
                  type="button"
                  onClick={() => handleFilterChange(f.value)}
                  className={`px-3.5 py-1.5 rounded-xl font-chivo text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#1E4FB8] text-white shadow-xs"
                      : "bg-[#F8FAFC] text-[#6B7280] hover:bg-[#E2E8F0] hover:text-[#0B1F44]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <span className="font-chivo text-xs text-[#6B7280]">
            Showing {enquiries.length} enquiries
          </span>
        </div>

        <div className="bg-white rounded-[24px] border border-[#E2E8F0] shadow-xs overflow-hidden">
          {isLoading ? (
            <div className="py-16 text-center text-sm font-chivo text-[#6B7280]">
              Loading enquiries...
            </div>
          ) : enquiries.length === 0 ? (
            <div className="py-16 text-center text-sm font-chivo text-[#6B7280]">
              No contact enquiries found for this filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                    <th className="py-4 px-6">Sender Details</th>
                    <th className="py-4 px-6">Reason</th>
                    <th className="py-4 px-6">Message</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] font-chivo text-sm">
                  {enquiries.map((e) => (
                    <tr key={e.id} className="hover:bg-[#F8FAFC]/80 transition-colors">
                      <td className="py-4 px-6 align-top">
                        <div className="flex flex-col">
                          <span className="font-montserrat font-bold text-[#0B1F44]">
                            {e.fullName}
                          </span>
                          <span className="text-xs text-[#6B7280]">{e.email}</span>
                          <span className="text-[11px] text-[#94A3B8] mt-1 font-mono">
                            Country: {e.countryCode}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6 align-top">
                        <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-[#F0F5FE] text-[#1E4FB8] border border-[#E6EEFC]">
                          {e.reason}
                        </span>
                      </td>

                      <td className="py-4 px-6 align-top max-w-md">
                        <p className="text-xs text-[#334155] leading-relaxed line-clamp-3">
                          {e.message}
                        </p>
                      </td>

                      <td className="py-4 px-6 align-top">
                        <select
                          value={e.status}
                          onChange={(ev) => updateStatus(e.id, ev.target.value)}
                          className={`text-xs font-bold rounded-lg px-2.5 py-1.5 border outline-none cursor-pointer ${
                            e.status === "NEW"
                              ? "bg-[#FFF6D6] text-[#D97706] border-[#FFD34D]"
                              : e.status === "IN_PROGRESS"
                              ? "bg-[#E6EEFC] text-[#1E4FB8] border-[#93C5FD]"
                              : e.status === "RESOLVED"
                              ? "bg-green-100 text-green-700 border-green-300"
                              : "bg-gray-100 text-gray-600 border-gray-300"
                          }`}
                        >
                          <option value="NEW">NEW</option>
                          <option value="IN_PROGRESS">IN_PROGRESS</option>
                          <option value="RESOLVED">RESOLVED</option>
                          <option value="ARCHIVED">ARCHIVED</option>
                        </select>
                      </td>

                      <td className="py-4 px-6 align-top text-right">
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm("Are you sure you want to delete this enquiry?")) {
                              deleteEnquiry(e.id);
                            }
                          }}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          aria-label="Delete enquiry"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                totalItems={pagination.total}
                itemsPerPage={pagination.limit}
                onPageChange={(p) => setQuery({ ...query, page: p })}
                itemLabel="enquiries"
              />
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
