export interface ContentParams {
  content_ids: string[];
  content_name: string;
  content_type: "product";
  content_category?: string;
}

export interface ValueParams {
  value: number;
  currency: string;
}

export interface AnalyticsEvents {
  ViewContent: ContentParams;
  AddToCart: ContentParams & ValueParams;
  InitiateCheckout: ContentParams & ValueParams & { num_items: number };
  Purchase: ContentParams & ValueParams & { num_items: number };
  SubmitApplication: ContentParams;
  Lead: { content_name: string; content_category: string };
  Contact: { content_category: ContactChannel; content_name: string };
}

export type ContactChannel = "email" | "whatsapp" | "phone";

export type AnalyticsEventName = keyof AnalyticsEvents;

export function toMajorUnits(amountInMinorUnits: number): number {
  return Math.round(amountInMinorUnits) / 100;
}
