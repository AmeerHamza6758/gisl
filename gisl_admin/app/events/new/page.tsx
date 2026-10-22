"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import AdminLayout from "@/components/layout/AdminLayout";
import { toaster } from "@/lib/utils/toaster";
import Button from "@/components/ui/Button";

export default function AddEventPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [capacity, setCapacity] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) {
      toaster.error("Please fill in required fields");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      toaster.success("Event created successfully");
      router.push("/events");
    }, 600);
  };

  return (
    <AdminLayout
      title="Add Event"
      breadcrumbs={["Admin", "Events", "Add event"]}
      actions={
        <Button
          href="/events"
          variant="outline"
          size="md"
          showIcon={false}
        >
          Back to Events
        </Button>
      }
    >
      <div className="flex flex-col gap-6 w-full max-w-4xl">
        <div className="flex flex-col gap-1">
          <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-9 text-[#0B1F44]">
            Create New Event
          </h2>
          <p className="font-chivo font-normal text-[14px] leading-5 text-[#6B7280]">
            Fill out the details below to publish a new global event or conference.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border-2 border-[#D1D5DB] rounded-[20px] p-6 sm:p-8 flex flex-col gap-6 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2 sm:col-span-2">
              <label className="font-chivo font-medium text-[14px] text-[#0B1F44]">
                Event Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Global Youth Leadership Summit 2027"
                className="h-12 px-4 bg-white border-2 border-[#D1D5DB] rounded-xl font-chivo text-[15px] text-[#0B1F44] focus:outline-none focus:border-[#1E4FB8]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-chivo font-medium text-[14px] text-[#0B1F44]">
                Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Baku, Azerbaijan"
                className="h-12 px-4 bg-white border-2 border-[#D1D5DB] rounded-xl font-chivo text-[15px] text-[#0B1F44] focus:outline-none focus:border-[#1E4FB8]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-chivo font-medium text-[14px] text-[#0B1F44]">
                Capacity / Delegates
              </label>
              <input
                type="text"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                placeholder="e.g. 250 delegates"
                className="h-12 px-4 bg-white border-2 border-[#D1D5DB] rounded-xl font-chivo text-[15px] text-[#0B1F44] focus:outline-none focus:border-[#1E4FB8]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-chivo font-medium text-[14px] text-[#0B1F44]">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-12 px-4 bg-white border-2 border-[#D1D5DB] rounded-xl font-chivo text-[15px] text-[#0B1F44] focus:outline-none focus:border-[#1E4FB8]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-chivo font-medium text-[14px] text-[#0B1F44]">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="h-12 px-4 bg-white border-2 border-[#D1D5DB] rounded-xl font-chivo text-[15px] text-[#0B1F44] focus:outline-none focus:border-[#1E4FB8]"
              />
            </div>

            <div className="flex flex-col gap-2 sm:col-span-2">
              <label className="font-chivo font-medium text-[14px] text-[#0B1F44]">
                Description
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Event summary, theme, and objectives..."
                className="p-4 bg-white border-2 border-[#D1D5DB] rounded-xl font-chivo text-[15px] text-[#0B1F44] focus:outline-none focus:border-[#1E4FB8]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
            <Button
              href="/events"
              variant="outline-dark"
              size="md"
              showIcon={false}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="secondary"
              size="md"
              disabled={submitting}
              showIcon={false}
            >
              {submitting ? "Publishing..." : "Publish Event"}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
