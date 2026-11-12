"use client";

import { useCallback, useEffect, useState } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { toaster } from "@/lib/utils/toaster";

export type PackageIconType = "AWARD" | "TICKET" | "PRESENTATION" | "MAIL";

export interface EventPackage {
  id: number;
  eventSlug: string;
  eventId?: number | null;
  slug: string;
  name: string;
  badge: string;
  subBadge: string | null;
  totalSeats: number | null;
  price: number;
  currency: string;
  priceNote: string | null;
  features: string[];
  iconType: PackageIconType;
  isFeatured: boolean;
  requiresQuestions: boolean;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  event?: {
    id: number;
    name: string;
    shortName: string;
    slug: string;
  } | null;
}

export interface PackagePayload {
  slug?: string;
  name: string;
  badge: string;
  subBadge?: string | null;
  totalSeats?: number | null;
  price: number;
  currency?: string;
  priceNote?: string | null;
  features: string[];
  iconType: PackageIconType;
  isFeatured: boolean;
  requiresQuestions: boolean;
  order: number;
  isActive: boolean;
  eventSlug?: string;
  eventId?: number | null;
}

const errorMessage = (err: unknown, fallback: string) =>
  err instanceof Error ? err.message : fallback;

export function usePackagesAdmin(eventSlug: string) {
  const [packages, setPackages] = useState<EventPackage[]>([]);
  const [reloadKey, setReloadKey] = useState(0);
  const requestKey = `${eventSlug}:${reloadKey}`;
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const isLoading = loadedKey !== requestKey;

  useEffect(() => {
    let ignore = false;
    http
      .get<EventPackage[]>(ENDPOINTS.ADMIN_PACKAGES.BASE, { params: { event: eventSlug } })
      .then((res) => {
        if (!ignore) setPackages(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (!ignore) toaster.error(errorMessage(err, "Failed to load packages"));
      })
      .finally(() => {
        if (!ignore) setLoadedKey(requestKey);
      });
    return () => {
      ignore = true;
    };
  }, [eventSlug, requestKey]);

  const fetchPackages = useCallback(() => setReloadKey((k) => k + 1), []);

  const createPackage = async (payload: PackagePayload) => {
    try {
      const slugToSend = payload.eventSlug || eventSlug;
      await http.post(ENDPOINTS.ADMIN_PACKAGES.BASE, { ...payload, eventSlug: slugToSend });
      toaster.success("Package created");
      fetchPackages();
    } catch (err) {
      toaster.error(errorMessage(err, "Failed to create package"));
      throw err;
    }
  };

  const updatePackage = async (id: number, payload: Partial<PackagePayload>) => {
    try {
      await http.patch(ENDPOINTS.ADMIN_PACKAGES.DETAIL(id), payload);
      toaster.success("Package updated");
      fetchPackages();
    } catch (err) {
      toaster.error(errorMessage(err, "Failed to update package"));
      throw err;
    }
  };

  const deletePackage = async (id: number) => {
    try {
      await http.delete(ENDPOINTS.ADMIN_PACKAGES.DETAIL(id));
      toaster.success("Package deleted");
      fetchPackages();
    } catch (err) {
      toaster.error(errorMessage(err, "Failed to delete package"));
    }
  };

  return { packages, isLoading, refresh: fetchPackages, createPackage, updatePackage, deletePackage };
}
