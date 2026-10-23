export const CURRENT_EVENT_SLUG = "wsf-2027";

export const SECTION_IDS = {
  upcomingForums: "upcoming-forums",
  packages: "packages",
} as const;

export const ROUTES = {
  upcomingForums: `/#${SECTION_IDS.upcomingForums}`,
  event: (slug: string = CURRENT_EVENT_SLUG) => `/events/${slug}`,
  eventPackages: (slug: string = CURRENT_EVENT_SLUG) => `/events/${slug}#${SECTION_IDS.packages}`,
} as const;
