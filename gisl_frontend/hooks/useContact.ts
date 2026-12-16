"use client";

import { useState } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { toaster } from "@/lib/utils/toaster";
import { track } from "@/lib/analytics";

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

export interface ContactEnquiryPayload {
  fullName: string;
  email: string;
  countryCode: string;
  reason: EnquiryReason;
  message: string;
}

export interface ContactEnquiryResponse {
  id: number;
  message: string;
}

interface UseContactOptions {
  onSuccess?: (res: ContactEnquiryResponse) => void;
  onError?: (err: Error) => void;
}

export function useContact(options: UseContactOptions = {}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (payload: ContactEnquiryPayload) => {
    setIsSubmitting(true);
    setError(null);
    setIsSuccess(false);

    try {
      const response = await http.post<ContactEnquiryResponse>(
        ENDPOINTS.CONTACT.BASE,
        payload
      );
      setIsSuccess(true);
      track(
        "Lead",
        { content_name: "Contact enquiry", content_category: payload.reason },
        { eventId: `lead-${response.data.id}`, once: true },
      );
      toaster.success(
        response.data.message || "Your message has been received successfully!"
      );
      options.onSuccess?.(response.data);
      return response.data;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to send message";
      setError(msg);
      toaster.error(msg);
      options.onError?.(err instanceof Error ? err : new Error(msg));
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const reset = () => {
    setIsSubmitting(false);
    setIsSuccess(false);
    setError(null);
  };

  return {
    submit,
    isSubmitting,
    isSuccess,
    error,
    reset,
  };
}

export default useContact;
