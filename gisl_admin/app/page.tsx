"use client";

import React from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { useContactAdmin } from "@/hooks/useContactAdmin";
import { useFaqsAdmin } from "@/hooks/useFaqsAdmin";
import { useAuth } from "@/hooks/useAuth";
import Button from "@/components/ui/Button";
import GlobalLoader from "@/components/ui/GlobalLoader";

export default function DashboardPage() {
  const { enquiries, isLoading: loadingEnquiries } = useContactAdmin({ limit: 5 });
  const { faqs, isLoading: loadingFaqs } = useFaqsAdmin(undefined, { allCategories: true });
  const { user } = useAuth();

  const newEnquiriesCount = enquiries.filter((e) => e.status === "NEW").length;
  const activeFaqsCount = faqs.filter((f) => f.isActive).length;

  return (
    <AdminLayout
      title="Dashboard"
      breadcrumbs={["Admin", "Dashboard"]}
      actions={
        <div className="flex items-center gap-3">
          <Button href="/enquiries" variant="outline" size="sm" showIcon={false}>
            View Enquiries
          </Button>
          <Button href="/faqs" variant="primary" size="sm" showIcon={false}>
            Manage FAQs
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-[20px] p-6 border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-chivo text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                Total Enquiries
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#E6EEFC] text-[#1E4FB8] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
            </div>
            <div className="mt-4">
              <span className="font-montserrat font-bold text-3xl text-[#0B1F44]">
                {loadingEnquiries ? "..." : enquiries.length}
              </span>
              <p className="font-chivo text-xs text-[#6B7280] mt-1">
                Submissions received
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[20px] p-6 border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-chivo text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                Action Required
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#FFF6D6] text-[#D97706] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
            </div>
            <div className="mt-4">
              <span className="font-montserrat font-bold text-3xl text-[#D97706]">
                {loadingEnquiries ? "..." : newEnquiriesCount}
              </span>
              <p className="font-chivo text-xs text-[#6B7280] mt-1">
                Unresolved new messages
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[20px] p-6 border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-chivo text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                Active FAQs
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#E6EEFC] text-[#1E4FB8] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
            </div>
            <div className="mt-4">
              <span className="font-montserrat font-bold text-3xl text-[#0B1F44]">
                {loadingFaqs ? "..." : activeFaqsCount}
              </span>
              <p className="font-chivo text-xs text-[#6B7280] mt-1">
                Published on website
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[20px] p-6 border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-chivo text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                Logged In Role
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#0B1F44] text-[#FFC107] flex items-center justify-center font-bold text-sm">
                {user?.isSuperAdmin || user?.role === "SUPER_ADMIN" ? "SA" : "A"}
              </div>
            </div>
            <div className="mt-4">
              <span className="font-montserrat font-bold text-xl text-[#0B1F44] block truncate">
                {user?.isSuperAdmin || user?.role === "SUPER_ADMIN" ? "Super Admin" : "Admin"}
              </span>
              <p className="font-chivo text-xs text-[#28A745] font-semibold mt-1">
                Active Session
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-[24px] p-6 sm:p-8 border border-[#E2E8F0] shadow-xs flex flex-col">
            <div className="flex items-center justify-between pb-6 border-b border-[#F1F5F9]">
              <div>
                <h2 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                  Recent Enquiries
                </h2>
                <p className="font-chivo text-xs text-[#6B7280] mt-0.5">
                  Latest messages submitted from contact form
                </p>
              </div>
              <Button href="/enquiries" variant="ghost" size="sm" showIcon={false}>
                View All
              </Button>
            </div>

            <div className="divide-y divide-[#F1F5F9] overflow-x-auto">
              {loadingEnquiries ? (
                <div className="py-6 flex items-center justify-center">
                  <GlobalLoader fullScreen={false} text="Loading enquiries..." />
                </div>
              ) : enquiries.length === 0 ? (
                <div className="py-8 text-center text-sm text-[#6B7280]">
                  No enquiries yet.
                </div>
              ) : (
                enquiries.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors rounded-xl px-2"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="font-montserrat font-semibold text-sm text-[#0B1F44] truncate">
                        {item.fullName}
                      </span>
                      <span className="font-chivo text-xs text-[#6B7280] truncate">
                        {item.email} · {item.reason}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wider ${
                          item.status === "NEW"
                            ? "bg-[#FFF6D6] text-[#D97706]"
                            : item.status === "IN_PROGRESS"
                            ? "bg-[#E6EEFC] text-[#1E4FB8]"
                            : item.status === "RESOLVED"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between pb-6 border-b border-[#F1F5F9]">
                <div>
                  <h2 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                    FAQs Overview
                  </h2>
                  <p className="font-chivo text-xs text-[#6B7280] mt-0.5">
                    Live questions & answers
                  </p>
                </div>
                <Button href="/faqs" variant="ghost" size="sm" showIcon={false}>
                  Edit
                </Button>
              </div>

              <div className="flex flex-col gap-3">
                {loadingFaqs ? (
                  <div className="py-6 flex items-center justify-center">
                    <GlobalLoader fullScreen={false} text="Loading FAQs..." />
                  </div>
                ) : faqs.length === 0 ? (
                  <div className="py-6 text-center text-sm text-[#6B7280]">
                    No FAQs registered.
                  </div>
                ) : (
                  faqs.slice(0, 4).map((f) => (
                    <div
                      key={f.id}
                      className="p-3.5 rounded-xl border border-[#E2E8F0] hover:border-[#1E4FB8]/40 transition-colors flex flex-col gap-1"
                    >
                      <span className="font-montserrat font-semibold text-xs text-[#0B1F44] line-clamp-1">
                        {f.question}
                      </span>
                      <span className="font-chivo text-[11px] text-[#6B7280] line-clamp-1">
                        Order {f.order} · {f.isActive ? "Published" : "Draft"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <Button
              href="/faqs"
              variant="secondary"
              size="md"
              className="w-full mt-6"
            >
              Manage All FAQs
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
