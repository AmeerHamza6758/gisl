"use client";

import { useState, useCallback, useEffect } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { toaster } from "@/lib/utils/toaster";

export interface ContactEnquiry {
  id: number;
  fullName: string;
  email: string;
  countryCode: string;
  reason: string;
  message: string;
  status: "NEW" | "IN_PROGRESS" | "RESOLVED" | "ARCHIVED";
  createdAt: string;
  updatedAt: string;
}

export interface QueryContactEnquiriesDto {
  status?: string;
  reason?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedContactEnquiries {
  items: ContactEnquiry[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export function useContactAdmin(initialQuery: QueryContactEnquiriesDto = {}) {
  const [data, setData] = useState<PaginatedContactEnquiries>({
    items: [],
    total: 0,
    page: 1,
    limit: 20,
    totalPages: 1,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<QueryContactEnquiriesDto>(initialQuery);

  const fetchEnquiries = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await http.get<PaginatedContactEnquiries>(
        ENDPOINTS.CONTACT.BASE,
        { params: query }
      );
      if (res.data?.items) {
        setData(res.data);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to load enquiries";
      setError(msg);
      toaster.error(msg);
    } finally {
      setIsLoading(false);
    }
  }, [query]);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const updateStatus = async (id: number, status: string) => {
    try {
      await http.patch(ENDPOINTS.CONTACT.STATUS(id), { status });
      toaster.success("Status updated successfully");
      await fetchEnquiries();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to update status";
      toaster.error(msg);
      throw err;
    }
  };

  const deleteEnquiry = async (id: number) => {
    try {
      await http.delete(ENDPOINTS.CONTACT.DETAIL(id));
      toaster.success("Enquiry deleted successfully");
      await fetchEnquiries();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to delete enquiry";
      toaster.error(msg);
      throw err;
    }
  };

  return {
    enquiries: data.items,
    pagination: {
      total: data.total,
      page: data.page,
      limit: data.limit,
      totalPages: data.totalPages,
    },
    isLoading,
    error,
    query,
    setQuery,
    refetch: fetchEnquiries,
    updateStatus,
    deleteEnquiry,
  };
}

export default useContactAdmin;
