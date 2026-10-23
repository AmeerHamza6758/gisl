"use client";

import { useState } from "react";
import { useElements, useStripe } from "@stripe/react-stripe-js";
import {
  createApplication,
  getApplicationStatus,
  type ApplicationFormValues,
  type ApplicationStatus,
} from "@/lib/api/applications";

export interface CheckoutResult extends ApplicationStatus {
  email: string;
  fullName: string;
}

/**
 * Apply + pay in one step. Must be used inside Stripe's <Elements> provider.
 *  1. validate the card fields (elements.submit)
 *  2. save the application + CV → backend returns a PaymentIntent clientSecret
 *  3. confirm the card payment (3-D Secure handled by Stripe's modal)
 *  4. read the confirmed status back from the backend
 * If payment fails, the application stays pending; submitting again reuses it.
 */
export function useApplicationCheckout(eventSlug: string, packageSlug: string) {
  const stripe = useStripe();
  const elements = useElements();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckoutResult | null>(null);

  const isReady = Boolean(stripe && elements);

  const submit = async (values: ApplicationFormValues, cv: File): Promise<void> => {
    if (!stripe || !elements) {
      setError("Payments are not available right now. Please try again later.");
      return;
    }
    setIsSubmitting(true);
    setError(null);

    try {
      const { error: cardError } = await elements.submit();
      if (cardError) {
        setError(cardError.message ?? "Please check your card details.");
        return;
      }

      const checkout = await createApplication(eventSlug, packageSlug, values, cv);

      const { error: paymentError } = await stripe.confirmPayment({
        elements,
        clientSecret: checkout.clientSecret,
        confirmParams: {
          payment_method_data: {
            billing_details: { name: values.fullName, email: values.email },
          },
        },
        redirect: "if_required",
      });
      if (paymentError) {
        setError(paymentError.message ?? "Your payment could not be completed.");
        return;
      }

      const status = await getApplicationStatus(checkout.reference, values.email);
      setResult({ ...status, email: values.email, fullName: values.fullName });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return { submit, isReady, isSubmitting, error, result };
}
