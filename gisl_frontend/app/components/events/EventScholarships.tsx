import React from "react";
import Link from "next/link";

export interface ScholarshipTier {
  id: string;
  name: string;
  badge: string;
  price: string;
  priceNote?: string;
  topBorderColor?: string;
  iconTileBg?: string;
  iconTileColor?: string;
  iconType?: "ticket" | "presentation" | "mail";
  features: string[];
}

export interface FeaturedScholarshipTier {
  id: string;
  name: string;
  badge: string;
  subBadge: string;
  price: string;
  priceNote: string;
  notice: string;
  features: string[];
}

export interface EventScholarshipsProps {
  slug?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
  featuredTier?: FeaturedScholarshipTier;
  tiers?: ScholarshipTier[];
}

const DEFAULT_FEATURED: FeaturedScholarshipTier = {
  id: "fully-funded",
  name: "Apply for Consideration as a Fully Funded Participant",
  badge: "FULLY FUNDED",
  subBadge: "Limited places",
  price: "$18.49",
  priceNote: "Application fee",
  notice:
    "Fully funded places are limited and awarded through the official selection process. Specific funding inclusions will be communicated to selected participants.",
  features: [
    "World Sustainability Forum access",
    "Travel support according to the awarded funding package",
    "Accommodation according to the official programme",
    "Meals included in the official agenda",
    "Visa guidance and assistance",
    "Official Forum invitation letter",
    "Forum toolkit and merchandise",
    "Certificate of participation",
    "Opportunities for selected participants to contribute to Forum discussions",
    "International networking opportunities",
    "Cultural and learning activities",
    "Opportunities to connect with sustainability leaders and organizations",
  ],
};

const DEFAULT_TIERS: ScholarshipTier[] = [
  {
    id: "forum-delegate",
    name: "Secure Your Place as a Forum Delegate",
    badge: "DIRECT ENTRANCE",
    price: "$600",
    topBorderColor: "#1E4FB8",
    iconTileBg: "#E6EEFC",
    iconTileColor: "#1E4FB8",
    iconType: "ticket",
    features: [
      "World Sustainability Forum access",
      "Accommodation according to the official programme",
      "Meals included in the event agenda",
      "Forum toolkit and merchandise",
      "Opportunities to participate in discussions",
      "Certificate of participation",
      "Official invitation letter",
      "Networking opportunities",
      "Cultural and learning activities",
      "Access to the Forum's international community",
    ],
  },
  {
    id: "forum-access",
    name: "Participate in the World Sustainability Forum",
    badge: "FORUM ACCESS",
    price: "$199",
    topBorderColor: "#0B1F44",
    iconTileBg: "#E6EEFC",
    iconTileColor: "#0B1F44",
    iconType: "presentation",
    features: [
      "World Sustainability Forum access",
      "Visa guidance and assistance",
      "Forum toolkit and merchandise",
      "Participation in Forum sessions",
      "Opportunities to contribute to selected discussions",
      "Certificate of participation",
      "Official invitation letter",
      "Networking opportunities",
      "Cultural and learning activities",
    ],
  },
  {
    id: "invitation-letter",
    name: "Get invitation letter",
    badge: "INVITATION LETTER",
    price: "$99",
    topBorderColor: "#FFC107",
    iconTileBg: "#FFF6D6",
    iconTileColor: "#0B1F44",
    iconType: "mail",
    features: [
      "Visa Support & Official Invitation Letter",
      "Visa Documentation Checklist & Guidance",
      "Processing in 24–48 hours",
      "Opportunity to Attend WSF 2027",
    ],
  },
];

