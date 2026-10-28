"use client";

import { useCallback, useEffect, useState } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { saveBlob } from "@/lib/format";
import { toaster } from "@/lib/utils/toaster";
import type { EventPackage } from "./usePackagesAdmin";

/** Same values as the backend's ApplicationStatus enum */
export type ApplicationStatus =
  | "pending_payment"
  | "submitted"
  | "under_review"
  | "approved"
  | "rejected"
  | "expired"
  | "cancelled"
  | "refunded";

export type PaymentStatus =
  | "pending"
  | "succeeded"
  | "failed"
  | "refunded"
  | "partially_refunded"
  | "UNPAID"
  | "PAID"
  | "FAILED"
  | "REFUNDED";

/** Statuses an admin can set */
export type ReviewStatus = "submitted" | "under_review" | "approved" | "rejected";

export interface Application {
  id: number;
  reference: string;
  eventSlug: string;
  packageId: number;
  package: Pick<EventPackage, "id" | "slug" | "badge"> & Partial<EventPackage>;
  fullName: string;
  email: string;
  /** Full international number as saved by the backend, e.g. "+92 3011110793" */
  phoneNumber: string;
  countryCode: string;
  dateOfBirth: string;
  educationOrJob: string;
  organization: string;
  motivation: string;
  referralSource: string;
  cvOriginalName: string;
  consents: boolean;
  /** Fee in minor units (cents) at the time of applying */
  priceMinorAtApply: number;
  currency: string;
  paymentStatus: PaymentStatus;
  paidAt: string | null;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationsQuery {
  event?: string;
  packageId?: number;
  status?: ApplicationStatus;
  paymentStatus?: PaymentStatus;
  countryCode?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  page: number;
  limit: number;
}

interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const EMPTY_PAGE: Paginated<Application> = { items: [], total: 0, page: 1, limit: 10, totalPages: 1 };

const errorMessage = (err: unknown, fallback: string) =>
  err instanceof Error ? err.message : fallback;

/** Drops empty filters so they aren't sent as `?status=` (export omits page/limit) */
function toParams(query: Partial<ApplicationsQuery>) {
  return Object.fromEntries(
    Object.entries(query).filter(([, value]) => value !== undefined && value !== ""),
  );
}

/** Server-side filtered/paginated applications, plus review actions and downloads */
export function useApplicationsAdmin(query: ApplicationsQuery) {
  const [data, setData] = useState<Paginated<Application>>(EMPTY_PAGE);
  const [reloadKey, setReloadKey] = useState(0);
  const requestKey = `${JSON.stringify(query)}:${reloadKey}`;
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const isLoading = loadedKey !== requestKey;

  useEffect(() => {
    let ignore = false; // fast filter changes: only the latest response is applied
    http
      .get<Paginated<Application>>(ENDPOINTS.ADMIN_APPLICATIONS.BASE, { params: toParams(query) })
      .then((res) => {
        if (!ignore) setData(res.data?.items ? res.data : EMPTY_PAGE);
      })
      .catch((err) => {
        if (!ignore) toaster.error(errorMessage(err, "Failed to load applications"));
      })
      .finally(() => {
        if (!ignore) setLoadedKey(requestKey);
      });
    return () => {
      ignore = true;
    };
  }, [query, requestKey]);

  const fetchApplications = useCallback(() => setReloadKey((k) => k + 1), []);

  const updateStatus = async (id: number, status: ReviewStatus) => {
    try {
      await http.patch(ENDPOINTS.ADMIN_APPLICATIONS.STATUS(id), { status });
      toaster.success("Application status updated");
      fetchApplications();
      return true;
    } catch (err) {
      toaster.error(errorMessage(err, "Failed to update status"));
      return false;
    }
  };

  const refundApplication = async (id: number, reason: string) => {
    try {
      await http.post(ENDPOINTS.ADMIN_APPLICATIONS.REFUND(id), { reason });
      toaster.success("Refund processed successfully via Stripe");
      fetchApplications();
      return true;
    } catch (err) {
      toaster.error(errorMessage(err, "Failed to process refund"));
      return false;
    }
  };

  const syncStripe = async (id: number) => {
    try {
      await http.post(ENDPOINTS.ADMIN_APPLICATIONS.SYNC_STRIPE(id));
      toaster.success("Application synced with Stripe");
      fetchApplications();
      return true;
    } catch (err) {
      toaster.error(errorMessage(err, "Failed to sync with Stripe"));
      return false;
    }
  };

  /** Same filters as the list, without pagination */
  const exportCsv = async () => {
    try {
      const res = await http.get<Blob>(ENDPOINTS.ADMIN_APPLICATIONS.EXPORT, {
        params: toParams({ ...query, page: undefined, limit: undefined }),
        responseType: "blob",
      });
      saveBlob(res.data, `applications-${new Date().toISOString().slice(0, 10)}.csv`);
      toaster.success("Applications exported as CSV");
    } catch (err) {
      toaster.error(errorMessage(err, "Failed to export applications"));
    }
  };

  const downloadCv = async (application: Pick<Application, "id" | "reference">) => {
    try {
      const res = await http.get<Blob>(ENDPOINTS.ADMIN_APPLICATIONS.CV(application.id), {
        responseType: "blob",
      });
      saveBlob(res.data, `${application.reference}-CV.pdf`);
    } catch (err) {
      toaster.error(errorMessage(err, "Failed to download CV"));
    }
  };

  /** The CV route needs the auth header, so fetch it as a blob and open that in a new tab */
  const viewCv = async (application: Pick<Application, "id">) => {
    // Opened before the request so the popup isn't blocked after the await
    const tab = window.open("", "_blank");
    try {
      const res = await http.get<Blob>(ENDPOINTS.ADMIN_APPLICATIONS.CV(application.id), {
        params: { inline: true },
        responseType: "blob",
      });
      const url = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      if (tab) tab.location.href = url;
      else window.open(url, "_blank");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (err) {
      tab?.close();
      toaster.error(errorMessage(err, "Failed to open CV"));
    }
  };

  return {
    data,
    isLoading,
    refresh: fetchApplications,
    updateStatus,
    refundApplication,
    syncStripe,
    exportCsv,
    downloadCv,
    viewCv,
  };
}
