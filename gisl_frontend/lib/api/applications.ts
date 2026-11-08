import http from "./http";
import { ENDPOINTS } from "./endpoint";

/** Values of "How did you hear about us?" — must match the backend ReferralSource enum */
export type ReferralSource =
  | "SOCIAL_MEDIA"
  | "UNIVERSITY"
  | "PEER_REFERRAL"
  | "ONLINE_SEARCH"
  | "NEWSLETTER"
  | "PARTNER_ORGANIZATION"
  | "OTHER";

/** Apply form fields, named exactly like the backend's CreateApplicationDto */
export interface ApplicationFormValues {
  fullName: string;
  email: string;
  phoneCode: string;
  phoneNumber: string;
  /** ISO 3166-1 alpha-2 */
  countryCode: string;
  /** YYYY-MM-DD */
  dateOfBirth: string;
  educationOrJob: string;
  organization: string;
  motivation: string;
  referralSource: ReferralSource | "";
  consents: boolean;
}

/** Returned when the application is saved; `clientSecret` confirms the card payment */
export interface ApplicationCheckout {
  reference: string;
  amount: number;
  currency: string;
  clientSecret?: string | null;
  checkoutUrl?: string | null;
  sessionId?: string | null;
}

export type PaymentStatus = "pending" | "succeeded" | "failed" | "refunded" | "partially_refunded";

export type ApplicationStatusValue =
  | "pending_payment"
  | "submitted"
  | "under_review"
  | "approved"
  | "rejected"
  | "expired"
  | "cancelled"
  | "refunded";

export interface ApplicationStatus {
  reference: string;
  eventSlug?: string;
  packageName: string;
  amount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  status: ApplicationStatusValue;
}

/** Saves the application (multipart: fields + `cv` PDF) and starts the Stripe payment */
export async function createApplication(
  eventSlug: string,
  packageSlug: string,
  values: ApplicationFormValues,
  cv: File,
): Promise<ApplicationCheckout> {
  const body = new FormData();
  body.append("packageSlug", packageSlug);
  body.append("fullName", values.fullName.trim());
  body.append("email", values.email.trim());
  body.append("phoneCode", values.phoneCode.trim());

  const rawNumber = values.phoneNumber.trim();
  const joinedPhoneNumber = rawNumber.startsWith("+")
    ? rawNumber
    : `${values.phoneCode} ${rawNumber}`.trim();
  body.append("phoneNumber", joinedPhoneNumber);

  body.append("countryCode", values.countryCode.trim());
  body.append("dateOfBirth", values.dateOfBirth.trim());
  body.append("educationOrJob", values.educationOrJob.trim());
  body.append("organization", values.organization.trim());
  body.append("motivation", values.motivation.trim());
  body.append("referralSource", values.referralSource);

  const isConsented = Boolean(values.consents || (values as unknown as { privacyAccepted?: boolean }).privacyAccepted);
  body.append("consents", String(isConsented));
  body.append("cv", cv);

  const response = await http.post<ApplicationCheckout>(
    ENDPOINTS.APPLICATIONS.CREATE(eventSlug),
    body,
    { headers: { "Content-Type": "multipart/form-data" } },
  );
  return response.data;
}

/** Confirmed status from the backend (reconciled with Stripe if the webhook is late) */
export async function getApplicationStatus(
  reference: string,
  email: string,
): Promise<ApplicationStatus> {
  const response = await http.get<ApplicationStatus>(ENDPOINTS.APPLICATIONS.STATUS(reference), {
    params: { email },
  });
  return response.data;
}

/** Confirmed status by Stripe Checkout session ID upon return from hosted payment */
export async function getApplicationStatusBySession(
  sessionId: string,
): Promise<ApplicationStatus & { email: string; fullName: string }> {
  const response = await http.get<ApplicationStatus & { email: string; fullName: string }>(
    `applications/session/${encodeURIComponent(sessionId)}/status`,
  );
  return response.data;
}
