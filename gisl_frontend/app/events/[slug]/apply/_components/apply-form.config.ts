import type { ReferralSource } from "@/lib/api/applications";
import type { EventData } from "@/lib/api/events";
import { COUNTRIES } from "@/lib/countries";
import { formatLongDate } from "@/lib/format";

export interface KeyDateItem {
  id: string;
  date: string;
  title: string;
  icon: "clock" | "check" | "calendar";
}

export interface HelpContact {
  email: string;
  phone: string;
  phoneDisplay: string;
  hours: string;
}

/** Same rules as the backend's CreateApplicationDto */
export const CV_MAX_SIZE_BYTES = 10 * 1024 * 1024;
export const MOTIVATION_MIN_LENGTH = 20;
export const MOTIVATION_MAX_LENGTH = 2000;

/** Benefits shown before the "+ N more benefits" toggle */
export const VISIBLE_BENEFITS = 6;

export const COUNTRY_OPTIONS = COUNTRIES.map((c) => ({ value: c.code, label: c.name }));

export const REFERRAL_OPTIONS: { value: ReferralSource; label: string }[] = [
  { value: "SOCIAL_MEDIA", label: "Social Media (LinkedIn, Instagram, X)" },
  { value: "UNIVERSITY", label: "University or Professor Recommendation" },
  { value: "PEER_REFERRAL", label: "Colleague or Peer Referral" },
  { value: "ONLINE_SEARCH", label: "Online Search (Google)" },
  { value: "NEWSLETTER", label: "Email Newsletter" },
  { value: "PARTNER_ORGANIZATION", label: "Partner Organization" },
  { value: "OTHER", label: "Other" },
];

export const PHONE_PREFIX_OPTIONS = [
  { label: "+1 (US/CA)", value: "+1" },
  { label: "+44 (UK)", value: "+44" },
  { label: "+994 (AZ)", value: "+994" },
  { label: "+92 (PK)", value: "+92" },
  { label: "+91 (IN)", value: "+91" },
  { label: "+49 (DE)", value: "+49" },
  { label: "+33 (FR)", value: "+33" },
  { label: "+971 (UAE)", value: "+971" },
  { label: "+966 (SA)", value: "+966" },
  { label: "+61 (AU)", value: "+61" },
  { label: "+90 (TR)", value: "+90" },
];

/** Sidebar "Key dates" from the event; rows without a date are left out */
export function buildKeyDates(event: EventData | null): KeyDateItem[] {
  if (!event) return [];
  const where = event.hostCity ? ` in ${event.hostCity}` : "";
  const deadline = formatLongDate(event.applicationDeadline);

  const items: KeyDateItem[] = [
    { id: "deadline", date: deadline, title: "Application deadline", icon: "clock" },
    {
      id: "results",
      // Admin-set notice wins; otherwise the default review window
      date: event.resultsNotice?.trim() || "Within 1 week",
      title: "Results by email after the deadline",
      icon: "check",
    },
    { id: "start", date: formatLongDate(event.startDate), title: `Forum starts${where}`, icon: "calendar" },
    { id: "end", date: formatLongDate(event.endDate), title: "Forum ends", icon: "calendar" },
  ];
  // Results only make sense once there's a deadline to count from
  return items.filter((item) => item.date && (item.id !== "results" || deadline));
}

export const DEFAULT_HELP: HelpContact = {
  email: "info@globalinstituteforsustainableleadership.org",
  phone: "+19412934880",
  phoneDisplay: "+1 (941) 293-4880 · WhatsApp",
  hours: "Mon–Fri 09:00–17:00 GMT · reply within 24 hours",
};
