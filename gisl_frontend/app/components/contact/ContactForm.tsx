"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import Button from "../Button";
import { COUNTRIES } from "@/lib/countries";
import {
  ENQUIRY_REASONS,
  submitContactEnquiry,
  type ContactEnquiryPayload,
  type EnquiryReason,
} from "@/lib/api/contact";
import {
  CheckCircleIcon,
  ChevronDownIcon,
  GlobeIcon,
  MailIcon,
  ShieldCheckIcon,
  UserIcon,
} from "./icons";

type FormValues = ContactEnquiryPayload;
type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY: FormValues = {
  fullName: "",
  email: "",
  countryCode: "",
  reason: "GENERAL",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mirrors the backend DTO limits so users see the same rules before integration
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.fullName.trim();
  const message = values.message.trim();

  if (!name) errors.fullName = "Please enter your full name.";
  else if (name.length < 2) errors.fullName = "Name must be at least 2 characters.";

  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "Please enter a valid email address.";

  if (!values.countryCode) errors.countryCode = "Please select your country.";

  if (!message) errors.message = "Please enter your message.";
  else if (message.length < 10) errors.message = "Message must be at least 10 characters.";

  return errors;
}

const fieldBase =
  "flex w-full items-center gap-3 rounded-[var(--radius-md)] border-2 bg-white px-4 transition-[border-color,box-shadow] duration-200 focus-within:border-[var(--color-primary)] focus-within:shadow-[0_0_0_4px_var(--color-focus-ring)]";
