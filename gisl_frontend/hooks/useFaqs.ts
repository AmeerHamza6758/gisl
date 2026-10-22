"use client";

import { useState, useEffect, useCallback } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";

export interface Faq {
  id: number;
  question: string;
  answer: string;
  order: number;
  isActive: boolean;
}

const FALLBACK_FAQS: Faq[] = [
  {
    id: 1,
    question: "What is the World Sustainability Forum 2027?",
    answer:
      "The World Sustainability Forum 2027 is a premier global gathering connecting leaders, practitioners, researchers, and youth advocates to advance actionable sustainable development strategies.",
    order: 0,
    isActive: true,
  },
  {
    id: 2,
    question: "Who is eligible to apply for GISL programmes?",
    answer:
      "Our programmes are open to emerging and established leaders, youth advocates, educators, and policy practitioners from across the globe who demonstrate a commitment to sustainability.",
    order: 1,
    isActive: true,
  },
  {
    id: 3,
    question: "What does the selection process entail?",
    answer:
      "Applications undergo holistic review based on community impact, leadership potential, proposal clarity, and readiness to collaborate in cross-border initiatives.",
    order: 2,
    isActive: true,
  },
  {
    id: 4,
    question: "Are financial aid and travel scholarships available?",
    answer:
      "Yes, GISL provides merit and need-based financial aid as well as travel grants for eligible participants from underrepresented regions.",
    order: 3,
    isActive: true,
  },
  {
    id: 5,
    question: "What credentials do fellows receive upon completion?",
    answer:
      "Graduates receive an internationally recognized GISL leadership certificate and ongoing access to our global alumni network and project mentorship opportunities.",
    order: 4,
    isActive: true,
  },
];

export function useFaqs() {
  const [faqs, setFaqs] = useState<Faq[]>(FALLBACK_FAQS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFaqs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await http.get<Faq[]>(ENDPOINTS.FAQS.BASE);
      if (Array.isArray(response.data) && response.data.length > 0) {
        setFaqs(response.data);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load FAQs");
    } finally {
      setIsLoading(false);
    }
  }, []);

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
