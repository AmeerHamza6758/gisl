import * as countryCodes from "country-codes-list";
import type { ReferralSource } from "@/lib/api/applications";
import type { EventData } from "@/lib/api/events";
import { COUNTRIES } from "@/lib/countries";
import { formatLongDate } from "@/lib/format";
import { SITE_EMAIL, SITE_PHONE_TEL, SITE_WHATSAPP, SITE_WHATSAPP_LINK } from "@/lib/site";

export interface KeyDateItem {
  id: string;
  date: string;
  title: string;
  icon: "clock" | "check" | "calendar";
}

export interface HelpContact {
  email: string;
  phone: string;
  whatsapp: string;
  whatsappLink?: string;
  hours: string;
}

export const CV_MAX_SIZE_BYTES = 10 * 1024 * 1024;
export const MOTIVATION_MIN_LENGTH = 20;
export const MOTIVATION_MAX_LENGTH = 2000;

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

export const phoneCodes = Array.from(
  new Map(
    countryCodes.all().map((c) => [
      `+${c.countryCallingCode}`,
      {
        icon: c.flag,
        country: c.countryNameEn,
        iso2: c.countryCode,
        code: `+${c.countryCallingCode}`,
      },
    ])
  ).values()
).sort(
  (a, b) =>
    parseInt(a.code.slice(1), 10) -
    parseInt(b.code.slice(1), 10)
);
export const PHONE_PREFIX_OPTIONS = phoneCodes.map((p) => ({
  label: p.code,
  value: p.code,
}));

export function buildKeyDates(event: EventData | null): KeyDateItem[] {
  if (!event) return [];
  const where = event.hostCity ? ` in ${event.hostCity}` : "";
  const deadline = formatLongDate(event.applicationDeadline);

  const items: KeyDateItem[] = [
    { id: "deadline", date: deadline, title: "Application deadline", icon: "clock" },
    {
      id: "results",
      date: event.resultsNotice?.trim() || "Within 1 week",
      title: "Results by email after the deadline",
      icon: "check",
    },
    { id: "start", date: formatLongDate(event.startDate), title: `Forum starts${where}`, icon: "calendar" },
    { id: "end", date: formatLongDate(event.endDate), title: "Forum ends", icon: "calendar" },
  ];
  return items.filter((item) => item.date && (item.id !== "results" || deadline));
}

export const DEFAULT_HELP: HelpContact = {
  email: SITE_EMAIL,
  phone: SITE_PHONE_TEL,
  whatsapp: SITE_WHATSAPP,
  whatsappLink: SITE_WHATSAPP_LINK,
  hours: "Mon–Fri 09:00–17:00 GMT · reply within 24 hours",
};
