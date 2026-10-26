"use client";

import Link from "next/link";
import Checkbox from "@/app/components/ui/Checkbox";
import Dropdown from "@/app/components/ui/Dropdown";
import Input from "@/app/components/ui/Input";
import Textarea from "@/app/components/ui/Textarea";
import type { ReferralSource } from "@/lib/api/applications";
import { ROUTES } from "@/lib/routes";
import {
  COUNTRY_OPTIONS,
  MOTIVATION_MAX_LENGTH,
  PHONE_PREFIX_OPTIONS,
  REFERRAL_OPTIONS,
} from "./apply-form.config";
import CvUpload from "./CvUpload";
import FormSection, { SectionDivider } from "./FormSection";
import { BriefcaseIcon, BuildingIcon, GlobeIcon, MailIcon, UserIcon } from "./icons";
import type { ApplyFormState } from "./useApplyForm";

const fieldIcon = "text-[#6B7280]";

/** Card 1 of the apply page: applicant details, CV and consent (sections 1–5) */
export default function ApplicationFields({ form }: { form: ApplyFormState }) {
  const { values, errors, cv, setField, selectCv, removeCv } = form;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-6 sm:p-8 shadow-[0px_12px_32px_rgba(11,31,68,0.08)] flex flex-col items-start gap-8">
      <div className="w-full flex flex-col items-start gap-2">
        <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-[34px] sm:leading-[36px] text-[#0B1F44]">
          Application form
        </h2>
        <p className="font-chivo text-sm leading-5 text-[#6B7280]">
          Fields marked <span className="text-[#DC2626] font-bold">*</span> are required.
        </p>
      </div>

      <FormSection number={1} title="Personal details" description="Tell us who you are.">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            id="fullName"
            label="Full name"
            required
            autoComplete="name"
            maxLength={120}
            placeholder="Enter your full name"
            value={values.fullName}
            onChange={(e) => setField("fullName", e.target.value)}
            error={errors.fullName}
            leftIcon={<UserIcon className={fieldIcon} />}
          />
          <Input
            id="email"
            type="email"
            label="Email"
            required
            autoComplete="email"
            maxLength={254}
            placeholder="name@example.com"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            error={errors.email}
            leftIcon={<MailIcon className={fieldIcon} />}
          />
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            id="phoneNumber"
            type="tel"
            label="Phone / WhatsApp"
            required
            autoComplete="tel-national"
            maxLength={20}
            placeholder="300 1234567"
            value={values.phoneNumber}
            onChange={(e) => setField("phoneNumber", e.target.value)}
            error={errors.phoneNumber}
            prefix={
              <div className="flex items-center gap-1.5 pr-2 mr-1 border-r border-[#D1D5DB] shrink-0">
                <select
                  aria-label="Country calling code"
                  value={values.phoneCode}
                  onChange={(e) => setField("phoneCode", e.target.value)}
                  className="bg-transparent font-chivo font-medium text-sm text-[#0B1F44] outline-none cursor-pointer pr-1 focus:text-[#1E4FB8]"
                >
                  {PHONE_PREFIX_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.value} {opt.label.includes("(") ? `(${opt.label.split("(")[1]}` : ""}
                    </option>
                  ))}
                </select>
              </div>
            }
          />
          <Dropdown
            id="countryCode"
            label="Country"
            required
            placeholder="Select your country"
            options={COUNTRY_OPTIONS}
            value={values.countryCode}
            onChange={(val) => setField("countryCode", val)}
            error={errors.countryCode}
            leftIcon={<GlobeIcon className={fieldIcon} />}
          />
        </div>

        <div className="w-full">
          <Input
            id="dateOfBirth"
            type="date"
            label="Date of birth"
            required
            autoComplete="bday"
            max={today}
            value={values.dateOfBirth}
            onChange={(e) => setField("dateOfBirth", e.target.value)}
            error={errors.dateOfBirth}
          />
        </div>
      </FormSection>

      <SectionDivider />

      <FormSection number={2} title="Education & work" description="Your current studies or role.">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            id="educationOrJob"
            label="Education or job"
            required
            maxLength={150}
            placeholder="e.g. MSc student or Policy analyst"
            value={values.educationOrJob}
            onChange={(e) => setField("educationOrJob", e.target.value)}
            error={errors.educationOrJob}
            leftIcon={<BriefcaseIcon className={fieldIcon} />}
          />
          <Input
            id="organization"
            label="University or organization"
            required
            autoComplete="organization"
            maxLength={200}
            placeholder="Name of your university or organization"
            value={values.organization}
            onChange={(e) => setField("organization", e.target.value)}
            error={errors.organization}
            leftIcon={<BuildingIcon className={fieldIcon} />}
          />
        </div>
      </FormSection>

      <SectionDivider />

      <FormSection number={3} title="Your motivation" description="A short answer is enough.">
        <div className="w-full">
          <Textarea
            id="motivation"
            label="Why do you want to attend?"
            required
            maxLength={MOTIVATION_MAX_LENGTH}
            placeholder="Share what you hope to learn, contribute and take back to your community…"
            value={values.motivation}
            onChange={(e) => setField("motivation", e.target.value)}
            helperText="Keep it short — a few sentences."
            error={errors.motivation}
            showCharCount={false}
            rows={4}
          />
        </div>
      </FormSection>

      <SectionDivider />

      <FormSection number={4} title="CV" description="Upload your latest CV.">
        <CvUpload file={cv} error={errors.cv} onSelect={selectCv} onRemove={removeCv} />
      </FormSection>

      <SectionDivider />

      <div className="w-full flex flex-col items-start gap-4">
        <Dropdown
          id="referralSource"
          label="How did you hear about us?"
          required
          placeholder="Select an option"
          options={REFERRAL_OPTIONS}
          value={values.referralSource}
          onChange={(val) => setField("referralSource", val as ReferralSource)}
          error={errors.referralSource}
        />

        <div className="w-full pt-2">
          <Checkbox
            id="privacyAccepted"
            checked={values.privacyAccepted}
            onChange={(e) => setField("privacyAccepted", e.target.checked)}
            error={errors.privacyAccepted}
            label={
              <span className="font-chivo text-sm text-[#1A1A1A] leading-5">
                I agree to the{" "}
                <Link
                  href={ROUTES.privacyPolicy}
                  target="_blank"
                  className="text-[#1E4FB8] underline hover:text-[#163c8c]"
                >
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href={ROUTES.refundPolicy}
                  target="_blank"
                  className="text-[#1E4FB8] underline hover:text-[#163c8c]"
                >
                  Refund &amp; Cancellation Policy
                </Link>
                .<span className="text-[#DC2626] font-bold ml-1">*</span>
              </span>
            }
          />
        </div>
      </div>
    </div>
  );
}