const controlBase =
  "w-full min-w-0 flex-1 bg-transparent text-base leading-6 text-[var(--color-primary-dark)] outline-none placeholder:text-[var(--color-text-placeholder)]";

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const id = useId();

  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    // Clear a field's error as soon as the user fixes it
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    setSubmitted(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstInvalid = (Object.keys(found) as (keyof FormValues)[])[0];
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      await submitContactEnquiry({
        ...values,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      });
      setValues(EMPTY);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldId = (key: keyof FormValues) => `${id}-${key}`;
  const errorProps = (key: keyof FormValues) =>
    errors[key]
      ? { "aria-invalid": true, "aria-describedby": `${fieldId(key)}-error` }
      : {};
  const borderFor = (key: keyof FormValues) =>
    errors[key] ? "border-[var(--color-required)]" : "border-[var(--color-border)]";

  return (
    <div className="flex w-full flex-col gap-6 rounded-[var(--radius-lg)] border-2 border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-10 lg:max-w-[712px] lg:flex-1">
      <div className="flex flex-col gap-2">
        <h3 className="font-montserrat text-2xl font-semibold leading-8 text-[var(--color-primary-dark)] md:text-[28px] md:leading-9">
          Send us a message
        </h3>
        <p className="text-sm leading-5 text-[var(--color-text-muted)]">
          Fields marked <span className="text-[var(--color-required)]">*</span> are required.
        </p>
      </div>

      {submitted && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-[var(--radius-md)] border-2 border-[var(--color-success)]/30 bg-[var(--color-success)]/10 p-4 text-sm leading-5 text-[var(--color-primary-dark)]"
        >
          <CheckCircleIcon size={20} className="shrink-0 text-[var(--color-success)]" />
          <p>
            <strong className="font-medium">Thank you — your message has been sent.</strong> We usually reply
            within 24 hours (Mon–Fri).
          </p>
        </div>
      )}

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:gap-4">
          <Field label="Full Name" htmlFor={fieldId("fullName")} error={errors.fullName}>
            <div className={`${fieldBase} h-12 ${borderFor("fullName")}`}>
              <UserIcon className="shrink-0 text-[var(--color-text-muted)]" />
              <input
                id={fieldId("fullName")}
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={values.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                maxLength={120}
                className={controlBase}
                {...errorProps("fullName")}
              />
            </div>
          </Field>

          <Field label="Email Address" htmlFor={fieldId("email")} error={errors.email}>
            <div className={`${fieldBase} h-12 ${borderFor("email")}`}>
              <MailIcon className="shrink-0 text-[var(--color-text-muted)]" />
              <input
                id={fieldId("email")}
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                maxLength={254}
                className={controlBase}
                {...errorProps("email")}
              />
            </div>
          </Field>
        </div>

        <Field label="Country" htmlFor={fieldId("countryCode")} error={errors.countryCode}>
          <div className={`${fieldBase} relative h-12 ${borderFor("countryCode")}`}>
            <GlobeIcon className="shrink-0 text-[var(--color-text-muted)]" />
            <select
              id={fieldId("countryCode")}
              autoComplete="country"
              value={values.countryCode}
              onChange={(e) => set("countryCode", e.target.value)}
              className={`${controlBase} h-full cursor-pointer appearance-none pr-6 ${
                values.countryCode ? "" : "text-[var(--color-text-placeholder)]"
              }`}
              {...errorProps("countryCode")}
            >
              <option value="" disabled>
                Select your country
              </option>
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code} className="text-[var(--color-primary-dark)]">
                  {c.name}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-4 text-[var(--color-text-muted)]" />
          </div>
        </Field>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 flex gap-1 text-sm font-medium leading-5 text-[var(--color-primary-dark)]">
            Reason for Enquiry <span className="text-[var(--color-required)]">*</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {ENQUIRY_REASONS.map((r) => (
              <ReasonOption
                key={r.value}
                name={`${id}-reason`}
                value={r.value}
                label={r.label}
                checked={values.reason === r.value}
                onChange={(v) => set("reason", v)}
              />
            ))}
          </div>
        </fieldset>

        <Field label="Message" htmlFor={fieldId("message")} error={errors.message}>
          <div className={`${fieldBase} items-start py-3 ${borderFor("message")}`}>
            <textarea
              id={fieldId("message")}
              placeholder="How can we help you?"
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
              maxLength={5000}
              rows={5}
              className={`${controlBase} h-[132px] resize-y`}
              {...errorProps("message")}
            />
          </div>
        </Field>

        {submitError && (
          <p role="alert" className="text-sm leading-5 text-[var(--color-required)]">
            {submitError}
          </p>
        )}

        <div className="flex flex-col items-start gap-6">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={submitting}
            className="w-full sm:w-auto"
          >
            {submitting ? "Sending…" : "Send message"}
          </Button>

          <p className="flex items-center gap-2 text-xs leading-4 text-[var(--color-text-muted)]">
            <ShieldCheckIcon className="shrink-0 text-[var(--color-primary)]" />
            We usually reply within 24 hours (Mon–Fri).
          </p>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex w-full flex-1 flex-col gap-2">
      <label htmlFor={htmlFor} className="flex gap-1 text-sm font-medium leading-5 text-[var(--color-primary-dark)]">
        {label} <span className="text-[var(--color-required)]">*</span>
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-xs leading-4 text-[var(--color-required)]">
          {error}
        </p>
      )}
    </div>
  );
}

function ReasonOption({
  name,
  value,
  label,
  checked,
  onChange,
}: {
  name: string;
  value: EnquiryReason;
  label: string;
  checked: boolean;
  onChange: (value: EnquiryReason) => void;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border-2 px-4 py-3 text-sm font-medium leading-5 text-[var(--color-primary-dark)] transition-colors has-[:focus-visible]:shadow-[0_0_0_4px_var(--color-focus-ring)] ${
        checked
          ? "border-[var(--color-primary)] bg-[var(--color-bg-subtle)]"
          : "border-[var(--color-border)] bg-white hover:border-[var(--color-primary)]/50"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          checked ? "border-[var(--color-primary)]" : "border-[var(--color-border)]"
        }`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full bg-[var(--color-primary)] transition-transform duration-200 ${
            checked ? "scale-100" : "scale-0"
          }`}
        />
      </span>
      {label}
    </label>
  );
}
