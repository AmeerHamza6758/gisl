"use client";

import React, { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import Pagination from "@/components/ui/Pagination";
import Button from "@/components/ui/Button";
import { toaster } from "@/lib/utils/toaster";

interface EventItem {
  id: string;
  title: string;
  location: string;
  date: string;
  capacity: string;
  status: "Upcoming" | "Completed" | "Draft";
}

const INITIAL_EVENTS: EventItem[] = [
  {
    id: "evt-1",
    title: "Global Youth Leadership Summit 2027",
    location: "Baku, Azerbaijan",
    date: "12-16 Aug 2027",
    capacity: "250 delegates",
    status: "Upcoming",
  },
  {
    id: "evt-2",
    title: "Sustainable Innovation Forum",
    location: "Geneva, Switzerland",
    date: "20-23 Nov 2026",
    capacity: "180 delegates",
    status: "Upcoming",
  },
  {
    id: "evt-3",
    title: "Climate Action & Youth Dialogue",
    location: "Virtual / Hybrid",
    date: "05-08 May 2026",
    capacity: "500 delegates",
    status: "Draft",
  },
];

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>(INITIAL_EVENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredEvents = events.filter((evt) =>
    evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    evt.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    toaster.success("Event deleted successfully");
  };

  return (
    <AdminLayout
      title="All events"
      breadcrumbs={["Admin", "Events", "All events"]}
      actions={
        <Button
          href="/events/new"
          variant="secondary"
          size="md"
          showIcon={false}
        >
          + Add Event
        </Button>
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

        <div className="w-full max-w-sm h-12 bg-white border-2 border-[#D1D5DB] rounded-xl px-4 flex items-center gap-3">
          <svg className="w-4 h-4 text-[#6B7280]" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.33" />
            <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events by title or location..."
            className="w-full bg-transparent font-chivo text-[15px] text-[#0B1F44] placeholder-[#868D99] focus:outline-none"
          />
        </div>

        <div className="w-full bg-white border-2 border-[#D1D5DB] rounded-[20px] overflow-hidden shadow-xs flex flex-col">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="h-11 bg-[#F4F6FA] border-b border-[#E5E7EB]">
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                    Event Title
                  </th>
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                    Location
                  </th>
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                    Date
                  </th>
                  <th className="py-3 px-4 font-chivo font-medium text-[14px] leading-5 text-[#6B7280]">
                    Capacity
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
                      <span className="font-chivo font-medium text-[14px] leading-5 text-[#0B1F44]">
                        {evt.title}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[#1A1A1A] font-chivo text-[14px]">
                      {evt.location}
                    </td>
                    <td className="py-3 px-4 text-[#1A1A1A] font-chivo text-[14px]">
                      {evt.date}
                    </td>
                    <td className="py-3 px-4 text-[#1A1A1A] font-chivo text-[14px]">
                      {evt.capacity}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg font-chivo font-medium text-[13px] ${
                        evt.status === "Upcoming"
                          ? "bg-[rgba(22,163,74,0.12)] text-[#16A34A]"
                          : "bg-gray-100 text-gray-700"
                      }`}>
                        <span className={`w-2 h-2 rounded-full ${evt.status === "Upcoming" ? "bg-[#16A34A]" : "bg-gray-500"}`} />
                        <span>{evt.status}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(evt.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete event"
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
          </div>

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
