"use client";

import { useState, useCallback, useEffect } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { toaster } from "@/lib/utils/toaster";

export interface Faq {
  id: number;
  question: string;
  answer: string;
  category: string;
  eventId: number | null;
  event?: {
    id: number;
    name: string;
    shortName: string;
    slug: string;
  } | null;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFaqDto {
  question: string;
  answer: string;
  eventId?: number | null;
  order?: number;
  isActive?: boolean;
}

export type UpdateFaqDto = Partial<CreateFaqDto>;

interface UseFaqsAdminOptions {
  allCategories?: boolean;
}

export function useFaqsAdmin(initialEventId?: number, { allCategories = false }: UseFaqsAdminOptions = {}) {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<number | undefined>(initialEventId);

  const fetchFaqs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params: Record<string, unknown> = {};
      if (selectedEventId) params.eventId = selectedEventId;
      if (allCategories) params.scope = "all";
      const res = await http.get<Faq[]>(ENDPOINTS.ADMIN_FAQS.BASE, { params });
      setFaqs(Array.isArray(res.data) ? res.data : []);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load FAQs";
      setError(msg);
      toaster.error(msg);
    } finally {
      setIsLoading(false);
    }
  }, [selectedEventId, allCategories]);

  useEffect(() => {
    fetchFaqs();
  }, [fetchFaqs]);

  const createFaq = async (dto: CreateFaqDto) => {
    try {
      const res = await http.post<Faq>(ENDPOINTS.FAQS.BASE, dto);
      toaster.success("FAQ created successfully");
      await fetchFaqs();
      return res.data;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to create FAQ";
      toaster.error(msg);
      throw err;
    }
  };

  const updateFaq = async (id: number, dto: UpdateFaqDto) => {
    try {
      const res = await http.patch<Faq>(ENDPOINTS.FAQS.DETAIL(id), dto);
      toaster.success("FAQ updated successfully");
      await fetchFaqs();
      return res.data;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to update FAQ";
      toaster.error(msg);
      throw err;
    }
  };

  const deleteFaq = async (id: number) => {
    try {
      await http.delete(ENDPOINTS.FAQS.DETAIL(id));
      toaster.success("FAQ deleted successfully");
      await fetchFaqs();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to delete FAQ";
      toaster.error(msg);
      throw err;
    }
  };

  return {
    faqs,
    isLoading,
    error,
    selectedEventId,
    setSelectedEventId,
    refetch: fetchFaqs,
    createFaq,
    updateFaq,
    deleteFaq,
  };
}

export default useFaqsAdmin;
