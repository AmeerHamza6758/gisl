"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import AdminLayout from "@/components/layout/AdminLayout";
import Pagination from "@/components/ui/Pagination";
import Button from "@/components/ui/Button";
import { toaster } from "@/lib/utils/toaster";

interface Application {
  id: string;
  name: string;
  email: string;
  country: string;
  seatType: "Fully funded" | "Partly funded" | "Self-funded";
  status: "Pending" | "Accepted" | "Rejected";
  submitted: string;
}

const INITIAL_APPLICATIONS: Application[] = [
  {
    id: "app-1",
    name: "Aylin Mammadova",
    email: "aylin.m@example.com",
    country: "Azerbaijan",
    seatType: "Fully funded",
    status: "Pending",
    submitted: "14 Jan 2027",
  },
  {
    id: "app-2",
    name: "Daniel Okafor",
    email: "daniel.o@example.com",
    country: "Nigeria",
    seatType: "Self-funded",
    status: "Accepted",
    submitted: "13 Jan 2027",
  },
  {
    id: "app-3",
    name: "Sara Khan",
    email: "sara.k@example.com",
    country: "Pakistan",
    seatType: "Fully funded",
    status: "Pending",
    submitted: "13 Jan 2027",
  },
  {
    id: "app-4",
    name: "Lucas Moreau",
    email: "lucas.m@example.com",
    country: "France",
    seatType: "Partly funded",
    status: "Rejected",
    submitted: "12 Jan 2027",
  },
  {
    id: "app-5",
    name: "Mei Lin",
    email: "mei.l@example.com",
    country: "China",
    seatType: "Self-funded",
    status: "Accepted",
    submitted: "12 Jan 2027",
  },
  {
    id: "app-6",
    name: "Omar Haddad",
    email: "omar.h@example.com",
    country: "Jordan",
    seatType: "Fully funded",
    status: "Pending",
    submitted: "11 Jan 2027",
  },
  {
    id: "app-7",
    name: "Ana Silva",
    email: "ana.s@example.com",
    country: "Brazil",
    seatType: "Partly funded",
    status: "Accepted",
    submitted: "10 Jan 2027",
  },
  {
    id: "app-8",
    name: "John Mensah",
    email: "john.m@example.com",
    country: "Ghana",
    seatType: "Fully funded",
    status: "Rejected",
    submitted: "10 Jan 2027",
  },
  {
    id: "app-9",
    name: "Elif Yilmaz",
    email: "elif.y@example.com",
    country: "Türkiye",
    seatType: "Self-funded",
    status: "Pending",
    submitted: "09 Jan 2027",
  },
  {
    id: "app-10",
    name: "Priya Nair",
    email: "priya.n@example.com",
    country: "India",
    seatType: "Fully funded",
    status: "Pending",
    submitted: "08 Jan 2027",
  },
];

