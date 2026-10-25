"use client";

import { useState } from "react";
import type { ApplicationFormValues } from "@/lib/api/applications";
import {
  CV_MAX_SIZE_BYTES,
  MOTIVATION_MAX_LENGTH,
  MOTIVATION_MIN_LENGTH,
} from "./apply-form.config";

export type FieldName = keyof ApplicationFormValues | "cv";
export type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL_VALUES: ApplicationFormValues = {
  fullName: "",
  email: "",
  phoneCode: "+1",
  phoneNumber: "",
  countryCode: "",
  dateOfBirth: "",
  educationOrJob: "",
  organization: "",
  motivation: "",
  referralSource: "",
  privacyAccepted: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^(\+)?[0-9][0-9\s-]{4,24}$/;

/** Mirrors the backend validation so applicants see errors before anything is sent */
function validate(values: ApplicationFormValues, cv: File | null): FormErrors {
  const errors: FormErrors = {};
  const motivation = values.motivation.trim();

  if (values.fullName.trim().length < 2) errors.fullName = "Full name is required";
  if (!values.email.trim()) errors.email = "Email address is required";
  else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address";
  }
  if (!values.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
  else if (!PHONE_PATTERN.test(values.phoneNumber.trim())) {
    errors.phoneNumber = "Please enter a valid phone number";
  }
  if (!values.countryCode) errors.countryCode = "Country is required";
  if (!values.dateOfBirth) errors.dateOfBirth = "Date of birth is required";
  else if (new Date(values.dateOfBirth) >= new Date()) {
    errors.dateOfBirth = "Date of birth must be in the past";
  }
  if (values.educationOrJob.trim().length < 2) {
    errors.educationOrJob = "Education or role is required";
  }
  if (values.organization.trim().length < 2) {
    errors.organization = "University or organization is required";
  }
  if (!motivation) errors.motivation = "Please share your motivation for attending";
  else if (motivation.length < MOTIVATION_MIN_LENGTH) {
    errors.motivation = `Please write at least ${MOTIVATION_MIN_LENGTH} characters`;
  } else if (motivation.length > MOTIVATION_MAX_LENGTH) {
    errors.motivation = `Please keep it under ${MOTIVATION_MAX_LENGTH} characters`;
  }
  if (!cv) errors.cv = "Please upload your CV (PDF format)";
  if (!values.referralSource) {
    errors.referralSource = "Please let us know how you heard about us";
  }
  if (!values.privacyAccepted) {
    errors.privacyAccepted = "You must agree to the Privacy Policy to proceed";
  }
  return errors;
}

/** Form state, CV selection and validation for the apply form */
export function useApplyForm() {
  const [values, setValues] = useState<ApplicationFormValues>(INITIAL_VALUES);
  const [cv, setCv] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const clearError = (field: FieldName) =>
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });

  const setField = <K extends keyof ApplicationFormValues>(
    field: K,
    value: ApplicationFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    clearError(field);
  };

  /** Accepts a PDF up to 10MB; returns false (and sets an error) otherwise */
  const selectCv = (file: File): boolean => {
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setErrors((prev) => ({ ...prev, cv: "Please upload a valid PDF file." }));
      return false;
    }
    if (file.size > CV_MAX_SIZE_BYTES) {
      setErrors((prev) => ({ ...prev, cv: "File size exceeds the 10MB limit." }));
      return false;
    }
    setCv(file);
    clearError("cv");
    return true;
  };

  const removeCv = () => setCv(null);

  /** Validates everything; returns trimmed values when valid, otherwise null */
  const validateAll = (): ApplicationFormValues | null => {
    const found = validate(values, cv);
    setErrors(found);
    if (Object.keys(found).length > 0) return null;
    return {
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phoneNumber: values.phoneNumber.trim(),
      educationOrJob: values.educationOrJob.trim(),
      organization: values.organization.trim(),
      motivation: values.motivation.trim(),
    };
  };

  return { values, errors, cv, setField, selectCv, removeCv, validateAll };
}

export type ApplyFormState = ReturnType<typeof useApplyForm>;
