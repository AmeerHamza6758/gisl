"use client";

import { useState, useEffect, useCallback } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";

export interface Faq {
  id: number;
  question: string;
  answer: string;
  category: string;
  eventId: number | null;
  order: number;
  isActive: boolean;
}

export function useFaqs(eventId?: number) {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFaqs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = eventId ? { eventId } : undefined;
      const response = await http.get<Faq[]>(ENDPOINTS.FAQS.BASE, { params });
      setFaqs(Array.isArray(response.data) ? response.data : []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load FAQs");
    } finally {
      setIsLoading(false);
    }
  }, [eventId]);

  useEffect(() => {
    fetchFaqs();
  }, [fetchFaqs]);

  return {
    faqs,
    isLoading,
    error,
    refetch: fetchFaqs,
  };
}

export default useFaqs;
