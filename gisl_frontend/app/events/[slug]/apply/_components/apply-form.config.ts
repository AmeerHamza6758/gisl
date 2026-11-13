import * as countryCodes from "country-codes-list";
import type { ApplicationFiles, ContributionArea, ForumModule, Gender } from "@/lib/api/applications";
import type { EventPackage } from "@/lib/api/packages";
import type { EventData } from "@/lib/api/events";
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

const MB = 1024 * 1024;

export const ANSWER_MIN_LENGTH = 50;
export const ANSWER_MAX_LENGTH = 2000;

export const VISIBLE_BENEFITS = 6;

export const GENDER_OPTIONS: { value: Gender; label: string }[] = [
  { value: "MALE", label: "Male" },
  { value: "FEMALE", label: "Female" },
  { value: "OTHER", label: "Other" },
  { value: "PREFER_NOT_TO_SAY", label: "Prefer not to say" },
];

export const FORUM_MODULE_OPTIONS: { value: ForumModule; label: string }[] = [
  { value: "CLIMATE_ENERGY_CITIES", label: "01. Climate Action, Green Energy & Sustainable Cities" },
  { value: "AI_TECH_INNOVATION", label: "02. AI, Technology & Innovation for Sustainability" },
  { value: "BUSINESS_GREEN_ECONOMY", label: "03. Sustainable Business, Green Economy & Resource Security" },
  { value: "YOUTH_LEADERSHIP_COOPERATION", label: "04. Youth Leadership, Global Cooperation & Sustainable Development" },
];

export const CONTRIBUTION_OTHER_MAX_LENGTH = 200;

export const CONTRIBUTION_OPTIONS: { value: ContributionArea; label: string }[] = [
  { value: "MODERATING_SESSIONS", label: "Moderating Sessions" },
  { value: "PANELLIST", label: "Participating as a Panellist" },
  { value: "PRESENTING_PROJECT", label: "Presenting a Project or Initiative" },
  { value: "GROUP_DISCUSSIONS", label: "Group Discussions & Interactive Activities" },
  { value: "VOLUNTEERING", label: "Volunteering & Event Support" },
  { value: "PHOTOGRAPHY", label: "Photography" },
  { value: "VIDEOGRAPHY_MEDIA", label: "Videography & Media Coverage" },
  { value: "CONTENT_SOCIAL_MEDIA", label: "Content Creation & Social Media" },
  { value: "OTHER", label: "Other (please specify)" },
];

const CONTRIBUTION_PACKAGE_PATTERN = /direct[\s_-]*entr(?:y|ance)|forum[\s_-]*access/i;

export function asksForContribution(pkg: Pick<EventPackage, "slug" | "badge" | "name">): boolean {
  return [pkg.slug, pkg.badge, pkg.name].some((value) => CONTRIBUTION_PACKAGE_PATTERN.test(value ?? ""));
}

export type DocumentField = keyof ApplicationFiles;

export interface DocumentRule {
  label: string;
  hint: string;
  accept: string;
  extensions: string[];
  mimeTypes: string[];
  maxBytes: number;
  formatsText: string;
}

export const DOCUMENT_RULES: Record<DocumentField, DocumentRule> = {
  profilePhoto: {
    label: "Profile photo",
    hint: "A clear, recent photo of your face",
    accept: ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp",
    extensions: [".jpg", ".jpeg", ".png", ".webp"],
    mimeTypes: ["image/jpeg", "image/png", "image/webp"],
    maxBytes: 2 * MB,
    formatsText: "JPG, PNG or WebP · max 2MB",
  },
  passport: {
    label: "Passport picture",
    hint: "The photo page of your passport",
    accept: ".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf",
    extensions: [".jpg", ".jpeg", ".png", ".pdf"],
    mimeTypes: ["image/jpeg", "image/png", "application/pdf"],
    maxBytes: 2 * MB,
    formatsText: "JPG, PNG or PDF · max 2MB",
  },
  cv: {
    label: "Resume / CV",
    hint: "Your latest resume",
    accept: ".pdf,application/pdf",
    extensions: [".pdf"],
    mimeTypes: ["application/pdf"],
    maxBytes: 5 * MB,
    formatsText: "PDF only · max 5MB",
  },
};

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
  hours: "Mon–Fri 09:00–17:00 ET · reply within 24 hours",
};
