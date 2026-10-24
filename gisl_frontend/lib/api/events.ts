import { serverGet } from "./server";
import { ENDPOINTS } from "./endpoint";
import type { EventPackage } from "./packages";

export type EventStatus = "DRAFT" | "PUBLISHED" | "CLOSED";

export interface EventData {
  id: number;
  name: string;
  shortName: string;
  slug: string;
  description: string;
  logoUrl: string | null;
  status: EventStatus;
  isActive: boolean;
  isFeatured: boolean;
  hostCountry: string;
  hostCity: string;
  startDate: string;
  endDate: string;
  applicationDeadline: string;
  resultsNotice: string | null;
  packages?: EventPackage[];
  createdAt: string;
  updatedAt: string;
}

export function getEvents(): Promise<EventData[]> {
  return serverGet<EventData[]>(ENDPOINTS.EVENTS.BASE);
}

export function getFeaturedEvent(): Promise<EventData | null> {
  return serverGet<EventData | null>(ENDPOINTS.EVENTS.FEATURED);
}

export function getEventBySlug(slug: string): Promise<EventData> {
  return serverGet<EventData>(ENDPOINTS.EVENTS.DETAIL(slug));
}
