"use client";

import { useState } from "react";
import {
  createApplication,
  type ApplicationFiles,
  type ApplicationFormValues,
  type ApplicationSections,
  type ApplicationStatus,
} from "@/lib/api/applications";
import { toMajorUnits, track } from "@/lib/analytics";

const REDIRECT_DELAY_MS = 300;

export interface CheckoutTrackingInfo {
  eventName: string;
  packageName: string;
}

export interface CheckoutResult extends ApplicationStatus {
  email: string;
  fullName: string;
}

/**
 * Apply + pay workflow:
 * 1. Submits application details and documents to backend
 * 2. Redirects applicant smoothly to Stripe's official Hosted Checkout screen
 */
export function useApplicationCheckout(
  eventSlug: string,
  packageSlug: string,
  tracking: CheckoutTrackingInfo = { eventName: "", packageName: "" },
) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckoutResult | null>(null);

  const isReady = true;

  const submit = async (
    values: ApplicationFormValues,
    files: ApplicationFiles,
    sections: ApplicationSections,
  ): Promise<void> => {
    setIsSubmitting(true);
    setError(null);

    try {
      // Save application & generate Stripe Hosted Checkout Session
      const checkout = await createApplication(eventSlug, packageSlug, values, files, sections);

      // Navigate to Stripe's secure hosted payment portal
      if (checkout.checkoutUrl) {
        track(
          "InitiateCheckout",
          {
            content_ids: [eventSlug],
            content_name: tracking.eventName || eventSlug,
            content_type: "product",
            content_category: tracking.packageName,
            value: toMajorUnits(checkout.amount),
            currency: checkout.currency,
            num_items: 1,
          },
          { eventId: `checkout-${checkout.reference}`, once: true },
        );
        await new Promise((resolve) => setTimeout(resolve, REDIRECT_DELAY_MS));
        window.location.href = checkout.checkoutUrl;
        return;
      }

      throw new Error(
        "Stripe checkout session could not be initialized. Please check backend Stripe configuration.",
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return { submit, isReady, isSubmitting, error, result };
}
