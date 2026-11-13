"use client";

import { useState } from "react";
import {
  createApplication,
  type ApplicationFiles,
  type ApplicationFormValues,
  type ApplicationSections,
  type ApplicationStatus,
} from "@/lib/api/applications";

export interface CheckoutResult extends ApplicationStatus {
  email: string;
  fullName: string;
}

/**
 * Apply + pay workflow:
 * 1. Submits application details and documents to backend
 * 2. Redirects applicant smoothly to Stripe's official Hosted Checkout screen
 */
export function useApplicationCheckout(eventSlug: string, packageSlug: string) {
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
