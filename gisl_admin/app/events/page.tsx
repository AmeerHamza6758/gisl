"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AdminLayout from "@/components/layout/AdminLayout";
import Pagination from "@/components/common/Pagination";
import { Button, Input } from "@/components/ui";
import { useEventsAdmin, type EventItem } from "@/hooks/useEventsAdmin";


export default function EventsPage() {
  const { events, isLoading, deleteEvent, refetch } = useEventsAdmin();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredEvents = events.filter((evt) =>
    evt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    evt.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    evt.hostCity.toLowerCase().includes(searchQuery.toLowerCase()) ||
    evt.hostCountry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = async (id: number, name: string) => {
    if (window.confirm(`Are you sure you want to delete event "${name}"?`)) {
      await deleteEvent(id);
    }
  };

  return (
    <AdminLayout
      title="All events"
      breadcrumbs={["Admin", "Events", "All events"]}
      actions={
        <div className="flex items-center gap-3">
          <Button
            onClick={() => refetch()}
            variant="outline"
            size="md"
            showIcon={false}
          >
            Refresh
          </Button>
          <Button
            href="/events/new"
            variant="secondary"
            size="md"
            showIcon={false}
          >
            + Add Event
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
          <div className="flex flex-col gap-1">
            <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-9 text-[#0B1F44]">
              Events Management
            </h2>
            <p className="font-chivo font-normal text-[14px] leading-5 text-[#6B7280]">
              Create, update, and manage global leadership events.
            </p>
          </div>
        </div>

        <div className="w-full max-w-sm">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events by title or location..."
            leftIcon={
              <svg className="w-4 h-4 text-[#6B7280]" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.33" />
                <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" />
              </svg>
            }
          />
        </div>

        <div className="w-full bg-white border-2 border-[#D1D5DB] rounded-[20px] overflow-hidden shadow-xs flex flex-col">
          {isLoading ? (
            <div className="py-16 text-center text-sm font-chivo text-[#6B7280]">
              Loading events...
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="py-16 text-center text-sm font-chivo text-[#6B7280]">
              No events found.
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="h-11 bg-[#F4F6FA] border-b border-[#E5E7EB]">
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Event Name
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Location
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Dates
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Applications
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Status
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280] text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {filteredEvents.map((evt) => (
                    <tr key={evt.id} className="h-16 hover:bg-[#F9FAFB] transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          {evt.logoUrl ? (
                            <img
                              src={evt.logoUrl}
                              alt={evt.shortName}
                              className="w-10 h-10 rounded-lg object-contain bg-[#0B1F44]/5 p-1 border border-gray-200 shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-[#E6EEFC] border border-[#1E4FB8]/20 flex items-center justify-center font-bold font-montserrat text-xs text-[#1E4FB8] shrink-0">
                              {evt.shortName?.slice(0, 3) || "EVT"}
                            </div>
                          )}
                          <div className="flex flex-col min-w-0">
                            <span className="font-chivo font-medium text-[14px] leading-5 text-[#0B1F44] truncate">
                              {evt.name}
                            </span>
                            <span className="font-mono text-xs text-[#6B7280]">
                              {evt.shortName} · slug: {evt.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[#1A1A1A] font-chivo text-[14px]">
                        {evt.hostCity}, {evt.hostCountry}
                      </td>
                      <td className="py-3 px-4 text-[#1A1A1A] font-chivo text-[14px]">
                        {evt.startDate} to {evt.endDate}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-chivo text-xs font-semibold ${
                            evt.isActive
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-gray-100 text-gray-600 border border-gray-200"
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${evt.isActive ? "bg-emerald-600" : "bg-gray-400"}`} />
                          {evt.isActive ? "Open" : "Closed"}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg font-chivo font-medium text-[13px] ${
                            evt.status === "PUBLISHED"
                              ? "bg-[rgba(22,163,74,0.12)] text-[#16A34A]"
                              : evt.status === "CLOSED"
                              ? "bg-red-50 text-red-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              evt.status === "PUBLISHED"
                                ? "bg-[#16A34A]"
                                : evt.status === "CLOSED"
                                ? "bg-red-500"
                                : "bg-gray-500"
                            }`}
                          />
                          <span>{evt.status}</span>
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/packages?event=${encodeURIComponent(evt.slug)}`}
                            className="px-2.5 py-1 text-xs font-semibold text-[#1E4FB8] bg-[#E6EEFC] hover:bg-[#D3E2FB] rounded-lg transition-colors inline-flex items-center gap-1"
                            title="Manage packages for this event"
                          >
                            Packages
                          </Link>
                          <Link
                            href={`/faqs?eventId=${evt.id}`}
                            className="px-2.5 py-1 text-xs font-semibold text-amber-800 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-lg transition-colors inline-flex items-center gap-1"
                            title="Manage FAQs for this event"
                          >
                            FAQs
                          </Link>
                          <Link
                            href={`/events/${evt.id}/edit`}
                            className="p-1.5 text-[#1E4FB8] hover:bg-[#E6EEFC] rounded-lg transition-colors cursor-pointer"
                            title="Edit event"
                            aria-label="Edit event"
                          >
                            <Image src="/icons/edit.svg" alt="Edit" width={18} height={18} />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(evt.id, evt.name)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete event"
                            aria-label="Delete event"
                          >
                            <Image src="/icons/delete.svg" alt="Delete" width={18} height={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={Math.max(1, Math.ceil(filteredEvents.length / 10))}
            totalItems={filteredEvents.length}
            itemsPerPage={10}
            onPageChange={setCurrentPage}
            itemLabel="events"
          />
        </div>
      </div>
    </AdminLayout>
  );
}