function GoldenTick({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
        dark ? "bg-white/[0.08]" : "bg-[#FFF6D6]"
      }`}
    >
      <svg className="w-4 h-4 text-[#FFC107]" viewBox="0 0 20 20" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
}

function TierIcon({
  type,
  color,
}: {
  type?: "ticket" | "presentation" | "mail";
  color: string;
}) {
  if (type === "presentation") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    );
  }

  if (type === "mail") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    );
  }

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M13 5v2" />
      <path d="M13 17v2" />
      <path d="M13 11v2" />
    </svg>
  );
}

export default function EventScholarships({
  slug = "wsf-2027",
  eyebrow = "PARTICIPATION CATEGORIES",
  heading = "Choose how you take part",
  description = "Four ways to join WSF 2027. Compare what each category includes and apply for the one that fits you.",
  featuredTier = DEFAULT_FEATURED,
  tiers = DEFAULT_TIERS,
}: EventScholarshipsProps) {
  const applyBaseUrl = `/events/${slug}/apply`;

  return (
    <section className="relative w-full py-20 lg:py-24 bg-[#F0F5FE]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 flex flex-col gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-4 max-w-[776px]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[2px] bg-[#E0A800]" />
              <span className="font-chivo font-medium text-sm leading-5 tracking-[0.08em] uppercase text-[#1E4FB8]">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-[#0B1F44] leading-[44px]">
              {heading}
            </h2>
          </div>
          <p className="font-chivo font-normal text-base leading-6 text-[#6B7280] max-w-[400px]">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {featuredTier && (
            <div className="w-full bg-[#13305F] shadow-[0px_24px_48px_rgba(11,31,68,0.25)] rounded-[20px] overflow-hidden flex flex-col lg:flex-row items-stretch">
              <div className="w-full lg:w-[456px] bg-[#0B1F44] p-8 flex flex-col justify-between gap-6 shrink-0">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#FFC107] flex items-center justify-center shrink-0">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#0B1F44"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="8" r="6" />
                        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                      </svg>
                    </div>

                    <div className="border-2 border-white/30 rounded-lg px-3 py-1">
                      <span className="font-chivo font-medium text-sm leading-5 tracking-[0.08em] uppercase text-white">
                        {featuredTier.badge}
                      </span>
                    </div>

                    <div className="bg-[#FFC107] rounded-lg px-3 py-1">
                      <span className="font-chivo font-medium text-sm leading-5 text-[#0B1F44]">
                        {featuredTier.subBadge}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-montserrat font-semibold text-2xl sm:text-[28px] leading-9 text-white">
                    {featuredTier.name}
                  </h3>

                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-montserrat font-bold text-5xl sm:text-[56px] leading-[64px] text-[#FFC107]">
                      {featuredTier.price}
                    </span>
                    <span className="font-chivo font-normal text-xs leading-4 text-white/70">
                      {featuredTier.priceNote}
                    </span>
                  </div>

                  <Link
                    href={`${applyBaseUrl}?tier=${featuredTier.id}`}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FFC107] hover:bg-[#E0A800] rounded-xl font-chivo font-medium text-base text-[#0B1F44] transition-colors w-fit mt-1"
                  >
                    <span>Apply Now</span>
                    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.06] border-2 border-white/[0.12] flex items-start gap-2.5">
                  <svg
                    className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  <p className="font-chivo font-normal text-xs leading-4 text-white/70">
                    {featuredTier.notice}
                  </p>
                </div>
              </div>

              <div className="hidden lg:flex relative w-6 flex-col items-center justify-between self-stretch shrink-0">
                <div className="w-6 h-6 rounded-full bg-[#F0F5FE] -mt-3" />
                <div className="h-full border-r-2 border-dashed border-white/25 my-2" />
                <div className="w-6 h-6 rounded-full bg-[#F0F5FE] -mb-3" />
              </div>

              <div className="flex lg:hidden relative h-6 items-center justify-between w-full shrink-0">
                <div className="w-6 h-6 rounded-full bg-[#F0F5FE] -ml-3" />
                <div className="w-full border-b-2 border-dashed border-white/25 mx-2" />
                <div className="w-6 h-6 rounded-full bg-[#F0F5FE] -mr-3" />
              </div>

              <div className="flex-1 bg-[#13305F] p-8 flex flex-col justify-center gap-6">
                <h4 className="font-montserrat font-semibold text-lg leading-6 text-white">
                  What&apos;s included
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {featuredTier.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <GoldenTick dark={true} />
                      <span className="font-chivo font-normal text-sm leading-5 text-white">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tiers && tiers.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="bg-white rounded-[20px] shadow-[0px_16px_40px_rgba(11,31,68,0.1)] flex flex-col justify-between overflow-hidden"
                >
                  <div
                    className="p-6 flex flex-col gap-4"
                    style={{ borderTop: `6px solid ${tier.topBorderColor || "#1E4FB8"}` }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="border-2 border-[#0B1F44]/20 rounded-lg px-3 py-1">
                        <span className="font-chivo font-medium text-sm leading-5 tracking-[0.08em] uppercase text-[#0B1F44]">
                          {tier.badge}
                        </span>
                      </div>

                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: tier.iconTileBg || "#E6EEFC" }}
                      >
                        <TierIcon
                          type={tier.iconType}
                          color={tier.iconTileColor || "#1E4FB8"}
                        />
                      </div>
                    </div>

                    <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44] min-h-[48px]">
                      {tier.name}
                    </h3>

                    <div className="font-montserrat font-bold text-[44px] leading-[52px] text-[#1E4FB8]">
                      {tier.price}
                    </div>
                  </div>

                  <div className="relative h-6 flex items-center justify-between w-full shrink-0">
                    <div className="absolute -left-3 w-6 h-6 rounded-full bg-[#F0F5FE] z-10" />
                    <div className="w-full border-t-2 border-dashed border-[#D1D5DB] mx-6" />
                    <div className="absolute -right-3 w-6 h-6 rounded-full bg-[#F0F5FE] z-10" />
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1 gap-6">
                    <div className="flex flex-col gap-4">
                      <span className="font-chivo font-normal text-xs leading-4 tracking-[0.08em] uppercase text-[#6B7280]">
                        Includes
                      </span>

                      <div className="flex flex-col gap-3">
                        {tier.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-3">
                            <GoldenTick dark={false} />
                            <span className="font-chivo font-normal text-sm leading-5 text-[#1A1A1A]">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={`${applyBaseUrl}?tier=${tier.id}`}
                      className="w-full h-14 py-4 px-8 border-2 border-[#1E4FB8] rounded-xl font-chivo font-medium text-base leading-4 text-[#1E4FB8] hover:bg-[#1E4FB8] hover:text-white transition-colors flex items-center justify-center gap-2 mt-auto"
                    >
                      <span>Apply Now</span>
                      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
