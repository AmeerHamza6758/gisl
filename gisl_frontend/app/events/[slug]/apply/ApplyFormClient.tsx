"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Input from "@/app/components/ui/Input";
import Textarea from "@/app/components/ui/Textarea";
import Dropdown from "@/app/components/ui/Dropdown";
import Checkbox from "@/app/components/ui/Checkbox";

/* -------------------------------------------------------------------------- */
/* Dynamic Data Interfaces                                                    */
/* -------------------------------------------------------------------------- */

export interface FeatureBenefit {
  id: string;
  text: string;
  isStandard?: boolean;
}

export interface KeyDateItem {
  id: string;
  date: string;
  title: string;
  icon: "clock" | "check" | "calendar";
}

export interface HelpContact {
  email: string;
  phone: string;
  phoneDisplay: string;
  hours: string;
}

export interface PackagePricing {
  packageName: string;
  feeTitle: string;
  amount: string;
  currency: string;
}

export interface ApplyFormClientProps {
  slug?: string;
  initialBenefits?: FeatureBenefit[];
  initialKeyDates?: KeyDateItem[];
  initialHelpContact?: HelpContact;
  initialPricing?: PackagePricing;
}

/* -------------------------------------------------------------------------- */
/* Default Dynamic Data                                                       */
/* -------------------------------------------------------------------------- */

const DEFAULT_BENEFITS: FeatureBenefit[] = [
  { id: "1", text: "World Sustainability Forum access", isStandard: true },
  {
    id: "2",
    text: "Travel support according to the awarded funding package",
    isStandard: true,
  },
  {
    id: "3",
    text: "Accommodation according to the official programme",
    isStandard: true,
  },
  { id: "4", text: "Meals included in the official agenda", isStandard: true },
  { id: "5", text: "Visa guidance and assistance", isStandard: true },
  { id: "6", text: "Official Forum invitation letter", isStandard: true },
  {
    id: "7",
    text: "Certificate of Participation signed by organizers",
    isStandard: false,
  },
  {
    id: "8",
    text: "Access to all keynote sessions and breakout tracks",
    isStandard: false,
  },
  {
    id: "9",
    text: "Exclusive networking lounge with global leaders",
    isStandard: false,
  },
  {
    id: "10",
    text: "Participation in policy declaration drafting",
    isStandard: false,
  },
  {
    id: "11",
    text: "Gala dinner & cultural immersion evening",
    isStandard: false,
  },
  {
    id: "12",
    text: "1-year access to GISL alumni network & resources",
    isStandard: false,
  },
];

const DEFAULT_KEY_DATES: KeyDateItem[] = [
  {
    id: "1",
    date: "15 February 2027",
    title: "Application deadline",
    icon: "clock",
  },
  {
    id: "2",
    date: "Within 1 week",
    title: "Results after the deadline",
    icon: "check",
  },
  {
    id: "3",
    date: "10–13 March 2027",
    title: "Forum in Baku",
    icon: "calendar",
  },
];

const DEFAULT_HELP: HelpContact = {
  email: "info@globalinstituteforsustainableleadership.org",
  phone: "+19412934880",
  phoneDisplay: "+1 (941) 293-4880 · WhatsApp",
  hours: "Mon–Fri 09:00–17:00 GMT · reply within 24 hours",
};

const DEFAULT_PRICING: PackagePricing = {
  packageName: "Fully Funded",
  feeTitle: "Fully Funded · Application fee",
  amount: "$18.49",
  currency: "USD",
};

const COUNTRY_OPTIONS = [
  "Azerbaijan",
  "United States",
  "United Kingdom",
  "Canada",
  "Germany",
  "France",
  "Australia",
  "Turkey",
  "United Arab Emirates",
  "Pakistan",
  "India",
  "Saudi Arabia",
  "Singapore",
  "Malaysia",
  "Netherlands",
  "Switzerland",
  "Sweden",
  "Norway",
  "Italy",
  "Spain",
  "Japan",
  "South Korea",
  "Brazil",
  "South Africa",
  "Nigeria",
  "Kenya",
  "Egypt",
  "Other",
];

