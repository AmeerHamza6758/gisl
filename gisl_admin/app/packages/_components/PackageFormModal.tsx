"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import type { EventPackage, PackageIconType, PackagePayload } from "@/hooks/usePackagesAdmin";

interface PackageFormModalProps {
  initial: EventPackage | null;
  nextOrder: number;
  onClose: () => void;
  onSubmit: (payload: PackagePayload) => Promise<void>;
}

const ICON_OPTIONS: { value: PackageIconType; label: string }[] = [
  { value: "AWARD", label: "Award (featured / scholarship)" },
  { value: "TICKET", label: "Ticket (blue)" },
  { value: "PRESENTATION", label: "Presentation (navy)" },
  { value: "MAIL", label: "Mail (yellow)" },
];

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const inputClass =
  "w-full px-4 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-2 focus:border-[#1E4FB8] outline-none";

const toSlug = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Create/edit form. Price is typed in dollars and sent to the API in cents. */
export default function PackageFormModal({ initial, nextOrder, onClose, onSubmit }: PackageFormModalProps) {
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    shortName: initial?.shortName ?? "",
    slug: initial?.slug ?? "",
    badge: initial?.badge ?? "",
    subBadge: initial?.subBadge ?? "",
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
    const slug = form.slug.trim();

    if (!SLUG_PATTERN.test(slug)) {
      return setError("Slug may only contain lowercase letters, numbers and dashes.");
    }
    if (!Number.isFinite(priceInCents) || priceInCents < 0) {
      return setError("Please enter a valid price.");
    }

    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({
        slug,
        name: form.name.trim(),
        shortName: form.shortName.trim(),
        badge: form.badge.trim(),
        subBadge: form.subBadge.trim() || undefined,
        price: priceInCents,
        currency: form.currency.trim().toUpperCase(),
        priceNote: form.priceNote.trim() || undefined,
        notice: form.notice.trim() || undefined,
        features: form.features.split("\n").map((f) => f.trim()).filter(Boolean),
        iconType: form.iconType,
        order: Number(form.order) || 0,
        isFeatured: form.isFeatured,
        isActive: form.isActive,
      });
      onClose();
    } catch {
      // The hook already shows a toast; keep the modal open so nothing is lost
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white w-full max-w-2xl max-h-[calc(100vh-32px)] overflow-y-auto rounded-[24px] shadow-2xl p-6 sm:p-8 flex flex-col gap-6 border border-[#E2E8F0]">
        <div className="flex items-center justify-between pb-4 border-b border-[#F1F5F9]">
          <h2 className="font-montserrat font-bold text-xl text-[#0B1F44]">
            {initial ? "Edit package" : "Create package"}
          </h2>
          <button type="button" onClick={onClose} className="text-[#94A3B8] hover:text-[#0B1F44] p-1 cursor-pointer" aria-label="Close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-chivo text-sm">
          <Field label="Package name *">
            <input
              required
              maxLength={200}
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Participate in the World Sustainability Forum"
              className={inputClass}
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Short name *" hint="Used in price lists and the apply page">
              <input
                required
                maxLength={100}
                value={form.shortName}
                onChange={(e) => {
                  set("shortName", e.target.value);
                  if (!initial) set("slug", toSlug(e.target.value));
                }}
                placeholder="e.g. Forum Access"
                className={inputClass}
              />
            </Field>
            <Field label="Slug *" hint={initial ? "Changing it breaks existing ?tier= links" : "Used in ?tier= links"}>
              <input
                required
                maxLength={100}
                value={form.slug}
                onChange={(e) => set("slug", e.target.value.toLowerCase())}
                placeholder="forum-access"
                className={inputClass}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Badge *">
              <input required maxLength={100} value={form.badge} onChange={(e) => set("badge", e.target.value)} placeholder="FORUM ACCESS" className={inputClass} />
            </Field>
            <Field label="Sub-badge">
              <input maxLength={100} value={form.subBadge} onChange={(e) => set("subBadge", e.target.value)} placeholder="Limited places" className={inputClass} />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Field label="Price *" hint="In dollars, e.g. 18.49">
              <input required type="number" min="0" step="0.01" value={form.price} onChange={(e) => set("price", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Currency *">
              <input required maxLength={3} minLength={3} value={form.currency} onChange={(e) => set("currency", e.target.value.toUpperCase())} className={inputClass} />
            </Field>
            <Field label="Price note">
              <input maxLength={150} value={form.priceNote} onChange={(e) => set("priceNote", e.target.value)} placeholder="Application fee" className={inputClass} />
            </Field>
          </div>

          <Field label="Features" hint="One per line — shown on the card and the apply page">
            <textarea rows={6} value={form.features} onChange={(e) => set("features", e.target.value)} className={`${inputClass} resize-y`} />
          </Field>

          <Field label="Notice" hint="Optional note on the featured card">
            <textarea rows={2} maxLength={1000} value={form.notice} onChange={(e) => set("notice", e.target.value)} className={`${inputClass} resize-y`} />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Card style">
              <select value={form.iconType} onChange={(e) => set("iconType", e.target.value as PackageIconType)} className={`${inputClass} bg-white cursor-pointer`}>
                {ICON_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Display order">
              <input type="number" min="0" value={form.order} onChange={(e) => set("order", Number(e.target.value))} className={inputClass} />
            </Field>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Toggle id="isFeatured" label="Featured (large card)" checked={form.isFeatured} onChange={(v) => set("isFeatured", v)} />
            <Toggle id="isActive" label="Active (open for applications)" checked={form.isActive} onChange={(v) => set("isActive", v)} />
          </div>

          {error && <p role="alert" className="text-sm text-[#DC2626]">{error}</p>}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#F1F5F9]">
            <Button type="button" variant="ghost" size="md" showIcon={false} onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={submitting} showIcon={false}>
              {submitting ? "Saving..." : initial ? "Update package" : "Create package"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-semibold text-[#0B1F44]">{label}</span>
      {children}
      {hint && <span className="text-xs text-[#94A3B8]">{hint}</span>}
    </label>
  );
}

function Toggle({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center gap-2">
      <input type="checkbox" id={id} checked={checked} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 rounded text-[#1E4FB8]" />
      <label htmlFor={id} className="font-medium text-[#0B1F44] cursor-pointer">{label}</label>
    </div>
  );
}
