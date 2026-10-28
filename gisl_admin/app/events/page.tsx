"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import EventLogo from "./_components/EventLogo";
import AdminLayout from "@/components/layout/AdminLayout";
import Pagination from "@/components/common/Pagination";
import { Button, Input, Dropdown, GlobalLoader } from "@/components/ui";
import { useEventsAdmin, type EventItem } from "@/hooks/useEventsAdmin";
import { formatDate } from "@/lib/format";
import { confirmDelete } from "@/lib/utils/confirm";
import EventDetailsDrawer from "./_components/EventDetailsDrawer";

const PAGE_SIZE = 10;

const APPLICATION_STATUS_OPTIONS = [
  { label: "All Application Statuses", value: "" },
  { label: "Applications Open", value: "open" },
  { label: "Applications Closed", value: "closed" },
];

const EVENT_STATUS_OPTIONS = [
  { label: "All Event Statuses", value: "" },
  { label: "Published", value: "PUBLISHED" },
  { label: "Draft", value: "DRAFT" },
  { label: "Closed", value: "CLOSED" },
];

export default function EventsPage() {
  const { events, isLoading, deleteEvent, refetch } = useEventsAdmin();

  // Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [appStatusFilter, setAppStatusFilter] = useState("");
  const [eventStatusFilter, setEventStatusFilter] = useState("");
  const [startDateFilter, setStartDateFilter] = useState("");
  const [endDateFilter, setEndDateFilter] = useState("");

  // Pagination & selection
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const hasActiveFilters = Boolean(
    searchQuery || appStatusFilter || eventStatusFilter || startDateFilter || endDateFilter
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setAppStatusFilter("");
    setEventStatusFilter("");
    setStartDateFilter("");
    setEndDateFilter("");
    setCurrentPage(1);
  };

  const filteredEvents = useMemo(() => {
    return events.filter((evt) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          evt.name.toLowerCase().includes(q) ||
          evt.shortName.toLowerCase().includes(q) ||
          evt.hostCity.toLowerCase().includes(q) ||
          evt.hostCountry.toLowerCase().includes(q) ||
          evt.slug.toLowerCase().includes(q);
        if (!matches) return false;
      }

      if (appStatusFilter === "open" && !evt.isActive) return false;
      if (appStatusFilter === "closed" && evt.isActive) return false;

      if (eventStatusFilter && evt.status !== eventStatusFilter) return false;

      if (startDateFilter && evt.startDate < startDateFilter) return false;
      if (endDateFilter && evt.endDate > endDateFilter) return false;

      return true;
    });
  }, [events, searchQuery, appStatusFilter, eventStatusFilter, startDateFilter, endDateFilter]);

  const paginatedEvents = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredEvents.slice(start, start + PAGE_SIZE);
  }, [filteredEvents, currentPage]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));

  const handleDelete = async (id: number, name: string) => {
    const confirmed = await confirmDelete({
      title: "Delete Event?",
      message: `Are you sure you want to permanently delete "${name}"? All associated packages, FAQs, and event information will be removed.`,
      itemName: name,
      confirmText: "Yes, Delete Event",
    });
    if (confirmed) {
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
        {/* Page Title & Subtitle */}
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

        {/* Top Filter Section */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 sm:p-5 flex flex-col gap-4 shadow-xs">
          {/* Row 1: Search */}
          <div className="w-full">
            <Input
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search events by name, location, or slug..."
              leftIcon={
                <svg className="w-4 h-4 text-[#6B7280]" viewBox="0 0 16 16" fill="none">
                  <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.33" />
                  <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" />
                </svg>
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block font-chivo text-xs font-semibold text-[#0B1F44] mb-1.5">
                Application Status
              </label>
              <Dropdown
                placeholder="All Application Statuses"
                options={APPLICATION_STATUS_OPTIONS}
                value={appStatusFilter}
                onChange={(val) => {
                  setAppStatusFilter(val);
                  setCurrentPage(1);
                }}
                className="!h-[46px]"
              />
            </div>

            <div>
              <label className="block font-chivo text-xs font-semibold text-[#0B1F44] mb-1.5">
                Event Status
              </label>
              <Dropdown
                placeholder="All Event Statuses"
                options={EVENT_STATUS_OPTIONS}
                value={eventStatusFilter}
                onChange={(val) => {
                  setEventStatusFilter(val);
                  setCurrentPage(1);
                }}
                className="!h-[46px]"
              />
            </div>

            <div>
              <label className="block font-chivo text-xs font-semibold text-[#0B1F44] mb-1.5">
                Start Date (From)
              </label>
              <Input
                type="date"
                value={startDateFilter}
                onChange={(e) => {
                  setStartDateFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="!h-[46px]"
              />
            </div>

            <div>
              <label className="block font-chivo text-xs font-semibold text-[#0B1F44] mb-1.5">
                End Date (To)
              </label>
              <Input
                type="date"
                value={endDateFilter}
                onChange={(e) => {
                  setEndDateFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="!h-[46px]"
              />
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs text-[#6B7280]">
              <span className="font-chivo">
                Showing <strong className="text-[#0B1F44]">{filteredEvents.length}</strong> of{" "}
                <strong className="text-[#0B1F44]">{events.length}</strong> events
              </span>
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-chivo font-medium text-[#1E4FB8] hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>✕</span> Reset all filters
              </button>
            </div>
          )}
        </div>

        <div className="w-full bg-white border border-[#E5E7EB] rounded-[20px] overflow-hidden shadow-xs flex flex-col">
          {isLoading ? (
            <div className="py-12 flex items-center justify-center">
              <GlobalLoader fullScreen={false} text="Loading events..." />
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="py-16 text-center text-sm font-chivo text-[#6B7280]">
              {hasActiveFilters
                ? "No events found matching your active filters."
                : "No events found."}
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="h-11 bg-[#F4F6FA] border-b border-[#E5E7EB]">
                    <th className="py-3 pl-4 pr-0 w-14">
                      <span className="sr-only">Logo</span>
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Event Name
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Location
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Start - End Date
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Application Status
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                      Event Status
                    </th>
                    <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280] text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {paginatedEvents.map((evt) => (
                    <tr key={evt.id} className="h-16 hover:bg-[#F9FAFB] transition-colors">
                      <td className="py-3 pl-4 pr-0 w-14">
                        <EventLogo src={evt.logoUrl} name={evt.shortName || evt.name} />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-col min-w-0">
                          <span className="font-chivo font-medium text-[14px] leading-5 text-[#0B1F44] truncate">
                            {evt.name}
                          </span>
                          {/* <span className="font-mono text-xs text-[#6B7280]">
                            {evt.shortName} · slug: {evt.slug}
                          </span> */}
                        </div>
                      </td>

                      {/* 2. Location */}
                      <td className="py-3 px-4 text-[#1A1A1A] font-chivo text-[14px]">
                        {evt.hostCity}, {evt.hostCountry}
                      </td>

                      {/* 3. Dates */}
                      <td className="py-3 px-4 text-[#1A1A1A] font-chivo text-[14px] whitespace-nowrap">
                        {formatDate(evt.startDate)} – {formatDate(evt.endDate)}
                      </td>

                      {/* 4. Application Status */}
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-chivo text-xs font-semibold ${evt.isActive
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-gray-100 text-gray-600 border border-gray-200"
                            }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${evt.isActive ? "bg-emerald-600" : "bg-gray-400"
                              }`}
                          />
                          {evt.isActive ? "Open" : "Closed"}
                        </span>
                      </td>

                      {/* 5. Event Status */}
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-chivo text-xs font-semibold ${evt.status === "PUBLISHED"
                              ? "bg-blue-50 text-[#1E4FB8] border border-blue-200"
                              : evt.status === "CLOSED"
                                ? "bg-red-50 text-red-700 border border-red-200"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${evt.status === "PUBLISHED"
                                ? "bg-[#1E4FB8]"
                                : evt.status === "CLOSED"
                                  ? "bg-red-500"
                                  : "bg-amber-500"
                              }`}
                          />
                          <span>{evt.status}</span>
                        </span>
                      </td>

                      {/* 6. Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* View details button */}
                          <button
                            type="button"
                            onClick={() => setSelectedEvent(evt)}
                            className="p-1.5 text-[#1E4FB8] hover:bg-[#E6EEFC] rounded-lg transition-colors cursor-pointer"
                            title="View event details"
                            aria-label="View event details"
                          >
                            <Image src="/icons/view.svg" alt="View" width={18} height={18} />
                          </button>

                          {/* Edit link */}
                          <Link
                            href={`/events/${evt.id}/edit`}
                            className="p-1.5 text-[#1E4FB8] hover:bg-[#E6EEFC] rounded-lg transition-colors cursor-pointer inline-flex items-center"
                            title="Edit event"
                            aria-label="Edit event"
                          >
                            <Image src="/icons/edit.svg" alt="Edit" width={18} height={18} />
                          </Link>

                          {/* Delete button */}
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

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredEvents.length}
            itemsPerPage={PAGE_SIZE}
            onPageChange={setCurrentPage}
            itemLabel="events"
          />
        </div>
      </div>

      {/* Event Details Drawer */}
      {selectedEvent && (
        <EventDetailsDrawer
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </AdminLayout>
  );
}
