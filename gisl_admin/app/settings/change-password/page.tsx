"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import AdminLayout from "@/components/layout/AdminLayout";
import { Button, Input } from "@/components/ui";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { toaster } from "@/lib/utils/toaster";

const MIN_LENGTH = 8;
const MAX_LENGTH = 64;

interface PasswordValues {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

type PasswordErrors = Partial<Record<keyof PasswordValues, string>>;

const EMPTY: PasswordValues = { oldPassword: "", newPassword: "", confirmPassword: "" };

function validate(values: PasswordValues): PasswordErrors {
  const errors: PasswordErrors = {};
  if (!values.oldPassword) errors.oldPassword = "Current password is required";
  if (!values.newPassword) errors.newPassword = "New password is required";
  else if (values.newPassword.length < MIN_LENGTH) {
    errors.newPassword = `Use at least ${MIN_LENGTH} characters`;
  } else if (values.newPassword.length > MAX_LENGTH) {
    errors.newPassword = `Use at most ${MAX_LENGTH} characters`;
  } else if (values.newPassword === values.oldPassword) {
    errors.newPassword = "New password must be different from the current password";
  }
  if (!values.confirmPassword) errors.confirmPassword = "Please confirm the new password";
  else if (values.confirmPassword !== values.newPassword) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
}

interface PasswordInputProps {
  id: keyof PasswordValues;
  label: string;
  value: string;
  error?: string;
  autoComplete: string;
  helperText?: string;
  onChange: (value: string) => void;
}

function PasswordInput({ id, label, value, error, autoComplete, helperText, onChange }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      id={id}
      label={label}
      required
      type={visible ? "text" : "password"}
      autoComplete={autoComplete}
      maxLength={MAX_LENGTH}
      placeholder="••••••••••"
      value={value}
      error={error}
      helperText={helperText}
      onChange={(e) => onChange(e.target.value)}
      leftIcon={<Image src="/icons/lock.svg" alt="" width={16} height={16} />}
      rightIcon={
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="p-1 text-[#6B7280] hover:text-[#0B1F44] transition-colors cursor-pointer"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          <Image src={visible ? "/icons/eye-off.svg" : "/icons/eye.svg"} alt="" width={16} height={16} />
        </button>
      }
    />
  );
}

export default function ChangePasswordPage() {
  const [values, setValues] = useState<PasswordValues>(EMPTY);
  const [errors, setErrors] = useState<PasswordErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = (field: keyof PasswordValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;

    setIsSubmitting(true);
    try {
      await http.patch(ENDPOINTS.AUTH.PASSWORD, values, {
        showLoader: true,
        loaderText: "Updating password...",
      });
      toaster.success("Password updated successfully");
      setValues(EMPTY);
    } catch (err) {
      toaster.error(err instanceof Error ? err.message : "Failed to update password");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AdminLayout title="Change Password" breadcrumbs={["Admin", "Settings", "Change Password"]}>
      <div className="w-full max-w-xl bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="font-montserrat font-semibold text-lg text-[#0B1F44]">Update your password</h2>
          <p className="font-chivo text-sm text-[#6B7280]">
            Enter your current password, then choose a new one.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <PasswordInput
            id="oldPassword"
            label="Current password"
            autoComplete="current-password"
            value={values.oldPassword}
            error={errors.oldPassword}
            onChange={(value) => setField("oldPassword", value)}
          />
          <PasswordInput
            id="newPassword"
            label="New password"
            autoComplete="new-password"
            helperText={`${MIN_LENGTH}–${MAX_LENGTH} characters`}
            value={values.newPassword}
            error={errors.newPassword}
            onChange={(value) => setField("newPassword", value)}
          />
          <PasswordInput
            id="confirmPassword"
            label="Confirm new password"
            autoComplete="new-password"
            value={values.confirmPassword}
            error={errors.confirmPassword}
            onChange={(value) => setField("confirmPassword", value)}
          />

          <div className="flex justify-end pt-2">
            <Button type="submit" variant="primary" size="md" showIcon={false} disabled={isSubmitting}>
              {isSubmitting ? "Updating..." : "Update password"}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
