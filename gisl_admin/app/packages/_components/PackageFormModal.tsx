"use client";

import { useState, type FormEvent } from "react";
import { Button, ArrowLeftIcon, Input, Textarea, Toggle } from "@/components/ui";
import PackageIcon from "@/components/common/PackageIcon";
import type { EventPackage, PackageIconType, PackagePayload } from "@/hooks/usePackagesAdmin";
import type { EventItem } from "@/hooks/useEventsAdmin";

interface PackageFormModalProps {
  initial: EventPackage | null;
  nextOrder: number;
  events?: EventItem[];
  defaultEventSlug?: string;
  onClose: () => void;
  onSubmit: (payload: PackagePayload) => Promise<void>;
}

const ICON_OPTIONS: { value: PackageIconType; label: string; hint: string }[] = [
  { value: "AWARD", label: "Award", hint: "Gold scheme" },
  { value: "TICKET", label: "Ticket", hint: "Royal blue scheme" },
  { value: "PRESENTATION", label: "Presentation", hint: "Navy scheme" },
  { value: "MAIL", label: "Mail", hint: "Amber scheme" },
];

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const toSlug = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export default function PackageFormModal({
  initial,
  nextOrder,
  events = [],
  defaultEventSlug = "",
  onClose,
  onSubmit,
}: PackageFormModalProps) {
  const initialEventSlug = initial?.eventSlug ?? defaultEventSlug ?? events[0]?.slug ?? "";
  const initialEvent = events.find((e) => e.slug === initialEventSlug);

  const [form, setForm] = useState({
    eventSlug: initialEventSlug,
    eventId: initial?.eventId ?? (initialEvent?.id || null),
    name: initial?.name ?? "",
    badge: initial?.badge ?? "",
    subBadge: initial?.subBadge ?? "",
    totalSeats: initial?.totalSeats ? String(initial.totalSeats) : "",
    price: initial ? (initial.price / 100).toString() : "",
    currency: initial?.currency ?? "USD",
    priceNote: initial?.priceNote ?? "",
    notice: initial?.notice ?? "",
    features: initial?.features.join("\n") ?? "",
    iconType: initial?.iconType ?? ("TICKET" as PackageIconType),
    order: initial?.order ?? nextOrder,
    isFeatured: initial?.isFeatured ?? false,
    isActive: initial?.isActive ?? true,
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const priceInCents = Math.round(Number(form.price) * 100);

    const generatedSlug = toSlug(form.badge) || toSlug(form.name);
    const slug = ((initial ? initial.slug : "") || generatedSlug).trim();

    if (!slug) {
      return setError("Please provide a badge name or package name to generate a valid slug.");
    }
    if (!SLUG_PATTERN.test(slug)) {
      return setError("Generated slug contains invalid characters. Please check the badge name.");
    }
    if (!Number.isFinite(priceInCents) || priceInCents < 0) {
      return setError("Please enter a valid price.");
    }

    const totalSeatsNum = form.totalSeats.trim() ? Number(form.totalSeats) : null;
    if (totalSeatsNum !== null && (!Number.isInteger(totalSeatsNum) || totalSeatsNum < 1)) {
      return setError("Total seats must be a positive integer.");
    }

    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({
        eventSlug: form.eventSlug,
        eventId: form.eventId,
        slug,
        name: form.name.trim(),
        badge: form.badge.trim(),
        subBadge: form.subBadge.trim() ? form.subBadge.trim() : null,
        totalSeats: totalSeatsNum !== null ? totalSeatsNum : null,
        price: priceInCents,
        currency: form.currency.trim().toUpperCase(),
        priceNote: form.priceNote.trim() ? form.priceNote.trim() : null,
        notice: form.isFeatured && form.notice.trim() ? form.notice.trim() : null,
        features: form.features.split("\n").map((f) => f.trim()).filter(Boolean),
        iconType: form.iconType,
        order: Number(form.order) || 0,
        isFeatured: form.isFeatured,
        isActive: form.isActive,
      });
      onClose();
    } catch {
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white w-full max-w-3xl max-h-[calc(100vh-32px)] overflow-y-auto rounded-[24px] shadow-2xl p-6 sm:p-8 flex flex-col gap-6 border border-[#E2E8F0]">
        <div className="flex items-center justify-between pb-4 border-b border-[#F1F5F9]">
          <h2 className="font-montserrat font-bold text-xl text-[#0B1F44]">
            {initial ? "Edit package" : "Create package"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-[#94A3B8] hover:text-[#0B1F44] p-1 cursor-pointer transition-colors"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-chivo text-sm">
          {events.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <label className="font-chivo text-xs font-semibold text-[#0B1F44] uppercase tracking-wider">
                Choose Event <span className="text-red-500">*</span>
              </label>
              <select
                value={form.eventSlug}
                onChange={(e) => {
                  const slug = e.target.value;
                  const selected = events.find((ev) => ev.slug === slug);
                  set("eventSlug", slug);
                  set("eventId", selected ? selected.id : null);
                }}
                className="h-11 px-3.5 bg-white border border-[#D1D5DB] rounded-xl font-chivo text-sm text-[#0B1F44] outline-none focus:border-[#1E4FB8] focus:ring-2 focus:ring-[#1E4FB8]/10 cursor-pointer shadow-xs"
              >
                {events.map((ev) => (
                  <option key={ev.id} value={ev.slug}>
                    {ev.shortName || ev.name} ({ev.slug}) [{ev.status}]
                  </option>
                ))}
              </select>
              <span className="font-chivo text-xs text-[#94A3B8]">
                Select which event this package is for.
              </span>
            </div>
          )}

          <Input
            label="Package name"
            required
            maxLength={200}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="e.g. Participate in the World Sustainability Forum"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Badge Name"
              required
              maxLength={100}
              value={form.badge}
              onChange={(e) => set("badge", e.target.value)}
              placeholder="e.g. Fully Funded"
              helperText={`Displayed on package cards and tables${initial?.slug
                ? ` · URL slug: ${initial.slug}`
                : toSlug(form.badge)
                  ? ` · Auto-slug: ?tier=${toSlug(form.badge)}`
                  : ""
                }`}
            />
            <Input
              label="Display order"
              type="number"
              min="0"
              value={form.order}
              onChange={(e) => set("order", Number(e.target.value))}
              helperText="Lower numbers appear first"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Price"
              required
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => set("price", e.target.value)}
              helperText="In dollars, e.g. 18.49"
            />
            <Input
              label="Currency"
              required
              maxLength={3}
              minLength={3}
              value={form.currency}
              onChange={(e) => set("currency", e.target.value.toUpperCase())}
            />
            <Input
              label="Price note"
              maxLength={150}
              value={form.priceNote}
              onChange={(e) => set("priceNote", e.target.value)}
              placeholder="Application fee"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Sub-badge"
              maxLength={100}
              value={form.subBadge}
              onChange={(e) => set("subBadge", e.target.value)}
              placeholder="e.g. Limited places"
              helperText="Custom tag text (e.g. Limited places). If empty, displays '{N} SEATS' if set"
            />
            <Input
              label="Total Seats"
              type="number"
              min="1"
              value={form.totalSeats}
              onChange={(e) => set("totalSeats", e.target.value)}
              placeholder="e.g. 100"
              helperText="e.g. 100. Displayed automatically if no custom sub-badge is entered"
            />
          </div>



          <Textarea
            label="Features"
            rows={5}
            value={form.features}
            onChange={(e) => set("features", e.target.value)}
            helperText="One per line — shown on the card and the apply page"
          />

          <div className="flex flex-col gap-1.5">
            <span className="font-chivo text-sm font-semibold text-[#0B1F44]">Card Icon & Theme</span>
            <span className="font-chivo text-xs text-[#94A3B8]">Visual style and icon displayed on the card</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {ICON_OPTIONS.map((o) => {
                const active = form.iconType === o.value;
                return (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => set("iconType", o.value)}
                    className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left cursor-pointer ${active
                      ? "border-[#1E4FB8] bg-[#E6EEFC]/50 text-[#0B1F44] shadow-xs"
                      : "border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#CBD5E1]"
                      }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${active ? "bg-[#1E4FB8] text-white" : "bg-[#F1F5F9] text-[#64748B]"
                        }`}
                    >
                      <PackageIcon type={o.value} color={active ? "#FFFFFF" : "#64748B"} size={18} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-montserrat font-bold text-xs leading-4">{o.label}</span>
                      <span className="font-chivo text-[11px] text-[#94A3B8] truncate">{o.hint}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Toggle
              id="isFeatured"
              label="Featured (large card)"
              checked={form.isFeatured}
              onChange={(v) => set("isFeatured", v)}
            />
            <Toggle
              id="isActive"
              label="Active (open for applications)"
              checked={form.isActive}
              onChange={(v) => set("isActive", v)}
            />
          </div>

          {form.isFeatured && (
            <div className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex flex-col gap-2 transition-all">
              <Textarea
                label="Featured Note / Notice"
                rows={2}
                maxLength={1000}
                value={form.notice}
                onChange={(e) => set("notice", e.target.value)}
                placeholder="e.g. Fully funded places are limited and awarded through the official selection process..."
                helperText="Notice note displayed at the bottom of the featured card on the website"
                className="bg-white"
              />
            </div>
          )}

          {error && <p role="alert" className="text-sm font-medium text-[#DC2626]">{error}</p>}

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#F1F5F9]">
            <Button
              type="button"
              variant="outline-gray"
              size="md"
              iconPosition="left"
              icon={<ArrowLeftIcon size={18} />}
              onClick={onClose}
            >
              Back
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={submitting} showIcon={false}>
              {submitting ? "Saving..." : initial ? "Save changes" : "Save package"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
