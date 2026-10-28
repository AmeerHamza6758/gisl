"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import AdminLayout from "@/components/layout/AdminLayout";
import { toaster } from "@/lib/utils/toaster";
import {
  Button,
  ArrowLeftIcon,
  Input,
  Textarea,
  Toggle,
  Dropdown,
  CountryDropdown,
  ImageUpload,
  GlobalLoader,
  type DropdownOption,
} from "@/components/ui";
import { useEventsAdmin, type EventStatus, type EventItem } from "@/hooks/useEventsAdmin";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";

const STATUS_OPTIONS: DropdownOption[] = [
  { label: "Draft (Hidden from website)", value: "DRAFT" },
  { label: "Published (Live on website)", value: "PUBLISHED" },
  { label: "Closed (Completed / Archived)", value: "CLOSED" },
];

function EditEventContent() {
  const params = useParams();
  const router = useRouter();
  const eventId = params?.id ? Number(params.id) : null;
  const { updateEvent } = useEventsAdmin();

  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [shortName, setShortName] = useState("");
  const [slug, setSlug] = useState("");
  const [hostCountry, setHostCountry] = useState("");
  const [hostCity, setHostCity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [applicationDeadline, setApplicationDeadline] = useState("");
  const [resultsNotice, setResultsNotice] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoUrl, setLogoUrl] = useState("");
  const [status, setStatus] = useState<EventStatus>("DRAFT");
  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!eventId) return;

    let ignore = false;
    http
      .get<EventItem>(ENDPOINTS.ADMIN_EVENTS.DETAIL(eventId))
      .then((res) => {
        if (ignore || !res.data) return;
        const ev = res.data;
        setName(ev.name || "");
        setShortName(ev.shortName || "");
        setSlug(ev.slug || "");
        setHostCountry(ev.hostCountry || "");
        setHostCity(ev.hostCity || "");
        setStartDate(ev.startDate ? ev.startDate.slice(0, 10) : "");
        setEndDate(ev.endDate ? ev.endDate.slice(0, 10) : "");

        if (ev.applicationDeadline) {
          const d = new Date(ev.applicationDeadline);
          if (!isNaN(d.getTime())) {
            const pad = (n: number) => String(n).padStart(2, "0");
            const localIso = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
            setApplicationDeadline(localIso);
          }
        }

        setResultsNotice(ev.resultsNotice || "");
        setLogoUrl(ev.logoUrl || "");
        setStatus(ev.status || "DRAFT");
        setIsActive(ev.isActive ?? true);
        setIsFeatured(ev.isFeatured ?? false);
        setDescription(ev.description || "");
      })
      .catch((err) => {
        if (!ignore) {
          toaster.error(err instanceof Error ? err.message : "Failed to load event details");
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [eventId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventId) return;

    if (
      !name.trim() ||
      !shortName.trim() ||
      !hostCountry.trim() ||
      !hostCity.trim() ||
      !startDate ||
      !endDate ||
      !applicationDeadline ||
      !description.trim()
    ) {
      toaster.error("Please fill in all required fields");
      return;
    }

    setSubmitting(true);
    try {
      let logoToSave = logoUrl.trim() || undefined;

      if (logoFile) {
        const formData = new FormData();
        formData.append("file", logoFile);
        const uploadRes = await http.post<{ url: string }>(
          ENDPOINTS.ADMIN_UPLOAD,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        if (uploadRes.data?.url) {
          logoToSave = uploadRes.data.url;
        }
      }

      await updateEvent(eventId, {
        name: name.trim(),
        shortName: shortName.trim(),
        slug: slug.trim() || undefined,
        hostCountry: hostCountry.trim(),
        hostCity: hostCity.trim(),
        startDate,
        endDate,
        applicationDeadline: new Date(applicationDeadline).toISOString(),
        resultsNotice: resultsNotice.trim() || undefined,
        logoUrl: logoToSave,
        status,
        isActive,
        isFeatured,
        description: description.trim(),
      });
      router.push("/events");
    } catch {
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout
      title="Edit Event"
      breadcrumbs={["Admin", "Events", "Edit event"]}
      actions={
        <div className="flex items-center gap-2.5">
          <Button
            href={`/packages?event=${encodeURIComponent(slug)}`}
            variant="outline"
            size="md"
            showIcon={false}
          >
            Manage Packages
          </Button>
          <Button
            href={`/faqs?eventId=${eventId}`}
            variant="outline"
            size="md"
            showIcon={false}
          >
            Manage FAQs
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-6 w-full max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              href="/events"
              variant="outline-gray"
              size="sm"
              iconPosition="left"
              icon={<ArrowLeftIcon size={16} />}
            >
              Back
            </Button>
            <div className="flex flex-col gap-0.5">
              <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-9 text-[#0B1F44]">
                Edit Event: {name || `#${eventId}`}
              </h2>
              <p className="font-chivo font-normal text-[14px] leading-5 text-[#6B7280]">
                Update event information, dates, deadline, branding, and description.
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="bg-white border border-[#E2E8F0] rounded-[24px] p-12 flex items-center justify-center">
            <GlobalLoader fullScreen={false} text="Loading event details..." />
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#E2E8F0] rounded-[24px] p-6 sm:p-10 flex flex-col gap-8 shadow-xs"
          >
            {/* Section 1: Basic Information */}
            <div className="flex flex-col gap-5">
              <div className="pb-3 border-b border-[#F1F5F9]">
                <h3 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                  1. Basic Information
                </h3>
                <p className="font-chivo text-xs text-[#6B7280]">
                  Event title, display short name, URL slug, and publication status.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Event Full Name / Title"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. World Sustainability Forum 2027"
                  containerClassName="sm:col-span-2"
                />

                <Input
                  label="Short Name / Code"
                  required
                  value={shortName}
                  onChange={(e) => setShortName(e.target.value)}
                  placeholder="e.g. WSF 2027"
                  helperText="Used for badges and breadcrumbs"
                />

                <Input
                  label="URL Slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. wsf-2027"
                  helperText="Unique identifier in page URLs (/events/wsf-2027)"
                />

                <Dropdown
                  label="Event Status"
                  required
                  options={STATUS_OPTIONS}
                  value={status}
                  onChange={(val) => setStatus(val as EventStatus)}
                  helperText="Controls visibility on the public website"
                  containerClassName="sm:col-span-2"
                />
              </div>
            </div>

            {/* Section 2: Event Logo & Branding */}
            <div className="flex flex-col gap-5">
              <div className="pb-3 border-b border-[#F1F5F9]">
                <h3 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                  2. Event Logo & Branding
                </h3>
                <p className="font-chivo text-xs text-[#6B7280]">
                  Official emblem or logo picture displayed across headers and application cards.
                </p>
              </div>

              <ImageUpload
                id="event-logo-upload-edit"
                label="Event Logo Picture"
                file={logoFile}
                value={logoUrl}
                onChange={(file, previewUrl) => {
                  setLogoFile(file);
                  setLogoUrl(previewUrl || "");
                }}
                onRemove={() => {
                  setLogoFile(null);
                  setLogoUrl("");
                }}
                helperText="Upload event emblem (SVG, PNG, JPG, or WebP). Cloud URL will be saved to the database."
              />
            </div>

            {/* Section 3: Location & Schedule */}
            <div className="flex flex-col gap-5">
              <div className="pb-3 border-b border-[#F1F5F9]">
                <h3 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                  3. Location & Schedule
                </h3>
                <p className="font-chivo text-xs text-[#6B7280]">
                  Where and when the event will take place.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <CountryDropdown
                  label="Host Country"
                  required
                  value={hostCountry}
                  onChange={(val) => setHostCountry(val)}
                  placeholder="Select host country"
                />

                <Input
                  label="Host City"
                  required
                  value={hostCity}
                  onChange={(e) => setHostCity(e.target.value)}
                  placeholder="e.g. Baku"
                />

                <Input
                  label="Event Start Date"
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />

                <Input
                  label="Event End Date"
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />

                <Input
                  label="Application Deadline"
                  type="datetime-local"
                  required
                  value={applicationDeadline}
                  onChange={(e) => setApplicationDeadline(e.target.value)}
                  helperText="Drives the live countdown timer on the event page"
                />

                <Input
                  label="Results Notice Text"
                  value={resultsNotice}
                  onChange={(e) => setResultsNotice(e.target.value)}
                  placeholder="e.g. Results are announced within one week after the deadline."
                  helperText="Displayed next to the green checkmark in the hero section"
                />
              </div>
            </div>

            {/* Section 4: Event Overview */}
            <div className="flex flex-col gap-5">
              <div className="pb-3 border-b border-[#F1F5F9]">
                <h3 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                  4. About the Event
                </h3>
                <p className="font-chivo text-xs text-[#6B7280]">
                  Full event description and overview displayed on the event detail page.
                </p>
              </div>

              <Textarea
                label="About the Event (Description)"
                required
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter comprehensive event overview. Line breaks and paragraphs are preserved..."
              />
            </div>

            {/* Section 5: Visibility & Publication */}
            <div className="flex flex-col gap-5">
              <div className="pb-3 border-b border-[#F1F5F9]">
                <h3 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                  5. Publication & Visibility
                </h3>
                <p className="font-chivo text-xs text-[#6B7280]">
                  Control application availability and homepage feature status.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8FAFC] border border-[#E2E8F0] p-5 rounded-2xl">
                <Toggle
                  id="toggle-applications-open-edit"
                  label="Applications Open"
                  hint="When ON, displays 'Applications open' badge in event hero"
                  checked={isActive}
                  onChange={setIsActive}
                />
                <Toggle
                  id="toggle-featured-homepage-edit"
                  label="Featured on Homepage"
                  hint="When ON, highlights this event in the Homepage Featured card"
                  checked={isFeatured}
                  onChange={setIsFeatured}
                />
              </div>
            </div>

            {/* Section 6: Action Buttons */}
            <div className="flex items-center justify-between gap-4 pt-6 border-t border-[#F1F5F9]">
              <Button
                href="/events"
                variant="outline-gray"
                size="md"
                iconPosition="left"
                icon={<ArrowLeftIcon size={18} />}
              >
                Back
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={submitting}
                showIcon={false}
              >
                {submitting ? "Saving Changes..." : "Save Changes"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </AdminLayout>
  );
}

export default function EditEventPage() {
  return (
    <React.Suspense
      fallback={
        <AdminLayout title="Edit Event">
          <div className="p-12 flex items-center justify-center">
            <GlobalLoader fullScreen={false} text="Loading event..." />
          </div>
        </AdminLayout>
      }
    >
      <EditEventContent />
    </React.Suspense>
  );
}

