"use client";

import Link from "next/link";
import Checkbox from "@/app/components/ui/Checkbox";
import CountryDropdown from "@/app/components/ui/CountryDropdown";
import Dropdown from "@/app/components/ui/Dropdown";
import Input from "@/app/components/ui/Input";
import Textarea from "@/app/components/ui/Textarea";
import type { ForumModule, Gender } from "@/lib/api/applications";
import { ROUTES } from "@/lib/routes";
import {
  ANSWER_MAX_LENGTH,
  CONTRIBUTION_OPTIONS,
  CONTRIBUTION_OTHER_MAX_LENGTH,
  FORUM_MODULE_OPTIONS,
  GENDER_OPTIONS,
  phoneCodes,
} from "./apply-form.config";
import DocumentUpload from "./DocumentUpload";
import FormSection, { SectionDivider } from "./FormSection";
import { MailIcon, UserIcon } from "./icons";
import type { ApplyFormState } from "./useApplyForm";

const fieldIcon = "text-[#6B7280]";

export default function ApplicationFields({ form }: { form: ApplyFormState }) {
  const { values, errors, sections, setField } = form;
  const contributionNumber = sections.questions ? 4 : 3;
  const otherSelected = values.contributionAreas.includes("OTHER");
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

      <FormSection number={1} title="Personal information" description="Tell us who you are.">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            id="firstName"
            label="First name"
            required
            autoComplete="given-name"
            maxLength={60}
            placeholder="Enter your first name"
            value={values.firstName}
            onChange={(e) => setField("firstName", e.target.value)}
            error={errors.firstName}
            leftIcon={<UserIcon className={fieldIcon} />}
          />
          <Input
            id="lastName"
            label="Last name"
            required
            autoComplete="family-name"
            maxLength={60}
            placeholder="Enter your last name"
            value={values.lastName}
            onChange={(e) => setField("lastName", e.target.value)}
            error={errors.lastName}
            leftIcon={<UserIcon className={fieldIcon} />}
          />
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            id="email"
            type="email"
            label="Email address"
            required
            autoComplete="email"
            maxLength={254}
            placeholder="name@example.com"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            error={errors.email}
            leftIcon={<MailIcon className={fieldIcon} />}
          />
          <Input
            id="phoneNumber"
            type="tel"
            label="Phone number"
            required
            autoComplete="tel-national"
            maxLength={20}
            placeholder="300 1234567"
            value={values.phoneNumber}
            onChange={(e) => setField("phoneNumber", e.target.value)}
            error={errors.phoneNumber}
            prefix={
              <div className="flex items-center gap-1.5 pr-2 border-r border-[#D1D5DB] shrink-0">
                <select
                  aria-label="Country calling code"
                  value={values.phoneCode}
                  onChange={(e) => setField("phoneCode", e.target.value)}
                  className="bg-transparent font-chivo font-medium text-sm  outline-none cursor-pointer"
                >
                  {phoneCodes.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.code}
                    </option>
                  ))}
                </select>
              </div>
            }
          />
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <Dropdown
            id="gender"
            label="Gender"
            required
            placeholder="Select your gender"
            options={GENDER_OPTIONS}
            value={values.gender}
            onChange={(val) => setField("gender", val as Gender)}
            error={errors.gender}
          />
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <CountryDropdown
            id="nationalityCode"
            label="Nationality"
            placeholder="Select your nationality"
            required
            value={values.nationalityCode}
            onChange={(val) => setField("nationalityCode", val)}
            error={errors.nationalityCode}
          />
          <CountryDropdown
            id="countryCode"
            label="Country of residence"
            placeholder="Select your country of residence"
            required
            value={values.countryCode}
            onChange={(val) => setField("countryCode", val)}
            error={errors.countryCode}
          />
        </div>
      </FormSection>

      <SectionDivider />

      <FormSection
        number={2}
        title="Documents"
        description="Uploaded securely and only visible to the GISL review team."
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <DocumentUpload field="profilePhoto" form={form} />
          <DocumentUpload field="passport" form={form} />
        </div>
        <DocumentUpload field="cv" form={form} />
      </FormSection>

      {sections.questions && (
        <>
          <SectionDivider />

          <FormSection
            number={3}
            title="Application questions"
            description="Help the selection committee get to know you."
          >
            <div className="w-full">
              <Textarea
                id="professionalIntro"
                label="Please provide a brief professional introduction, highlighting your background, experience, key skills, and notable achievements."
                required
                maxLength={ANSWER_MAX_LENGTH}
                placeholder="Your background, experience, key skills and notable achievements…"
                value={values.professionalIntro}
                onChange={(e) => setField("professionalIntro", e.target.value)}
                error={errors.professionalIntro}
                showCharCount={false}
                rows={5}
              />
            </div>

            <div className="w-full">
              <Textarea
                id="contributionPlan"
                label="How would you contribute your knowledge, experience, or ideas to the discussions at the World Sustainability Forum?"
                required
                maxLength={ANSWER_MAX_LENGTH}
                placeholder="The perspectives, expertise or ideas you would bring to the forum…"
                value={values.contributionPlan}
                onChange={(e) => setField("contributionPlan", e.target.value)}
                error={errors.contributionPlan}
                showCharCount={false}
                rows={5}
              />
            </div>

            <Dropdown
              id="forumModule"
              label="Which of the following forum modules best matches your interests and professional or academic background?"
              required
              placeholder="Select one module"
              options={FORUM_MODULE_OPTIONS}
              value={values.forumModule}
              onChange={(val) => setField("forumModule", val as ForumModule)}
              helperText="Please select the one module you are most interested in."
              error={errors.forumModule}
            />
          </FormSection>
        </>
      )}

      {sections.contribution && (
        <>
          <SectionDivider />

          <FormSection
            number={contributionNumber}
            title="How would you like to contribute to the forum?"
            description="Please select all areas in which you are interested in participating."
          >
            <div id="contributionAreas" className="w-full grid grid-cols-1 md:grid-cols-2 gap-3">
              {CONTRIBUTION_OPTIONS.map((option) => (
                <Checkbox
                  key={option.value}
                  id={`contribution-${option.value}`}
                  label={option.label}
                  checked={values.contributionAreas.includes(option.value)}
                  onChange={(e) =>
                    setField(
                      "contributionAreas",
                      e.target.checked
                        ? [...values.contributionAreas, option.value]
                        : values.contributionAreas.filter((area) => area !== option.value),
                    )
                  }
                />
              ))}
            </div>
            {errors.contributionAreas && (
              <p className="font-chivo text-xs text-[#DC2626] -mt-3" role="alert">
                {errors.contributionAreas}
              </p>
            )}
            {otherSelected && (
              <Input
                id="contributionOther"
                label="Please specify"
                required
                maxLength={CONTRIBUTION_OTHER_MAX_LENGTH}
                placeholder="Tell us how else you would like to contribute"
                value={values.contributionOther}
                onChange={(e) => setField("contributionOther", e.target.value)}
                error={errors.contributionOther}
              />
            )}
          </FormSection>
        </>
      )}

      <SectionDivider />

      <div className="w-full pt-2">
        <Checkbox
          id="consents"
          checked={values.consents}
          onChange={(e) => setField("consents", e.target.checked)}
          error={errors.consents}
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
  );
}
