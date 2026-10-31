export const CURRENT_EVENT_SLUG = "wsf-2027";

export const SECTION_IDS = {
  upcomingForums: "upcoming-forums",
  packages: "packages",
  faq: "faq",
} as const;

export const ROUTES = {
  home: "/",
  about: "/about",
  contact: "/contact",
  faq: `/#${SECTION_IDS.faq}`,
  privacyPolicy: "/privacy-policy",
  refundPolicy: "/refund-policy",
  termsAndConditions: "/terms-and-conditions",
  upcomingForums: `/#${SECTION_IDS.upcomingForums}`,
  event: (slug?: string) => `/events/${slug || CURRENT_EVENT_SLUG}`,
  eventPackages: (slug?: string) => `/events/${slug || CURRENT_EVENT_SLUG}#${SECTION_IDS.packages}`,
} as const;
