import http from "./http";
import { ENDPOINTS } from "./endpoint";

export type Gender = "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";

export type ContributionArea =
  | "MODERATING_SESSIONS"
  | "PANELLIST"
  | "PRESENTING_PROJECT"
  | "GROUP_DISCUSSIONS"
  | "VOLUNTEERING"
  | "PHOTOGRAPHY"
  | "VIDEOGRAPHY_MEDIA"
  | "CONTENT_SOCIAL_MEDIA"
  | "OTHER";

export interface ApplicationSections {
  questions: boolean;
  contribution: boolean;
}

export type ForumModule =
  | "CLIMATE_ENERGY_CITIES"
  | "AI_TECH_INNOVATION"
  | "BUSINESS_GREEN_ECONOMY"
  | "YOUTH_LEADERSHIP_COOPERATION";

/** Apply form fields, named exactly like the backend's CreateApplicationDto */
export interface ApplicationFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phoneCode: string;
  phoneNumber: string;
  /** YYYY-MM-DD */
  dateOfBirth: string;
  gender: Gender | "";
  nationalityCode: string;
  /** ISO 3166-1 alpha-2 */
  countryCode: string;
  professionalIntro: string;
  contributionPlan: string;
  forumModule: ForumModule | "";
  contributionAreas: ContributionArea[];
  contributionOther: string;
  consents: boolean;
}

export interface ApplicationFiles {
  profilePhoto: File;
  passport: File;
  cv: File;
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

/** Saves the application (multipart: fields + documents) and starts the Stripe payment */
export async function createApplication(
  eventSlug: string,
  packageSlug: string,
  values: ApplicationFormValues,
  files: ApplicationFiles,
  sections: ApplicationSections,
): Promise<ApplicationCheckout> {
  const body = new FormData();
  body.append("packageSlug", packageSlug);
  body.append("firstName", values.firstName.trim());
  body.append("lastName", values.lastName.trim());
  body.append("email", values.email.trim());
  body.append("phoneCode", values.phoneCode.trim());

  const rawNumber = values.phoneNumber.trim();
  const joinedPhoneNumber = rawNumber.startsWith("+")
    ? rawNumber
    : `${values.phoneCode} ${rawNumber}`.trim();
  body.append("phoneNumber", joinedPhoneNumber);

  body.append("dateOfBirth", values.dateOfBirth.trim());
  body.append("gender", values.gender);
  body.append("nationalityCode", values.nationalityCode.trim());
  body.append("countryCode", values.countryCode.trim());

  if (sections.questions) {
    body.append("professionalIntro", values.professionalIntro.trim());
    body.append("contributionPlan", values.contributionPlan.trim());
    body.append("forumModule", values.forumModule);
  }

  if (sections.contribution) {
    values.contributionAreas.forEach((area) => body.append("contributionAreas", area));
    if (values.contributionAreas.includes("OTHER")) {
      body.append("contributionOther", values.contributionOther.trim());
    }
  }

  body.append("consents", String(values.consents));
  body.append("profilePhoto", files.profilePhoto);
  body.append("passport", files.passport);
  body.append("cv", files.cv);

  const response = await http.post<ApplicationCheckout>(
    ENDPOINTS.APPLICATIONS.CREATE(eventSlug),
    body,
    {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 120_000,
    },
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