export default function ApplicationsPage() {
  const searchParams = useSearchParams();
  const statusParam = searchParams?.get("status");

  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>(
    statusParam ? statusParam.charAt(0).toUpperCase() + statusParam.slice(1) : "All"
  );
  const [selectedSeatType, setSelectedSeatType] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const countries = useMemo(() => {
    return ["All", ...Array.from(new Set(INITIAL_APPLICATIONS.map((a) => a.country)))];
  }, []);

  const seatTypes = ["All", "Fully funded", "Partly funded", "Self-funded"];
  const statuses = ["All", "Pending", "Accepted", "Rejected"];

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCountry =
        selectedCountry === "All" || app.country === selectedCountry;

      const matchesStatus =
        selectedStatus === "All" ||
        app.status.toLowerCase() === selectedStatus.toLowerCase();

      const matchesSeat =
        selectedSeatType === "All" || app.seatType === selectedSeatType;

      return matchesSearch && matchesCountry && matchesStatus && matchesSeat;
    });
  }, [applications, searchQuery, selectedCountry, selectedStatus, selectedSeatType]);

  const handleExportCSV = () => {
    const headers = ["ID", "Name", "Email", "Country", "Seat Type", "Status", "Submitted"];
    const rows = filteredApplications.map((a) => [
      a.id,
      `"${a.name}"`,
      `"${a.email}"`,
      `"${a.country}"`,
      `"${a.seatType}"`,
      `"${a.status}"`,
      `"${a.submitted}"`,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `applications_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toaster.success("Applications exported as CSV");
  };

  const updateStatus = (id: string, newStatus: "Pending" | "Accepted" | "Rejected") => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
    setActiveMenuId(null);
    toaster.success(`Application marked as ${newStatus}`);
  };

  return (
    <AdminLayout
      title="All applications"
      breadcrumbs={["Admin", "Applications", "All applications"]}
    >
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

          <Button
            type="button"
            variant="outline"
            size="md"
            showIcon={false}
            onClick={handleExportCSV}
          >
            Export CSV
          </Button>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full">
          <div className="relative w-full md:w-[320px] h-12 bg-white border-2 border-[#D1D5DB] rounded-xl px-4 flex items-center gap-3 focus-within:border-[#1E4FB8] transition-colors">
            <svg
              className="w-4 h-4 text-[#6B7280] shrink-0"
              viewBox="0 0 16 16"
              fill="none"
            >
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.33" />
              <path
                d="M10.5 10.5L14 14"
                stroke="currentColor"
                strokeWidth="1.33"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full bg-transparent font-chivo text-[15px] text-[#0B1F44] placeholder-[#868D99] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-[#6B7280] hover:text-[#0B1F44] p-1 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
                  <path d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="appearance-none bg-white border-2 border-[#D1D5DB] rounded-lg px-3 pr-8 py-2 font-chivo font-medium text-[14px] leading-5 text-[#0B1F44] cursor-pointer hover:border-gray-400 focus:outline-none focus:border-[#1E4FB8]"
              >
                <option value="All">Country</option>
                {countries.filter((c) => c !== "All").map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            <div className="relative">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="appearance-none bg-white border-2 border-[#D1D5DB] rounded-lg px-3 pr-8 py-2 font-chivo font-medium text-[14px] leading-5 text-[#0B1F44] cursor-pointer hover:border-gray-400 focus:outline-none focus:border-[#1E4FB8]"
              >
                <option value="All">Status</option>
                {statuses.filter((s) => s !== "All").map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            <div className="relative">
              <select
                value={selectedSeatType}
                onChange={(e) => setSelectedSeatType(e.target.value)}
                className="appearance-none bg-white border-2 border-[#D1D5DB] rounded-lg px-3 pr-8 py-2 font-chivo font-medium text-[14px] leading-5 text-[#0B1F44] cursor-pointer hover:border-gray-400 focus:outline-none focus:border-[#1E4FB8]"
              >
                <option value="All">Seat type</option>
                {seatTypes.filter((st) => st !== "All").map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {(selectedCountry !== "All" || selectedStatus !== "All" || selectedSeatType !== "All" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCountry("All");
                  setSelectedStatus("All");
                  setSelectedSeatType("All");
                  setSearchQuery("");
                }}
                className="px-3 py-2 text-[13px] font-chivo text-[#1E4FB8] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        <div className="w-full bg-white border-2 border-[#D1D5DB] rounded-[20px] overflow-hidden shadow-xs flex flex-col">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[850px]">
              <thead>
                <tr className="h-11 bg-[#F4F6FA] border-b border-[#E5E7EB]">
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280] w-[280px]">
                    <div className="flex items-center gap-2 cursor-pointer select-none">
                      <span>Applicant</span>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#868D99]">
                        <path d="M4.5 5.5L7 3L9.5 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M4.5 8.5L7 11L9.5 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </th>
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280] w-[150px]">
                    <div className="flex items-center gap-2 cursor-pointer select-none">
                      <span>Country</span>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#868D99]">
                        <path d="M4.5 5.5L7 3L9.5 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M4.5 8.5L7 11L9.5 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </th>
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280] w-[150px]">
                    <div className="flex items-center gap-2 cursor-pointer select-none">
                      <span>Seat type</span>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#868D99]">
                        <path d="M4.5 5.5L7 3L9.5 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M4.5 8.5L7 11L9.5 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </th>
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280] w-[130px]">
                    <div className="flex items-center gap-2 cursor-pointer select-none">
                      <span>Status</span>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#868D99]">
                        <path d="M4.5 5.5L7 3L9.5 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M4.5 8.5L7 11L9.5 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </th>
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280] w-[140px]">
                    <div className="flex items-center gap-2 cursor-pointer select-none">
                      <span>Submitted</span>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#1E4FB8]">
                        <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </th>
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280] w-[118px] text-right">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-[#6B7280] font-chivo text-[14px]">
                      No applications found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredApplications.map((app) => (
                    <tr
                      key={app.id}
                      className="h-16 hover:bg-[#F9FAFB] transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="flex flex-col">
                          <span className="font-chivo font-medium text-[14px] leading-5 text-[#0B1F44]">
                            {app.name}
                          </span>
                          <span className="font-chivo font-normal text-[12px] leading-4 text-[#6B7280]">
                            {app.email}
                          </span>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-chivo font-normal text-[14px] leading-5 text-[#1A1A1A]">
                          {app.country}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-chivo font-normal text-[14px] leading-5 text-[#1A1A1A]">
                          {app.seatType}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        {app.status === "Pending" && (
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[rgba(245,158,11,0.12)] text-[#F59E0B] font-chivo font-medium text-[14px] leading-5">
                            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                            <span>Pending</span>
                          </span>
                        )}
                        {app.status === "Accepted" && (
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[rgba(22,163,74,0.12)] text-[#16A34A] font-chivo font-medium text-[14px] leading-5">
                            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                            <span>Accepted</span>
                          </span>
                        )}
                        {app.status === "Rejected" && (
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[rgba(220,38,38,0.12)] text-[#DC2626] font-chivo font-medium text-[14px] leading-5">
                            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                            <span>Rejected</span>
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-chivo font-normal text-[14px] leading-5 text-[#1A1A1A]">
                          {app.submitted}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right relative">
                        <button
                          type="button"
                          onClick={() => setActiveMenuId(activeMenuId === app.id ? null : app.id)}
                          className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#0B1F44] hover:bg-[#F0F5FE] transition-colors cursor-pointer"
                          aria-label="More actions"
                        >
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <circle cx="4" cy="9" r="1.25" fill="#0B1F44" />
                            <circle cx="9" cy="9" r="1.25" fill="#0B1F44" />
                            <circle cx="14" cy="9" r="1.25" fill="#0B1F44" />
                          </svg>
                        </button>

                        {activeMenuId === app.id && (
                          <div className="absolute right-4 top-12 z-20 w-40 bg-white rounded-xl shadow-lg border border-[#D1D5DB] py-1 text-left">
                            <button
                              type="button"
                              onClick={() => updateStatus(app.id, "Accepted")}
                              className="w-full px-3 py-2 text-[13px] font-chivo text-[#16A34A] hover:bg-[#F0F5FE] flex items-center gap-2 cursor-pointer"
                            >
                              <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                              Accept Application
                            </button>
                            <button
                              type="button"
                              onClick={() => updateStatus(app.id, "Rejected")}
                              className="w-full px-3 py-2 text-[13px] font-chivo text-[#DC2626] hover:bg-[#F0F5FE] flex items-center gap-2 cursor-pointer"
                            >
                              <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                              Reject Application
                            </button>
                            <button
                              type="button"
                              onClick={() => updateStatus(app.id, "Pending")}
                              className="w-full px-3 py-2 text-[13px] font-chivo text-[#F59E0B] hover:bg-[#F0F5FE] flex items-center gap-2 cursor-pointer"
                            >
                              <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                              Mark as Pending
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={3}
            totalItems={applications.length}
            itemsPerPage={10}
            onPageChange={setCurrentPage}
            itemLabel="applications"
          />
        </div>
      </div>
    </AdminLayout>
  );
}
