"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui";
import type { EventItem } from "@/hooks/useEventsAdmin";
import { formatDate } from "@/lib/format";

interface EventDetailsDrawerProps {
  event: EventItem;
  onClose: () => void;
}

export default function EventDetailsDrawer({ event, onClose }: EventDetailsDrawerProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Event details for ${event.name}`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl h-full bg-white shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <header className="sticky top-0 bg-white border-b border-[#F1F5F9] p-6 flex items-start justify-between gap-4 z-10">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-mono text-xs text-[#6B7280]">slug: {event.slug}</span>
            <h2 className="font-montserrat font-bold text-xl text-[#0B1F44] truncate">
              {event.name}
            </h2>
            <div className="flex flex-wrap gap-2 pt-1">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-chivo text-xs font-semibold ${
                  event.isActive
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-gray-100 text-gray-600 border border-gray-200"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    event.isActive ? "bg-emerald-600" : "bg-gray-400"
                  }`}
                />
                Applications {event.isActive ? "Open" : "Closed"}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-chivo text-xs font-semibold ${
                  event.status === "PUBLISHED"
                    ? "bg-blue-50 text-[#1E4FB8] border border-blue-200"
                    : event.status === "CLOSED"
                    ? "bg-red-50 text-red-700 border border-red-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    event.status === "PUBLISHED"
                      ? "bg-[#1E4FB8]"
                      : event.status === "CLOSED"
                      ? "bg-red-500"
                      : "bg-amber-500"
                  }`}
                />
                {event.status}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#6B7280] hover:text-[#0B1F44] hover:bg-[#F4F6FA] rounded-lg transition-colors cursor-pointer"
            aria-label="Close drawer"
          >
            <Image src="/icons/close.svg" alt="Close" width={20} height={20} />
          </button>
        </header>

        {/* Content Body */}
        <div className="p-6 flex flex-col gap-6 flex-1">
          {/* Key Dates & Meta Info */}
          <section className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="font-chivo text-xs text-[#6B7280] block">Host Location</span>
              <span className="font-chivo font-medium text-sm text-[#0B1F44]">
                {event.hostCity}, {event.hostCountry}
              </span>
            </div>
            <div>
              <span className="font-chivo text-xs text-[#6B7280] block">Short Name</span>
              <span className="font-chivo font-medium text-sm text-[#0B1F44]">
                {event.shortName}
              </span>
            </div>
            <div>
              <span className="font-chivo text-xs text-[#6B7280] block">Event Duration</span>
              <span className="font-chivo font-medium text-sm text-[#0B1F44]">
                {formatDate(event.startDate)} – {formatDate(event.endDate)}
              </span>
            </div>
            <div>
              <span className="font-chivo text-xs text-[#6B7280] block">Application Deadline</span>
              <span className="font-chivo font-medium text-sm text-[#0B1F44]">
                {formatDate(event.applicationDeadline)}
              </span>
            </div>
            {event.resultsNotice && (
              <div className="col-span-1 sm:col-span-2">
                <span className="font-chivo text-xs text-[#6B7280] block">Results Notification</span>
                <span className="font-chivo font-medium text-sm text-[#0B1F44]">
                  {formatDate(event.resultsNotice)}
                </span>
              </div>
            )}
          </section>

          {/* Event Description */}
          <section className="flex flex-col gap-2">
            <h3 className="font-montserrat font-semibold text-sm text-[#0B1F44]">Description</h3>
            <div className="font-chivo text-sm text-[#4B5563] leading-relaxed whitespace-pre-line bg-white border border-[#E5E7EB] rounded-xl p-4">
              {event.description || "No description provided for this event."}
            </div>
          </section>

          {/* Quick Management Links */}
          <section className="flex flex-col gap-3">
            <h3 className="font-montserrat font-semibold text-sm text-[#0B1F44]">
              Associated Resources
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href={`/packages?event=${encodeURIComponent(event.slug)}`}
                className="flex items-center justify-between p-3.5 bg-white border border-[#E2E8F0] hover:border-[#1E4FB8] rounded-xl transition-all group"
              >
                <div className="flex flex-col">
                  <span className="font-chivo font-medium text-sm text-[#0B1F44] group-hover:text-[#1E4FB8]">
                    Event Packages
                  </span>
                  <span className="font-chivo text-xs text-[#6B7280]">
                    Tiers, pricing & benefits
                  </span>
                </div>
                <span className="text-[#1E4FB8] text-sm font-semibold">&rarr;</span>
              </Link>
              <Link
                href={`/faqs?eventId=${event.id}`}
                className="flex items-center justify-between p-3.5 bg-white border border-[#E2E8F0] hover:border-[#1E4FB8] rounded-xl transition-all group"
              >
                <div className="flex flex-col">
                  <span className="font-chivo font-medium text-sm text-[#0B1F44] group-hover:text-[#1E4FB8]">
                    Event FAQs
                  </span>
                  <span className="font-chivo text-xs text-[#6B7280]">
                    Manage Q&A items
                  </span>
                </div>
                <span className="text-[#1E4FB8] text-sm font-semibold">&rarr;</span>
              </Link>
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <footer className="sticky bottom-0 bg-white border-t border-[#F1F5F9] p-6 flex items-center justify-end gap-3 mt-auto">
          <Button variant="outline" size="md" showIcon={false} onClick={onClose}>
            Close
          </Button>
          <Button
            href={`/events/${event.id}/edit`}
            variant="secondary"
            size="md"
            showIcon={false}
          >
            Edit Event
          </Button>
        </footer>
      </aside>
    </div>
  );
}
