import React from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export interface ApplyHeroProps {
  slug?: string;
  eventName?: string;
  eventSubtitle?: string;
  packageType?: string;
  currentStep?: 1 | 2 | 3;
}

export default function ApplyHero({
  slug = "wsf-2027",
  eventName = "Apply for WSF 2027",
  eventSubtitle = "World Sustainability Forum 2027 · Baku, Azerbaijan · 10–13 March 2027",
  packageType = "Fully Funded",
  currentStep = 2,
}: ApplyHeroProps) {
  return (
    <section
      className="relative w-full min-h-[440px] lg:h-[452px] flex flex-col justify-end pt-32 md:pt-[160px] pb-12"
      style={{
        backgroundImage: `
          linear-gradient(180deg, rgba(11, 31, 68, 0.2) 0%, rgba(11, 31, 68, 0.95) 100%),
          linear-gradient(0deg, rgba(11, 31, 68, 0.55), rgba(11, 31, 68, 0.55)),
          url('/images/main-hero-img.png')
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container-page flex flex-col gap-6">
        
        {/* Top Row: Back Button + Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Back Button */}
          <Link
            href={`/events/${slug}`}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.12] border-2 border-white/[0.24] text-white hover:bg-white/[0.18] transition-colors"
          >
            <svg
              className="w-4 h-4 shrink-0 text-[#FFC107]"
              viewBox="0 0 16 16"
              fill="none"
              stroke="#FFC107"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 12L6 8L10 4" />
            </svg>
            <span className="font-chivo text-sm font-medium leading-5">
              Back to WSF 2027
            </span>
          </Link>

          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.08] border-2 border-white/16 text-xs text-white/72">
            <Link
              href={`/events/${slug}`}
              className="hover:text-white transition-colors"
            >
              WSF 2027
            </Link>

            <svg
              className="w-3 h-3 shrink-0 text-[#FFC107]"
              viewBox="0 0 12 12"
              fill="none"
              stroke="#FFC107"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.5 2.5L8 6L4.5 9.5" />
            </svg>

            <Link href={ROUTES.eventPackages(slug)} className="hover:text-white transition-colors">
              Packages
            </Link>

            <svg
              className="w-3 h-3 shrink-0 text-[#FFC107]"
              viewBox="0 0 12 12"
              fill="none"
              stroke="#FFC107"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.5 2.5L8 6L4.5 9.5" />
            </svg>

            <span className="text-white font-medium">{packageType}</span>
          </div>

          <Link
            href={ROUTES.eventPackages(slug)}
            className="font-chivo text-sm font-medium text-[#FFC107] underline-offset-4 hover:underline"
          >
            Change package
          </Link>
        </div>

        {/* Heading & Subtitle */}
        <div className="flex flex-col gap-2">
          <h1 className="font-montserrat text-3xl sm:text-4xl lg:text-[56px] font-bold text-white leading-tight lg:leading-[64px]">
            {eventName}
          </h1>

          <p className="font-chivo text-base sm:text-lg text-white/72 leading-7">
            {eventSubtitle}
          </p>
        </div>

        {/* Steps Progress Indicator */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          
          {/* Step 1: Choose package (Completed) — goes back to the packages section */}
          <Link
            href={ROUTES.eventPackages(slug)}
            title="Choose a different package"
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg transition-colors hover:bg-white/[0.16] ${
              currentStep > 1
                ? "bg-white/[0.08] border-2 border-white/16 text-white"
                : currentStep === 1
                ? "bg-[#FFC107] text-[#0B1F44]"
                : "bg-white/[0.08] border-2 border-white/16 text-white/72"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                currentStep > 1
                  ? "bg-white/[0.16]"
                  : currentStep === 1
                  ? "bg-[#0B1F44] text-[#FFC107]"
                  : "bg-white/[0.16]"
              }`}
            >
              {currentStep > 1 ? (
                <svg
                  className="w-3 h-3 text-[#FFC107]"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="#FFC107"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10 3L4.5 8.5L2 6" />
                </svg>
              ) : (
                <span className="text-xs font-normal">1</span>
              )}
            </div>
            <span className="font-chivo text-sm font-medium leading-5">
              Choose package
            </span>
          </Link>

          {/* Divider */}
          <div className="hidden sm:block w-8 h-[2px] bg-white/30" />

          {/* Step 2: Application form (Active) */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${
              currentStep === 2
                ? "bg-[#FFC107] text-[#0B1F44]"
                : currentStep > 2
                ? "bg-white/[0.08] border-2 border-white/16 text-white"
                : "bg-white/[0.08] border-2 border-white/16 text-white/72"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                currentStep === 2
                  ? "bg-[#0B1F44] text-[#FFC107]"
                  : "bg-white/[0.16] text-white"
              }`}
            >
              <span className="text-xs font-normal">2</span>
            </div>
            <span className="font-chivo text-sm font-medium leading-5">
              Application form
            </span>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-8 h-[2px] bg-white/30" />

          {/* Step 3: Payment (Upcoming) */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${
              currentStep === 3
                ? "bg-[#FFC107] text-[#0B1F44]"
                : "bg-white/[0.08] border-2 border-white/16 text-white"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                currentStep === 3
                  ? "bg-[#0B1F44] text-[#FFC107]"
                  : "bg-white/[0.16] text-white"
              }`}
            >
              <span className="text-xs font-normal">3</span>
            </div>
            <span className="font-chivo text-sm font-medium leading-5">
              Payment
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
