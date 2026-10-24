"use client";

import { useState, useCallback, useEffect } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { toaster } from "@/lib/utils/toaster";

export type EventStatus = "DRAFT" | "PUBLISHED" | "CLOSED";

export interface EventItem {
  id: number;
  name: string;
  shortName: string;
  slug: string;
  description: string;
  logoUrl: string | null;
  status: EventStatus;
  isActive: boolean;
  isFeatured: boolean;
  hostCountry: string;
  hostCity: string;
  startDate: string;
  endDate: string;
  applicationDeadline: string;
  resultsNotice: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEventPayload {
  name: string;
  shortName: string;
  slug?: string;
  description: string;
  logoUrl?: string;
  status?: EventStatus;
  isActive?: boolean;
  isFeatured?: boolean;
  hostCountry: string;
  hostCity: string;
  startDate: string;
  endDate: string;
  applicationDeadline: string;
  resultsNotice?: string;
}

export interface QueryEventsParams {
  status?: EventStatus;
  isFeatured?: boolean;
  search?: string;
}

export function useEventsAdmin(initialQuery: QueryEventsParams = {}) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<QueryEventsParams>(initialQuery);

  const fetchEvents = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await http.get<EventItem[]>(ENDPOINTS.ADMIN_EVENTS.BASE, {
        params: query,
      });
      if (Array.isArray(res.data)) {
        setEvents(res.data);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load events";
      setError(msg);
      toaster.error(msg);
    } finally {
      setIsLoading(false);
    }
  }, [query]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const createEvent = async (payload: CreateEventPayload) => {
    try {
      const res = await http.post<{ message: string; data: EventItem }>(
        ENDPOINTS.ADMIN_EVENTS.BASE,
        payload
      );
      toaster.success("Event created successfully");
      await fetchEvents();
      return res.data?.data;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to create event";
      toaster.error(msg);
      throw err;
    }
  };

  const updateEvent = async (id: number, payload: Partial<CreateEventPayload>) => {
    try {
      const res = await http.patch<{ message: string; data: EventItem }>(
        ENDPOINTS.ADMIN_EVENTS.DETAIL(id),
        payload
      );
      toaster.success("Event updated successfully");
      await fetchEvents();
      return res.data?.data;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to update event";
      toaster.error(msg);
      throw err;
    }
  };

  const deleteEvent = async (id: number) => {
    try {
      await http.delete(ENDPOINTS.ADMIN_EVENTS.DETAIL(id));
      toaster.success("Event deleted successfully");
      await fetchEvents();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to delete event";
      toaster.error(msg);
      throw err;
    }
  };

  return {
    events,
    isLoading,
    error,
    query,
    setQuery,
    refetch: fetchEvents,
    createEvent,
    updateEvent,
    deleteEvent,
  };
}

export default useEventsAdmin;
