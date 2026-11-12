import { ENDPOINTS } from "./endpoint";
import { serverGet } from "./server";

export type PackageIconType = "AWARD" | "TICKET" | "PRESENTATION" | "MAIL";

export interface EventPackage {
  id: number;
  eventSlug: string;
  slug: string;
  name: string;
  badge: string;
  subBadge: string | null;
  totalSeats: number | null;
  price: number;
  currency: string;
  priceNote: string | null;
  features: string[];
  iconType: PackageIconType;
  isFeatured: boolean;
  requiresQuestions?: boolean;
  order: number;
  isActive: boolean;
}

const eventQuery = (eventSlug?: string) =>
  eventSlug ? `?event=${encodeURIComponent(eventSlug)}` : "";

export function getEventPackages(eventSlug?: string): Promise<EventPackage[]> {
  return serverGet<EventPackage[]>(`${ENDPOINTS.PACKAGES.BASE}${eventQuery(eventSlug)}`);
}

export function getEventPackage(eventSlug: string, slug: string): Promise<EventPackage> {
  return serverGet<EventPackage>(
    `${ENDPOINTS.PACKAGES.DETAIL(slug)}${eventQuery(eventSlug)}`,
  );
}
