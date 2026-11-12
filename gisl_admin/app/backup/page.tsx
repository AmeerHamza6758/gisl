"use client";

import React, { useState, useEffect, useCallback } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { toaster } from "@/lib/utils/toaster";
import { Button, Input, GlobalLoader } from "@/components/ui";
import { useAuth } from "@/hooks/useAuth";

interface SubAdmin {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  status: number; // 1 = Active, 0 = Inactive
  createdAt: string;
}

type ApiAdmin = Omit<SubAdmin, "status" | "isActive"> & { status?: number; isActive?: boolean };

function toSubAdmin(item: ApiAdmin): SubAdmin {
  const status = item.status !== undefined ? Number(item.status) : item.isActive ? 1 : 0;
  return { ...item, status, isActive: status === 1 };
}

async function loadAdmins(): Promise<SubAdmin[]> {
  const res = await http.get<ApiAdmin[] | ApiAdmin>(ENDPOINTS.ADMIN_BACKUP.BASE);
  const list = Array.isArray(res.data) ? res.data : res.data?.id ? [res.data] : [];
  return list.map(toSubAdmin);
}

export default function SubAdminManagementPage() {
  const { user, isLoading: authLoading } = useAuth();
  const [admins, setAdmins] = useState<SubAdmin[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<SubAdmin | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<number>(1); // 1 = Active, 0 = Inactive
  const [submitting, setSubmitting] = useState(false);

  // Delete confirm state
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const isSuperAdmin = user?.isSuperAdmin || user?.role === "SUPER_ADMIN";

  const fetchAdmins = useCallback(async () => {
    try {
      setAdmins(await loadAdmins());
    } catch (err: unknown) {
      toaster.error(err instanceof Error ? err.message : "Failed to load sub admins");
    }
  }, []);

  useEffect(() => {
    if (!isSuperAdmin) return;
    let ignore = false;
    loadAdmins()
      .then((list) => {
        if (!ignore) setAdmins(list);
      })
      .catch((err: unknown) => {
        if (!ignore) toaster.error(err instanceof Error ? err.message : "Failed to load sub admins");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [isSuperAdmin]);

  const openCreateModal = () => {
    setEditingAdmin(null);
    setName("");
    setEmail("");
    setPassword("");
    setStatus(1);
    setModalOpen(true);
  };

  const openEditModal = (admin: SubAdmin) => {
    setEditingAdmin(admin);
    setName(admin.name || "");
    setEmail(admin.email || "");
    setPassword("");
    setStatus(admin.status === 1 || admin.isActive ? 1 : 0);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingAdmin(null);
    setName("");
    setEmail("");
    setPassword("");
    setStatus(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toaster.error("Please enter admin name");
      return;
    }
    if (!email.trim()) {
      toaster.error("Please enter email address");
      return;
    }
    if (!editingAdmin && (!password || password.length < 8)) {
      toaster.error("Password is required and must be at least 8 characters long");
      return;
    }
    if (editingAdmin && password && password.length < 8) {
      toaster.error("New password must be at least 8 characters long");
      return;
    }

    setSubmitting(true);
    try {
      const payload: Record<string, string | number | boolean> = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        status, // 0 or 1
        isActive: status === 1,
      };

      if (password) {
        payload.password = password;
      }

      if (editingAdmin) {
        // Update existing sub-admin
        const url = ENDPOINTS.ADMIN_BACKUP.DETAIL
          ? ENDPOINTS.ADMIN_BACKUP.DETAIL(editingAdmin.id)
          : `${ENDPOINTS.ADMIN_BACKUP.BASE}/${editingAdmin.id}`;

        await http.patch(url, payload);
        toaster.success("Sub admin updated successfully");
      } else {
        // Create new sub-admin
        await http.post(ENDPOINTS.ADMIN_BACKUP.BASE, payload);
        toaster.success("Sub admin added successfully");
      }

      closeModal();
      await fetchAdmins();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Operation failed";
      toaster.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (admin: SubAdmin) => {
    const newStatus = (admin.status === 1 || admin.isActive) ? 0 : 1;
    try {
      const url = ENDPOINTS.ADMIN_BACKUP.TOGGLE_STATUS
        ? ENDPOINTS.ADMIN_BACKUP.TOGGLE_STATUS(admin.id)
        : `${ENDPOINTS.ADMIN_BACKUP.BASE}/${admin.id}/status`;

      await http.patch(url, {
        status: newStatus,
        isActive: newStatus === 1,
      });

      toaster.success(
        `Admin ${newStatus === 1 ? "activated (Status: 1)" : "deactivated (Status: 0)"}`
      );
      await fetchAdmins();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to toggle status";
      toaster.error(msg);
    }
  };

  const handleDelete = async (id: number) => {
    setDeleting(true);
    try {
      const url = ENDPOINTS.ADMIN_BACKUP.DETAIL
        ? ENDPOINTS.ADMIN_BACKUP.DETAIL(id)
        : `${ENDPOINTS.ADMIN_BACKUP.BASE}/${id}`;

      await http.delete(url);
      toaster.success("Sub admin deleted successfully");
      setDeleteConfirmId(null);
      await fetchAdmins();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to delete sub admin";
      toaster.error(msg);
    } finally {
      setDeleting(false);
    }
  };

  if (authLoading) {
    return (
      <AdminLayout title="Sub Admin Management" breadcrumbs={["Admin", "Settings", "Sub Admins"]}>
        <div className="bg-white rounded-[20px] p-12 flex items-center justify-center">
          <GlobalLoader fullScreen={false} text="Loading admin profile..." />
        </div>
      </AdminLayout>
    );
  }

  if (!isSuperAdmin) {
    return (
      <AdminLayout title="Access Denied" breadcrumbs={["Admin", "Settings"]}>
        <div className="max-w-xl mx-auto bg-white rounded-[24px] border border-[#E2E8F0] shadow-xs p-8 text-center flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>
          <h2 className="font-montserrat font-bold text-xl text-[#0B1F44]">
            Super Admin Access Required
          </h2>
          <p className="font-chivo text-sm text-[#6B7280]">
            Only Super Administrators have permission to view, add, update, or delete sub-admin accounts.
          </p>
          <Button href="/" variant="primary" size="md" showIcon={false}>
            Return to Dashboard
          </Button>
        </div>
      </AdminLayout>
    );
  }

  const activeCount = admins.filter((a) => a.status === 1 || a.isActive).length;
  const inactiveCount = admins.filter((a) => a.status === 0 || !a.isActive).length;

  return (
    <AdminLayout
      title="Sub Admin Management"
      breadcrumbs={["Admin", "Settings", "Sub Admins"]}
      actions={
        <Button onClick={openCreateModal} variant="primary" size="sm" showIcon={false}>
          + Add Sub Admin
        </Button>
      }
    >
      <div className="flex flex-col gap-6">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-[20px] p-5 border border-[#E2E8F0] shadow-xs">
            <span className="font-chivo text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Total Sub Admins
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-montserrat font-bold text-3xl text-[#0B1F44]">
                {loading ? "..." : admins.length}
              </span>
              <span className="font-chivo text-xs text-[#6B7280]">configured</span>
            </div>
          </div>

          <div className="bg-white rounded-[20px] p-5 border border-[#E2E8F0] shadow-xs">
            <span className="font-chivo text-xs font-bold uppercase tracking-wider text-emerald-700">
              Active (Status: 1)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-montserrat font-bold text-3xl text-emerald-600">
                {loading ? "..." : activeCount}
              </span>
              <span className="font-chivo text-xs text-[#6B7280]">with login access</span>
            </div>
          </div>

          <div className="bg-white rounded-[20px] p-5 border border-[#E2E8F0] shadow-xs">
            <span className="font-chivo text-xs font-bold uppercase tracking-wider text-rose-700">
              Inactive (Status: 0)
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-montserrat font-bold text-3xl text-rose-600">
                {loading ? "..." : inactiveCount}
              </span>
              <span className="font-chivo text-xs text-[#6B7280]">disabled</span>
            </div>
          </div>
        </div>

        {/* Admins Table Card */}
        <div className="bg-white rounded-[24px] border border-[#E2E8F0] shadow-xs overflow-hidden flex flex-col">
          <div className="p-6 border-b border-[#F1F5F9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                Configured Sub Administrators
              </h2>
              <p className="font-chivo text-xs text-[#6B7280] mt-0.5">
                Manage sub-admin credentials, status (1 = Active, 0 = Inactive), and access
              </p>
            </div>
            <Button onClick={openCreateModal} variant="primary" size="sm" showIcon={false}>
              + Add Sub Admin
            </Button>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8 flex items-center justify-center">
                <GlobalLoader fullScreen={false} text="Loading sub-admins..." />
              </div>
            ) : admins.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#E6EEFC] text-[#1E4FB8] flex items-center justify-center">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <line x1="20" y1="8" x2="20" y2="14" />
                    <line x1="23" y1="11" x2="17" y2="11" />
                  </svg>
                </div>
                <h3 className="font-montserrat font-semibold text-base text-[#0B1F44]">
                  No sub-admins found
                </h3>
                <p className="font-chivo text-xs text-[#6B7280] max-w-sm">
                  Add secondary administrators to help manage applications, packages, events, and enquiries.
                </p>
                <Button onClick={openCreateModal} variant="primary" size="sm" showIcon={false}>
                  Add First Sub Admin
                </Button>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] font-chivo text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                    <th className="py-3.5 px-6">Administrator</th>
                    <th className="py-3.5 px-6">Email Address</th>
                    <th className="py-3.5 px-6">Role</th>
                    <th className="py-3.5 px-6">Status (0 / 1)</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] font-chivo text-sm text-[#0B1F44]">
                  {admins.map((admin) => {
                    const isActive = admin.status === 1 || admin.isActive;
                    return (
                      <tr key={admin.id} className="hover:bg-[#F8FAFC]/80 transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#E6EEFC] text-[#1E4FB8] flex items-center justify-center font-bold text-xs uppercase shrink-0">
                              {admin.name
                                ? admin.name
                                    .split(" ")
                                    .map((p) => p.charAt(0))
                                    .join("")
                                    .slice(0, 2)
                                : "AD"}
                            </div>
                            <span className="font-medium text-[#0B1F44]">{admin.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-[#475569]">{admin.email}</td>
                        <td className="py-4 px-6">
                          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#E6EEFC] text-[#1E4FB8]">
                            Admin
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(admin)}
                            title="Click to toggle status (0 or 1)"
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                              isActive
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${
                                isActive ? "bg-emerald-500" : "bg-rose-500"
                              }`}
                            />
                            {isActive ? "Status: 1 (Active)" : "Status: 0 (Inactive)"}
                          </button>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => openEditModal(admin)}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1E4FB8] bg-[#E6EEFC] hover:bg-[#D4E3FB] transition-colors cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(admin.id)}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Add / Edit Sub Admin Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-[24px] shadow-xl border border-[#E2E8F0] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-[#F1F5F9] flex items-center justify-between">
              <div>
                <h3 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                  {editingAdmin ? "Edit Sub Admin" : "Add New Sub Admin"}
                </h3>
                <p className="font-chivo text-xs text-[#6B7280] mt-0.5">
                  {editingAdmin
                    ? "Update credentials and access status (0 or 1)"
                    : "Create a secondary admin account with status 0 (inactive) or 1 (active)"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="w-8 h-8 rounded-lg text-[#6B7280] hover:text-[#0B1F44] hover:bg-[#F1F5F9] flex items-center justify-center transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5 font-chivo text-sm">
              <Input
                label="Full Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Doe"
              />

              <Input
                label="Email Address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. john.doe@gisl.org"
              />

              <Input
                label={editingAdmin ? "New Password (optional)" : "Password"}
                type="password"
                required={!editingAdmin}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                helperText={
                  editingAdmin
                    ? "Leave blank to keep existing password, or enter at least 8 characters"
                    : "Minimum 8 characters"
                }
              />

              {/* Status Radio / Selector: 0 or 1 */}
              <div className="flex flex-col gap-2">
                <label className="font-chivo font-medium text-xs text-[#0B1F44] uppercase tracking-wider">
                  Admin Status (0 or 1)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      status === 1
                        ? "border-emerald-500 bg-emerald-50/50 text-emerald-900"
                        : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="adminStatus"
                      checked={status === 1}
                      onChange={() => setStatus(1)}
                      className="accent-emerald-600"
                    />
                    <div className="flex flex-col">
                      <span className="font-bold text-xs text-emerald-700">Status 1 (Active)</span>
                      <span className="text-[11px] text-[#6B7280]">Login enabled</span>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      status === 0
                        ? "border-rose-500 bg-rose-50/50 text-rose-900"
                        : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="adminStatus"
                      checked={status === 0}
                      onChange={() => setStatus(0)}
                      className="accent-rose-600"
                    />
                    <div className="flex flex-col">
                      <span className="font-bold text-xs text-rose-700">Status 0 (Inactive)</span>
                      <span className="text-[11px] text-[#6B7280]">Access disabled</span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={closeModal}
                  disabled={submitting}
                  showIcon={false}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={submitting}
                  showIcon={false}
                >
                  {submitting ? "Saving..." : editingAdmin ? "Update Sub Admin" : "Create Sub Admin"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-[24px] shadow-xl border border-[#E2E8F0] p-6 flex flex-col gap-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </div>
            <div>
              <h3 className="font-montserrat font-bold text-lg text-[#0B1F44]">
                Delete Sub Administrator?
              </h3>
              <p className="font-chivo text-xs text-[#6B7280] mt-1">
                Are you sure you want to remove this sub-admin? This action cannot be undone.
              </p>
            </div>
            <div className="flex items-center justify-between gap-3 pt-2">
              <Button
                variant="outline-gray"
                size="md"
                onClick={() => setDeleteConfirmId(null)}
                disabled={deleting}
                showIcon={false}
              >
                Cancel
              </Button>
              <button
                type="button"
                onClick={() => handleDelete(deleteConfirmId)}
                disabled={deleting}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {deleting ? "Deleting..." : "Yes, Delete Admin"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