const REFERRAL_OPTIONS = [
  "Social Media (LinkedIn, Instagram, X)",
  "University or Professor Recommendation",
  "Colleague or Peer Referral",
  "Online Search (Google)",
  "Email Newsletter",
  "Partner Organization",
  "Other",
];

const PHONE_PREFIX_OPTIONS = [
  { label: "+1 (US/CA)", value: "+1" },
  { label: "+44 (UK)", value: "+44" },
  { label: "+994 (AZ)", value: "+994" },
  { label: "+92 (PK)", value: "+92" },
  { label: "+91 (IN)", value: "+91" },
  { label: "+49 (DE)", value: "+49" },
  { label: "+33 (FR)", value: "+33" },
  { label: "+971 (UAE)", value: "+971" },
  { label: "+966 (SA)", value: "+966" },
  { label: "+61 (AU)", value: "+61" },
  { label: "+90 (TR)", value: "+90" },
];

/* -------------------------------------------------------------------------- */
/* Main Apply Form Client Component                                           */
/* -------------------------------------------------------------------------- */

export default function ApplyFormClient({
  slug = "wsf-2027",
  initialBenefits = DEFAULT_BENEFITS,
  initialKeyDates = DEFAULT_KEY_DATES,
  initialHelpContact = DEFAULT_HELP,
  initialPricing = DEFAULT_PRICING,
}: ApplyFormClientProps) {
  // Dynamic State for benefits list and expand toggle
  const [benefitsList] = useState<FeatureBenefit[]>(initialBenefits);
  const [showAllBenefits, setShowAllBenefits] = useState(false);

  // Dynamic State for key dates & help contact
  const [keyDates] = useState<KeyDateItem[]>(initialKeyDates);
  const [helpContact] = useState<HelpContact>(initialHelpContact);
  const [pricing] = useState<PackagePricing>(initialPricing);

  // Form Fields State Object
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phonePrefix: "+1",
    phoneNumber: "",
    country: "",
    dateOfBirth: "",
    educationOrJob: "",
    universityOrOrg: "",
    motivation: "",
    referralSource: "",
    agreeToPrivacy: false,
    cardNumber: "",
  });

  // CV File Upload State
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Validation Errors State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState("");

  // Visible benefits based on expand toggle
  const visibleBenefits = showAllBenefits
    ? benefitsList
    : benefitsList.slice(0, 6);
  const extraBenefitsCount = Math.max(0, benefitsList.length - 6);

  // Handlers for Form Changes
  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // CV Drag & Drop Handlers
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = (file: File) => {
    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      setErrors((prev) => ({
        ...prev,
        cvFile: "Please upload a valid PDF file.",
      }));
      return;
    }
    // Max 10MB
    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        cvFile: "File size exceeds the 10MB limit.",
      }));
      return;
    }
    setCvFile(file);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.cvFile;
      return next;
    });
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCvFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Card Number formatting (adds spaces every 4 digits)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = rawVal.replace(/(\d{4})(?=\d)/g, "$1 ");
    handleInputChange("cardNumber", formatted);
  };

  // Form Validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    }
    if (!formData.country.trim()) newErrors.country = "Country is required";
    if (!formData.dateOfBirth.trim()) {
      newErrors.dateOfBirth = "Date of birth is required";
    }
    if (!formData.educationOrJob.trim()) {
      newErrors.educationOrJob = "Education or role is required";
    }
    if (!formData.universityOrOrg.trim()) {
      newErrors.universityOrOrg = "University or organization is required";
    }
    if (!formData.motivation.trim()) {
      newErrors.motivation = "Please share your motivation for attending";
    }
    if (!cvFile) {
      newErrors.cvFile = "Please upload your CV (PDF format)";
    }
    if (!formData.referralSource.trim()) {
      newErrors.referralSource = "Please let us know how you heard about us";
    }
    if (!formData.agreeToPrivacy) {
      newErrors.agreeToPrivacy = "You must agree to the Privacy Policy to proceed";
    }
    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
    } else if (formData.cardNumber.replace(/\s/g, "").length < 15) {
      newErrors.cardNumber = "Please enter a valid card number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      const firstError = document.querySelector(".text-\\[\\#DC2626\\]");
      if (firstError) {
        firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setIsSubmitting(true);
    const newId = `WSF27-${Math.floor(100000 + Math.random() * 900000)}`;
    // Simulate payment and application submission
    setTimeout(() => {
      setApplicationId(newId);
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 300, behavior: "smooth" });
    }, 1500);
  };

  return (
    <div className="w-full flex flex-col lg:flex-row items-start justify-center gap-6">
      {/* ==================================================================== */}
      {/* MAIN COLUMN (Form & Payment) - 792px Figma Width                    */}
      {/* ==================================================================== */}
      {/* 792 + 24 + 384 = 1200 from xl; between 1024-1279 the form column flexes */}
      <div className="w-full lg:min-w-0 lg:flex-1 xl:w-[792px] xl:flex-none flex flex-col items-start gap-6">
        {isSubmitted ? (
          /* Confirmation Success State */
          <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-8 md:p-12 shadow-[0px_12px_32px_rgba(11,31,68,0.08)] text-center flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-[#10B981]/10 flex items-center justify-center text-[#10B981]">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>

            <div className="flex flex-col items-center gap-2 max-w-lg">
              <h2 className="font-montserrat text-2xl md:text-3xl font-semibold text-[#0B1F44]">
                Application Submitted Successfully!
              </h2>
              <p className="font-chivo text-base text-[#6B7280]">
                Thank you,{" "}
                <span className="font-semibold text-[#0B1F44]">
                  {formData.fullName}
                </span>
                . Your application for the{" "}
                <span className="font-semibold text-[#0B1F44]">
                  World Sustainability Forum 2027
                </span>{" "}
                has been received.
              </p>
            </div>

            <div className="w-full max-w-md bg-[#F0F5FE] rounded-xl p-6 text-left flex flex-col gap-3 border border-[#E6EEFC]">
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Application ID:</span>
                <span className="font-mono font-bold text-[#0B1F44]">
                  {applicationId || "WSF27-789412"}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Funding Package:</span>
                <span className="font-semibold text-[#0B1F44]">
                  {pricing.packageName}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Payment Status:</span>
                <span className="font-bold text-[#10B981]">
                  Paid ({pricing.amount})
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Confirmation Email:</span>
                <span className="font-semibold text-[#0B1F44] truncate max-w-[200px]">
                  {formData.email}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
              <Link
                href={`/events/${slug}`}
                className="inline-flex items-center justify-center px-6 py-3 bg-[#FFC107] text-[#0B1F44] font-chivo font-medium rounded-xl hover:bg-[#E0A800] transition-colors"
              >
                Back to Event Details
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center px-6 py-3 bg-white border border-[#D1D5DB] text-[#0B1F44] font-chivo font-medium rounded-xl hover:bg-[#F4F6FA] transition-colors"
              >
                Print Receipt
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
            {/* -------------------------------------------------------------- */}
            {/* CARD 1: APPLICATION FORM (Sections 1 to 5)                    */}
            {/* -------------------------------------------------------------- */}
            <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-6 sm:p-8 shadow-[0px_12px_32px_rgba(11,31,68,0.08)] flex flex-col items-start gap-8">
              {/* Form Head */}
              <div className="w-full flex flex-col items-start gap-2">
                <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-[34px] sm:leading-[36px] text-[#0B1F44]">
                  Application form
                </h2>
                <p className="font-chivo text-sm leading-5 text-[#6B7280]">
                  Fields marked <span className="text-[#DC2626] font-bold">*</span> are required.
                </p>
              </div>

              {/* ============================================================ */}
              {/* SECTION 1 · PERSONAL DETAILS                                */}
              {/* ============================================================ */}
              <div className="w-full flex flex-col items-start gap-6">
                {/* Section Head */}
                <div className="w-full flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0B1F44] flex items-center justify-center shrink-0">
                    <span className="font-chivo font-medium text-sm leading-5 text-[#FFC107]">
                      1
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">
                      Personal details
                    </h3>
                    <p className="font-chivo text-xs leading-4 text-[#6B7280]">
                      Tell us who you are.
                    </p>
                  </div>
                </div>

                {/* Row 1: Full name & Email */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    id="fullName"
                    label="Full name"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) =>
                      handleInputChange("fullName", e.target.value)
                    }
                    error={errors.fullName}
                    leftIcon={
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#6B7280"
                        strokeWidth="1.67"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    }
                  />

                  <Input
                    id="email"
                    type="email"
                    label="Email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      handleInputChange("email", e.target.value)
                    }
                    error={errors.email}
                    leftIcon={
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#6B7280"
                        strokeWidth="1.67"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    }
                  />
                </div>

                {/* Row 2: Phone / WhatsApp & Country */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    id="phoneNumber"
                    type="tel"
                    label="Phone / WhatsApp"
                    required
                    placeholder="Phone number"
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      handleInputChange("phoneNumber", e.target.value)
                    }
                    error={errors.phoneNumber}
                    prefix={
                      <div className="flex items-center gap-2 pr-2 border-r-2 border-[#D1D5DB]">
                        <select
                          value={formData.phonePrefix}
                          onChange={(e) =>
                            handleInputChange("phonePrefix", e.target.value)
                          }
                          className="bg-transparent font-chivo text-base text-[#0B1F44] outline-none cursor-pointer pr-1"
                        >
                          {PHONE_PREFIX_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.value}
                            </option>
                          ))}
                        </select>
                      </div>
                    }
                  />

                  <Dropdown
                    id="country"
                    label="Country"
                    required
                    placeholder="Select your country"
                    options={COUNTRY_OPTIONS}
                    value={formData.country}
                    onChange={(val) => handleInputChange("country", val)}
                    error={errors.country}
                    leftIcon={
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#6B7280"
                        strokeWidth="1.67"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" x2="22" y1="12" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    }
                  />
                </div>

                {/* Row 3: Date of birth */}
                <div className="w-full">
                  <Input
                    id="dateOfBirth"
                    label="Date of birth"
                    required
                    placeholder="DD / MM / YYYY"
                    value={formData.dateOfBirth}
                    onChange={(e) =>
                      handleInputChange("dateOfBirth", e.target.value)
                    }
                    error={errors.dateOfBirth}
                    rightIcon={
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#6B7280"
                        strokeWidth="1.67"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect
                          width="18"
                          height="18"
                          x="3"
                          y="4"
                          rx="2"
                          ry="2"
                        />
                        <line x1="16" x2="16" y1="2" y2="6" />
                        <line x1="8" x2="8" y1="2" y2="6" />
                        <line x1="3" x2="21" y1="10" y2="10" />
                      </svg>
                    }
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-[2px] bg-[#E6EEFC]" />

              {/* ============================================================ */}
              {/* SECTION 2 · EDUCATION & WORK                                */}
              {/* ============================================================ */}
              <div className="w-full flex flex-col items-start gap-6">
                {/* Section Head */}
                <div className="w-full flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0B1F44] flex items-center justify-center shrink-0">
                    <span className="font-chivo font-medium text-sm leading-5 text-[#FFC107]">
                      2
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">
                      Education & work
                    </h3>
                    <p className="font-chivo text-xs leading-4 text-[#6B7280]">
                      Your current studies or role.
                    </p>
                  </div>
                </div>

                {/* Row: Education or job & University or organization */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    id="educationOrJob"
                    label="Education or job"
                    required
                    placeholder="e.g. MSc student or Policy analyst"
                    value={formData.educationOrJob}
                    onChange={(e) =>
                      handleInputChange("educationOrJob", e.target.value)
                    }
                    error={errors.educationOrJob}
                    leftIcon={
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#6B7280"
                        strokeWidth="1.67"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect
                          width="20"
                          height="14"
                          x="2"
                          y="7"
                          rx="2"
                          ry="2"
                        />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                    }
                  />

                  <Input
                    id="universityOrOrg"
                    label="University or organization"
                    required
                    placeholder="Name of your university or organization"
                    value={formData.universityOrOrg}
                    onChange={(e) =>
                      handleInputChange("universityOrOrg", e.target.value)
                    }
                    error={errors.universityOrOrg}
                    leftIcon={
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#6B7280"
                        strokeWidth="1.67"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect
                          width="16"
                          height="20"
                          x="4"
                          y="2"
                          rx="2"
                          ry="2"
                        />
                        <path d="M9 22v-4h6v4" />
                        <path d="M8 6h.01" />
                        <path d="M16 6h.01" />
                        <path d="M8 10h.01" />
                        <path d="M16 10h.01" />
                        <path d="M8 14h.01" />
                        <path d="M16 14h.01" />
                      </svg>
                    }
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-[2px] bg-[#E6EEFC]" />

              {/* ============================================================ */}
              {/* SECTION 3 · YOUR MOTIVATION                                 */}
              {/* ============================================================ */}
              <div className="w-full flex flex-col items-start gap-6">
                {/* Section Head */}
                <div className="w-full flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0B1F44] flex items-center justify-center shrink-0">
                    <span className="font-chivo font-medium text-sm leading-5 text-[#FFC107]">
                      3
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">
                      Your motivation
                    </h3>
                    <p className="font-chivo text-xs leading-4 text-[#6B7280]">
                      A short answer is enough.
                    </p>
                  </div>
                </div>

                {/* Textarea Field */}
                <div className="w-full">
                  <Textarea
                    id="motivation"
                    label="Why do you want to attend?"
                    required
                    placeholder="Share what you hope to learn, contribute and take back to your community…"
                    value={formData.motivation}
                    onChange={(e) =>
                      handleInputChange("motivation", e.target.value)
                    }
                    helperText="Keep it short — a few sentences."
                    error={errors.motivation}
                    showCharCount={false}
                    rows={4}
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-[2px] bg-[#E6EEFC]" />

              {/* ============================================================ */}
              {/* SECTION 4 · CV UPLOAD                                       */}
              {/* ============================================================ */}
              <div className="w-full flex flex-col items-start gap-6">
                {/* Section Head */}
                <div className="w-full flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0B1F44] flex items-center justify-center shrink-0">
                    <span className="font-chivo font-medium text-sm leading-5 text-[#FFC107]">
                      4
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">
                      CV
                    </h3>
                    <p className="font-chivo text-xs leading-4 text-[#6B7280]">
                      Upload your latest CV.
                    </p>
                  </div>
                </div>

                {/* CV Dropzone Box */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`
                    w-full rounded-[12px] p-6 sm:p-8 flex flex-col items-center justify-center gap-3
                    transition-all duration-200 cursor-pointer select-none text-center
                    ${
                      isDragging
                        ? "bg-[#E6EEFC] border-2 border-dashed border-[#1E4FB8]"
                        : errors.cvFile
                        ? "bg-[#FEF2F2] border-2 border-dashed border-[#DC2626]"
                        : "bg-[#F0F5FE] border-2 border-dashed border-[#1E4FB8]/40 hover:border-[#1E4FB8]"
                    }
                  `}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  {cvFile ? (
                    /* Selected File State */
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-[12px] bg-white flex items-center justify-center shadow-sm text-[#1E4FB8]">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                      </div>
                      <span className="font-chivo font-medium text-base text-[#0B1F44]">
                        {cvFile.name}
                      </span>
                      <span className="font-chivo text-xs text-[#6B7280]">
                        {(cvFile.size / 1024).toFixed(1)} KB · PDF
                      </span>
                      <button
                        type="button"
                        onClick={removeFile}
                        className="text-xs text-[#DC2626] font-medium hover:underline mt-1"
                      >
                        Remove file
                      </button>
                    </div>
                  ) : (
                    /* Default Dropzone Prompt */
                    <>
                      <div className="w-12 h-12 rounded-[12px] bg-white flex items-center justify-center shadow-sm">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#1E4FB8"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="17 8 12 3 7 8" />
                          <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                      </div>
                      <p className="font-chivo text-base text-[#0B1F44] leading-6">
                        Drag & drop your CV here, or{" "}
                        <span className="text-[#1E4FB8] font-medium underline">
                          browse files
                        </span>
                      </p>
                      <p className="font-chivo text-xs text-[#6B7280] leading-4">
                        PDF only · file size limit applies (max 10MB)
                      </p>
                    </>
                  )}
                </div>
                {errors.cvFile && (
                  <p className="text-xs text-[#DC2626] -mt-3">{errors.cvFile}</p>
                )}
              </div>

              {/* Divider */}
              <div className="w-full h-[2px] bg-[#E6EEFC]" />

              {/* ============================================================ */}
              {/* SECTION 5 · PARTICIPATION & CONSENT                         */}
              {/* ============================================================ */}
              <div className="w-full flex flex-col items-start gap-4">
                {/* How did you hear about us? */}
                <Dropdown
                  id="referralSource"
                  label="How did you hear about us?"
                  required
                  placeholder="Select an option"
                  options={REFERRAL_OPTIONS}
                  value={formData.referralSource}
                  onChange={(val) => handleInputChange("referralSource", val)}
                  error={errors.referralSource}
                />

                {/* Consent Checkbox */}
                <div className="w-full pt-2">
                  <Checkbox
                    id="privacyPolicy"
                    checked={formData.agreeToPrivacy}
                    onChange={(e) =>
                      handleInputChange("agreeToPrivacy", e.target.checked)
                    }
                    error={errors.agreeToPrivacy}
                    label={
                      <span className="font-chivo text-sm text-[#1A1A1A] leading-5">
                        I agree to the{" "}
                        <Link
                          href="/privacy"
                          target="_blank"
                          className="text-[#1E4FB8] underline hover:text-[#163c8c]"
                        >
                          Privacy Policy
                        </Link>
                        .
                        <span className="text-[#DC2626] font-bold ml-1">*</span>
                      </span>
                    }
                  />
                </div>
              </div>
            </div>

            {/* -------------------------------------------------------------- */}
            {/* CARD 2: PAYMENT SECTION                                        */}
            {/* -------------------------------------------------------------- */}
            <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-6 sm:p-8 shadow-[0px_12px_32px_rgba(11,31,68,0.08)] flex flex-col items-start gap-6">
              {/* Head */}
              <div className="w-full flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#0B1F44] flex items-center justify-center shrink-0">
                  <span className="font-chivo font-medium text-sm leading-5 text-[#FFC107]">
                    5
                  </span>
                </div>
                <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">
                  Payment
                </h3>
              </div>

              {/* Payment Method Selector Tab */}
              <div className="w-full">
                <button
                  type="button"
                  className="w-full h-12 rounded-[12px] bg-[#F0F5FE] border-2 border-[#1E4FB8] flex items-center justify-center gap-2 font-chivo font-medium text-sm text-[#0B1F44]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1E4FB8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="14" x="2" y="5" rx="2" />
                    <line x1="2" x2="22" y1="10" y2="10" />
                  </svg>
                  <span>Card</span>
                </button>
              </div>

              {/* Card Number Input with Brand Badges */}
              <div className="w-full">
                <div className="flex flex-col items-start gap-2 w-full">
                  <label
                    htmlFor="cardNumber"
                    className="w-full font-chivo text-sm font-medium text-[#0B1F44] leading-5 select-none flex items-center gap-1"
                  >
                    <span>Card number</span>
                    <span className="text-[#DC2626] font-bold">*</span>
                  </label>

                  <div className="relative w-full flex items-center">
                    {/* Left Card Icon */}
                    <div className="absolute left-4 text-[#6B7280] pointer-events-none flex items-center justify-center shrink-0">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#6B7280"
                        strokeWidth="1.67"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect width="20" height="14" x="2" y="5" rx="2" />
                        <line x1="2" x2="22" y1="10" y2="10" />
                      </svg>
                    </div>

                    <input
                      id="cardNumber"
                      type="text"
                      placeholder="1234 1234 1234 1234"
                      value={formData.cardNumber}
                      onChange={handleCardNumberChange}
                      maxLength={19}
                      className={`
                        w-full h-[50px] rounded-[12px] pl-11 pr-36 py-3
                        font-chivo text-base text-[#1A1A1A] leading-6 bg-white
                        placeholder:text-[#868D99] placeholder:font-normal placeholder:text-base
                        outline-none transition-all duration-200
                        ${
                          errors.cardNumber
                            ? "border-2 border-[#DC2626] p-[11px_15px]"
                            : `border border-[#D1D5DB] hover:border-[#6B7280]
                               focus:border-2 focus:border-[#1E4FB8] focus:p-[11px_15px]`
                        }
                      `}
                    />

                    {/* Right Card Brands Badges */}
                    <div className="absolute right-3 flex items-center gap-1.5 pointer-events-none">
                      <span className="px-2 py-1 bg-[#F0F5FE] border border-[#E6EEFC] rounded-[6px] font-chivo font-bold text-[11px] leading-3 text-[#0B1F44]">
                        VISA
                      </span>
                      <span className="px-2 py-1 bg-[#F0F5FE] border border-[#E6EEFC] rounded-[6px] font-chivo font-bold text-[11px] leading-3 text-[#0B1F44]">
                        MC
                      </span>
                      <span className="px-2 py-1 bg-[#F0F5FE] border border-[#E6EEFC] rounded-[6px] font-chivo font-bold text-[11px] leading-3 text-[#0B1F44]">
                        AMEX
                      </span>
                    </div>
                  </div>

                  {errors.cardNumber && (
                    <p className="text-xs text-[#DC2626]">{errors.cardNumber}</p>
                  )}
                </div>
              </div>

              {/* Order Summary Box */}
              <div className="w-full bg-[#F0F5FE] rounded-[12px] p-4 flex flex-col gap-3">
                <div className="w-full flex items-center justify-between font-chivo text-sm leading-5">
                  <span className="text-[#6B7280]">{pricing.feeTitle}</span>
                  <span className="font-medium text-[#0B1F44]">
                    {pricing.amount}
                  </span>
                </div>

                <div className="w-full h-[2px] bg-[#E6EEFC]" />

                <div className="w-full flex items-center justify-between">
                  <span className="font-montserrat font-semibold text-base sm:text-lg text-[#0B1F44]">
                    Total due today
                  </span>
                  <span className="font-montserrat font-semibold text-2xl sm:text-[28px] leading-9 text-[#1E4FB8]">
                    {pricing.amount}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`
                  w-full h-[52px] rounded-[12px] bg-[#FFC107] text-[#0B1F44]
                  font-chivo font-medium text-base flex items-center justify-center gap-2
                  shadow-sm hover:bg-[#E0A800] active:scale-[0.99] transition-all cursor-pointer
                  ${isSubmitting ? "opacity-75 cursor-wait" : ""}
                `}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-[#0B1F44]"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    <span>Processing application...</span>
                  </div>
                ) : (
                  <>
                    <span>Pay {pricing.amount} & submit application</span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* ==================================================================== */}
      {/* SIDEBAR COLUMN (What's included, Key dates, Help) - 384px Width     */}
      {/* ==================================================================== */}
      <aside className="w-full lg:w-[320px] xl:w-[384px] lg:shrink-0 flex flex-col items-start gap-6">
        {/* ------------------------------------------------------------------ */}
        {/* CARD 1: WHAT'S INCLUDED                                            */}
        {/* ------------------------------------------------------------------ */}
        <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-6 shadow-[0px_12px_32px_rgba(11,31,68,0.08)] flex flex-col items-start gap-4">
          <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">
            What’s included
          </h3>

          <div className="w-full flex flex-col gap-3">
            {visibleBenefits.map((item) => (
              <div
                key={item.id}
                className="w-full flex items-start gap-3 transition-opacity duration-200"
              >
                {/* Tile with Tick Symbol */}
                <div className="w-8 h-8 rounded-[12px] bg-[#E6EEFC] flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1E4FB8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>

                {/* Feature Text */}
                <p className="font-chivo font-normal text-sm leading-5 text-[#1A1A1A] flex-1">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Toggle Button for More Benefits */}
          {extraBenefitsCount > 0 && (
            <button
              type="button"
              onClick={() => setShowAllBenefits((prev) => !prev)}
              className="font-chivo font-medium text-sm text-[#1E4FB8] hover:text-[#163c8c] hover:underline transition-colors mt-1 select-none flex items-center gap-1 cursor-pointer"
            >
              <span>
                {showAllBenefits
                  ? "Show fewer benefits"
                  : `+ ${extraBenefitsCount} more benefits`}
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.67"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-200 ${
                  showAllBenefits ? "rotate-180" : ""
                }`}
              >
                <path d="M5 7.5L10 12.5L15 7.5" />
              </svg>
            </button>
          )}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* CARD 2: KEY DATES                                                  */}
        {/* ------------------------------------------------------------------ */}
        <div className="w-full bg-[#FFFBEB] border-2 border-[#FFEBA3] rounded-[20px] p-6 flex flex-col items-start gap-4">
          <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">
            Key dates
          </h3>

          <div className="w-full flex flex-col gap-3">
            {keyDates.map((item) => (
              <div key={item.id} className="w-full flex items-center gap-3">
                {/* White Icon Tile */}
                <div className="w-9 h-9 rounded-[12px] bg-white flex items-center justify-center shrink-0 shadow-sm text-[#0B1F44]">
                  {item.icon === "clock" && (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0B1F44"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  )}
                  {item.icon === "check" && (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0B1F44"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                  {item.icon === "calendar" && (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0B1F44"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        width="18"
                        height="18"
                        x="3"
                        y="4"
                        rx="2"
                        ry="2"
                      />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                  )}
                </div>

                {/* Date & Title */}
                <div className="flex flex-col items-start gap-0.5">
                  <span className="font-chivo font-medium text-sm leading-5 text-[#0B1F44]">
                    {item.date}
                  </span>
                  <span className="font-chivo font-normal text-xs leading-4 text-[#6B7280]">
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* CARD 3: NEED HELP?                                                 */}
        {/* ------------------------------------------------------------------ */}
        <div className="w-full bg-[#0B1F44] rounded-[20px] p-6 flex flex-col items-start gap-3 text-white">
          <h3 className="font-montserrat font-semibold text-lg leading-6 text-white">
            Need help?
          </h3>

          {/* Email Item */}
          <div className="w-full flex items-center gap-3">
            <div className="w-8 h-8 rounded-[12px] bg-white/10 flex items-center justify-center shrink-0 text-[#FFC107]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <a
              href={`mailto:${helpContact.email}`}
              className="font-chivo text-xs text-white hover:underline truncate flex-1"
              title={helpContact.email}
            >
              {helpContact.email}
            </a>
          </div>

          {/* Phone WhatsApp Item */}
          <div className="w-full flex items-center gap-3">
            <div className="w-8 h-8 rounded-[12px] bg-white/10 flex items-center justify-center shrink-0 text-[#FFC107]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <a
              href={`https://wa.me/${helpContact.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-chivo text-xs text-white hover:underline flex-1"
            >
              {helpContact.phoneDisplay}
            </a>
          </div>

          {/* Operating hours note */}
          <p className="font-chivo font-normal text-xs leading-4 text-white/70 pt-1">
            {helpContact.hours}
          </p>
        </div>
      </aside>
    </div>
  );
}
