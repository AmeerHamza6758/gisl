import { ENDPOINTS } from "./endpoint";
import { serverGet } from "./server";

export type PackageIconType = "AWARD" | "TICKET" | "PRESENTATION" | "MAIL";

/** A participation category for an event, as returned by `GET /packages` */
export interface EventPackage {
  id: number;
  eventSlug: string;
  slug: string;
  name: string;
  shortName: string;
  badge: string;
  subBadge: string | null;
  /** In cents: 1849 = $18.49 */
  price: number;
  currency: string;
  priceNote: string | null;
  notice: string | null;
  features: string[];
  iconType: PackageIconType;
  isFeatured: boolean;
  order: number;
  isActive: boolean;
}

const eventQuery = (eventSlug: string) => `?event=${encodeURIComponent(eventSlug)}`;

/** Active packages for an event, in display order (Server Components only) */
export function getEventPackages(eventSlug: string): Promise<EventPackage[]> {
  return serverGet<EventPackage[]>(`${ENDPOINTS.PACKAGES.BASE}${eventQuery(eventSlug)}`);
}

/** One active package by slug, e.g. `?tier=forum-access` (Server Components only) */
export function getEventPackage(eventSlug: string, slug: string): Promise<EventPackage> {
  return serverGet<EventPackage>(
    `${ENDPOINTS.PACKAGES.DETAIL(slug)}${eventQuery(eventSlug)}`,
  );
}
