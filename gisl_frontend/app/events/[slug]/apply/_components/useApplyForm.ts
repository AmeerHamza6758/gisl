"use client";

import { useState } from "react";
import type { ApplicationFiles, ApplicationFormValues, ApplicationSections } from "@/lib/api/applications";
import {
  ANSWER_MAX_LENGTH,
  ANSWER_MIN_LENGTH,
  DOCUMENT_RULES,
  type DocumentField,
} from "./apply-form.config";

export type FieldName = keyof ApplicationFormValues | DocumentField;
export type FormErrors = Partial<Record<FieldName, string>>;
export type DocumentSelection = Record<DocumentField, File | null>;

const INITIAL_VALUES: ApplicationFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phoneCode: "+1",
  phoneNumber: "",
  dateOfBirth: "",
  gender: "",
  nationalityCode: "",
  countryCode: "",
  professionalIntro: "",
  contributionPlan: "",
  forumModule: "",
  contributionAreas: [],
  contributionOther: "",
  consents: false,
};

const NO_DOCUMENTS: DocumentSelection = { profilePhoto: null, passport: null, cv: null };
const DOCUMENT_FIELDS = Object.keys(DOCUMENT_RULES) as DocumentField[];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^(\+)?[0-9][0-9\s-]{4,24}$/;

function validateAnswer(value: string, label: string): string | undefined {
  const text = value.trim();
  if (!text) return `Please answer: ${label}`;
  if (text.length < ANSWER_MIN_LENGTH) return `Please write at least ${ANSWER_MIN_LENGTH} characters`;
  if (text.length > ANSWER_MAX_LENGTH) return `Please keep it under ${ANSWER_MAX_LENGTH} characters`;
  return undefined;
}

/** Mirrors the backend validation so applicants see errors before anything is sent */
function validate(
  values: ApplicationFormValues,
  documents: DocumentSelection,
  sections: ApplicationSections,
): FormErrors {
  const errors: FormErrors = {};

  if (!values.firstName.trim()) errors.firstName = "First name is required";
  if (!values.lastName.trim()) errors.lastName = "Last name is required";
  if (!values.email.trim()) errors.email = "Email address is required";
  else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address";
  }
  if (!values.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
  else if (!PHONE_PATTERN.test(values.phoneNumber.trim())) {
    errors.phoneNumber = "Please enter a valid phone number";
  }
  if (!values.dateOfBirth) errors.dateOfBirth = "Date of birth is required";
  else if (new Date(values.dateOfBirth) >= new Date()) {
    errors.dateOfBirth = "Date of birth must be in the past";
  }
  if (!values.gender) errors.gender = "Please select your gender";
  if (!values.nationalityCode) errors.nationalityCode = "Nationality is required";
  if (!values.countryCode) errors.countryCode = "Country of residence is required";

  for (const field of DOCUMENT_FIELDS) {
    if (!documents[field]) errors[field] = `Please upload your ${DOCUMENT_RULES[field].label.toLowerCase()}`;
  }

  if (sections.questions) {
    const intro = validateAnswer(values.professionalIntro, "professional introduction");
    if (intro) errors.professionalIntro = intro;
    const contribution = validateAnswer(values.contributionPlan, "your contribution to the forum");
    if (contribution) errors.contributionPlan = contribution;
    if (!values.forumModule) errors.forumModule = "Please select one forum module";
  }

  if (sections.contribution) {
    if (values.contributionAreas.length === 0) {
      errors.contributionAreas = "Please select at least one way you would like to contribute";
    } else if (values.contributionAreas.includes("OTHER") && !values.contributionOther.trim()) {
      errors.contributionOther = "Please specify how you would like to contribute";
    }
  }

  if (!values.consents) {
    errors.consents = "You must agree to the Privacy Policy to proceed";
  }
  return errors;
}

/** Form state, document selection and validation for the apply form */
export function useApplyForm(sections: ApplicationSections) {
  const [values, setValues] = useState<ApplicationFormValues>(INITIAL_VALUES);
  const [documents, setDocuments] = useState<DocumentSelection>(NO_DOCUMENTS);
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

  /** Accepts a file matching the document's rule; returns false (and sets an error) otherwise */
  const selectDocument =(field: DocumentField, file: File): boolean => {
    const rule = DOCUMENT_RULES[field];
    const name = file.name.toLowerCase();
    const typeOk =
      rule.mimeTypes.includes(file.type) || rule.extensions.some((ext) => name.endsWith(ext));
    if (!typeOk) {
      setErrors((prev) => ({ ...prev, [field]: `Please upload a ${rule.formatsText.split(" · ")[0]} file.` }));
      return false;
    }
    if (file.size > rule.maxBytes) {
      setErrors((prev) => ({
        ...prev,
        [field]: `File size exceeds the ${rule.maxBytes / (1024 * 1024)}MB limit.`,
      }));
      return false;
    }
    setDocuments((prev) => ({ ...prev, [field]: file }));
    clearError(field);
    return true;
  };

  const removeDocument = (field: DocumentField) =>
    setDocuments((prev) => ({ ...prev, [field]: null }));

  /** Validates everything; returns trimmed values and files when valid, otherwise the first invalid field */
  const validateAll = ():
    | { invalidField: FieldName }
    | { invalidField?: undefined; values: ApplicationFormValues; files: ApplicationFiles } => {
    const found = validate(values, documents, sections);
    setErrors(found);
    const [invalidField] = Object.keys(found) as FieldName[];
    if (invalidField) return { invalidField };
    return {
      values: {
        ...values,
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phoneNumber: values.phoneNumber.trim(),
        professionalIntro: values.professionalIntro.trim(),
        contributionPlan: values.contributionPlan.trim(),
        contributionOther: values.contributionOther.trim(),
      },
      files: documents as ApplicationFiles,
    };
  };

  return {
    values,
    errors,
    documents,
    sections,
    setField,
    selectDocument,
    removeDocument,
    validateAll,
  };
}

export type ApplyFormState = ReturnType<typeof useApplyForm>;
