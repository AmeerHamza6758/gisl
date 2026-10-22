/** Matches EnquiryReason in gisl_backend/src/contact/entities/contact-enquiry.entity.ts */
export type EnquiryReason =
  | "GENERAL"
  | "PROGRAMME_APPLICATION"
  | "PARTNERSHIP"
  | "PRESS"
  | "AMBASSADOR_PROGRAMME";

export const ENQUIRY_REASONS: { value: EnquiryReason; label: string }[] = [
  { value: "GENERAL", label: "General" },
  { value: "PROGRAMME_APPLICATION", label: "Programme Application" },
  { value: "PARTNERSHIP", label: "Partnership" },
  { value: "PRESS", label: "Press" },
  { value: "AMBASSADOR_PROGRAMME", label: "Ambassador Programme" },
];

/** Request body for POST /api/v1/contact */
export interface ContactEnquiryPayload {
  fullName: string;
  email: string;
  countryCode: string;
  reason: EnquiryReason;
  message: string;
}

/**
 * Submits a contact enquiry.
 *
 * TODO(integration): replace the simulated delay with the real request, e.g.
 *   const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(payload),
 *   });
 *   if (!res.ok) throw new Error((await res.json()).message ?? "Request failed");
 */
export async function submitContactEnquiry(payload: ContactEnquiryPayload): Promise<void> {
  void payload;
  await new Promise((resolve) => setTimeout(resolve, 800));
}
