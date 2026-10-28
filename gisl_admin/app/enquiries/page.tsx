"use client";

import React, { useState } from "react";
import Image from "next/image";
import AdminLayout from "@/components/layout/AdminLayout";
import Pagination from "@/components/common/Pagination";
import { useContactAdmin, type ContactEnquiry } from "@/hooks/useContactAdmin";
import { useCountryNames } from "@/hooks/useCountryNames";
import Button from "@/components/ui/Button";
import GlobalLoader from "@/components/ui/GlobalLoader";
import { confirmDelete } from "@/lib/utils/confirm";
import EnquiryDrawer from "./_components/EnquiryDrawer";

const STATUS_FILTERS = [
  { label: "All", value: "" },
  { label: "New", value: "NEW" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Resolved", value: "RESOLVED" },
  { label: "Archived", value: "ARCHIVED" },
];

export default function EnquiriesPage() {
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<ContactEnquiry | null>(null);
  const { nameOf } = useCountryNames();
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

  const handleStatusUpdate = async (id: number, status: string) => {
    await updateStatus(id, status);
    if (selectedEnquiry && selectedEnquiry.id === id) {
      setSelectedEnquiry((prev) =>
        prev ? { ...prev, status: status as ContactEnquiry["status"] } : null
      );
    }
  };

  const handleDelete = async (id: number) => {
    await deleteEnquiry(id);
    if (selectedEnquiry && selectedEnquiry.id === id) {
      setSelectedEnquiry(null);
    }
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
                  className={`px-3.5 py-1.5 rounded-xl font-chivo text-xs font-semibold transition-all cursor-pointer ${isSelected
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
            <div className="py-12 flex items-center justify-center">
              <GlobalLoader fullScreen={false} text="Loading enquiries..." />
            </div>
          ) : enquiries.length === 0 ? (
            <div className="py-16 text-center text-sm font-chivo text-[#6B7280]">
              No contact enquiries found for this filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-sm font-bold uppercase tracking-wider text-[#6B7280]">
                    <th className="py-4 px-6 text-left">Full Name</th>
                    <th className="py-4 px-6 text-left">Email</th>
                    <th className="py-4 px-6 text-left">Country</th>
                    <th className="py-4 px-6 text-left">Reason</th>
                    <th className="py-4 px-6 text-left">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] font-chivo text-sm">
                  {enquiries.map((e) => (
                    <tr key={e.id} className="hover:bg-[#F8FAFC]/80 transition-colors">
                      <td className="py-4 px-6 text-xs text-[#0B1F44] font-medium">
                        {e.fullName}
                      </td>
                      <td className="py-4 px-6 text-xs text-[#6B7280]">{e.email}</td>

                      <td className="py-4 px-6 text-xs text-[#6B7280]">
                        {nameOf(e.countryCode)}
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-[#F0F5FE] text-[#1E4FB8] border border-[#E6EEFC]">
                          {e.reason}
                        </span>
                      </td>

                      <td className="py-4 px-6 align-middle">
                        <select
                          value={e.status}
                          onChange={(ev) => handleStatusUpdate(e.id, ev.target.value)}
                          className={`text-xs font-bold rounded-lg px-2.5 py-1.5 border outline-none cursor-pointer ${e.status === "NEW"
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

                      <td className="py-4 px-6 align-middle text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => setSelectedEnquiry(e)}
                            className="p-1.5 text-[#1E4FB8] hover:bg-[#F0F5FE] rounded-lg transition-colors cursor-pointer"
                            aria-label="View enquiry details"
                            title="View enquiry details"
                          >
                            <Image src="/icons/view.svg" alt="View" width={18} height={18} />
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              const confirmed = await confirmDelete({
                                title: "Delete Enquiry?",
                                message: `Are you sure you want to permanently delete this message from "${e.fullName}"?`,
                                itemName: `${e.fullName} (${e.email})`,
                                confirmText: "Yes, Delete Enquiry",
                              });
                              if (confirmed) {
                                handleDelete(e.id);
                              }
                            }}
                            className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            aria-label="Delete enquiry"
                            title="Delete enquiry"
                          >
                            <Image src="/icons/delete.svg" alt="Delete" width={18} height={18} />
                          </button>
                        </div>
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

      {selectedEnquiry && (
        <EnquiryDrawer
          enquiry={selectedEnquiry}
          countryName={nameOf(selectedEnquiry.countryCode)}
          onClose={() => setSelectedEnquiry(null)}
          onUpdateStatus={handleStatusUpdate}
          onDelete={handleDelete}
        />
      )}
    </AdminLayout>
  );
}

