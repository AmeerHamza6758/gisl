"use client";

import React, { useState, useEffect } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { toaster } from "@/lib/utils/toaster";
import Button from "@/components/ui/Button";

interface BackupAdminData {
  id?: number;
  email?: string;
  name?: string;
  isActive?: boolean;
}

export default function BackupAdminPage() {
  const [data, setData] = useState<BackupAdminData | null>(null);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchBackup = async () => {
    setLoading(true);
    try {
      const res = await http.get(ENDPOINTS.ADMIN_BACKUP.BASE);
      setData(res.data);
      if (res.data) {
        setName(res.data.name || "");
        setEmail(res.data.email || "");
      }
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBackup();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (data?.id) {
        await http.patch(ENDPOINTS.ADMIN_BACKUP.BASE, {
          name,
          email,
          ...(password ? { password } : {}),
        });
        toaster.success("Backup admin updated successfully");
      } else {
        await http.post(ENDPOINTS.ADMIN_BACKUP.BASE, {
          name,
          email,
          password,
        });
        toaster.success("Backup admin created successfully");
      }
      setPassword("");
      await fetchBackup();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Operation failed";
      toaster.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleStatus = async () => {
    if (!data) return;
    try {
      await http.patch(ENDPOINTS.ADMIN_BACKUP.STATUS, {
        isActive: !data.isActive,
      });
      toaster.success(`Backup admin ${!data.isActive ? "activated" : "deactivated"}`);
      await fetchBackup();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to toggle status";
      toaster.error(msg);
    }
  };

  return (
    <AdminLayout
      title="Backup Admin Management"
      breadcrumbs={["Admin", "Settings", "Backup Admin"]}
    >
      <div className="max-w-2xl bg-white rounded-[24px] border border-[#E2E8F0] shadow-xs p-6 sm:p-10 flex flex-col gap-6">
        <div className="flex items-center justify-between pb-6 border-b border-[#F1F5F9]">
          <div>
            <h2 className="font-montserrat font-bold text-lg text-[#0B1F44]">
              Secondary Admin Profile
            </h2>
            <p className="font-chivo text-xs text-[#6B7280] mt-1">
              Ensure backup credentials are kept securely
            </p>
          </div>

          {data && (
            <button
              type="button"
              onClick={toggleStatus}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                data.isActive
                  ? "bg-green-100 text-green-700 hover:bg-green-200"
                  : "bg-red-100 text-red-700 hover:bg-red-200"
              }`}
            >
              {data.isActive ? "Status: Active" : "Status: Disabled"}
            </button>
          )}
        </div>

        {loading ? (
          <div className="py-8 text-center text-sm font-chivo text-[#6B7280]">
            Checking backup status...
          </div>
        ) : (
          <form onSubmit={handleSave} className="flex flex-col gap-5 font-chivo text-sm">
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-[#0B1F44]">Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Backup Administrator"
                className="w-full px-4 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-2 focus:border-[#1E4FB8] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-[#0B1F44]">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="backup.admin@gisl.org"
                className="w-full px-4 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-2 focus:border-[#1E4FB8] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-[#0B1F44]">
                {data?.id ? "New Password (leave blank to keep current)" : "Password *"}
              </label>
              <input
                type="password"
                required={!data?.id}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-2 focus:border-[#1E4FB8] outline-none"
              />
            </div>

            <div className="pt-4 border-t border-[#F1F5F9] flex justify-end">
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={submitting}
                showIcon={false}
              >
                {submitting ? "Saving..." : data?.id ? "Update Backup Admin" : "Create Backup Admin"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </AdminLayout>
  );
}
