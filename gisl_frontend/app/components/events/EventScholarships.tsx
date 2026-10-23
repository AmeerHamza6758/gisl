import Link from "next/link";
import { Suspense } from "react";
import { getEventPackages, type EventPackage, type PackageIconType } from "@/lib/api/packages";
import { formatPrice } from "@/lib/format";
import { SECTION_IDS } from "@/lib/routes";

export interface EventScholarshipsProps {
  slug?: string;
  eyebrow?: string;
  heading?: string;
  /** Defaults to "{N} ways to join {eventShortName}. …" based on the packages */
  description?: string;
  eventShortName?: string;
}

/** Card colours per package icon type (the featured package has its own dark layout) */
const TIER_STYLES: Record<PackageIconType, { border: string; tileBg: string; tileColor: string }> = {
  AWARD: { border: "#FFC107", tileBg: "#FFF6D6", tileColor: "#0B1F44" },
  TICKET: { border: "#1E4FB8", tileBg: "#E6EEFC", tileColor: "#1E4FB8" },
  PRESENTATION: { border: "#0B1F44", tileBg: "#E6EEFC", tileColor: "#0B1F44" },
  MAIL: { border: "#FFC107", tileBg: "#FFF6D6", tileColor: "#0B1F44" },
};

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/** "Participation categories" section; packages and prices come from the API */
export default function EventScholarships(props: EventScholarshipsProps) {
  return (
    <section id={SECTION_IDS.packages} className="relative w-full py-20 lg:py-24 bg-[#F0F5FE] scroll-mt-4">
      <Suspense fallback={<ScholarshipsSkeleton />}>
        <ScholarshipsContent {...props} />
      </Suspense>
    </section>
  );
}

async function ScholarshipsContent({
  slug = "wsf-2027",
  eyebrow = "PARTICIPATION CATEGORIES",
  heading = "Choose how you take part",
  description,
  eventShortName = "WSF 2027",
}: EventScholarshipsProps) {
  const packages = await getEventPackages(slug).catch(() => null);
  const applyBaseUrl = `/events/${slug}/apply`;

  const featured = packages?.find((p) => p.isFeatured);
  const tiers = packages?.filter((p) => p !== featured) ?? [];
  const count = packages?.length ?? 0;
  const intro =
    description ??
    `${NUMBER_WORDS[count] ?? count} ways to join ${eventShortName}. Compare what each category includes and apply for the one that fits you.`;

  return (
    <div className="container-page flex flex-col gap-12">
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
        {count > 0 && (
          <p className="font-chivo font-normal text-base leading-6 text-[#6B7280] max-w-[400px]">
            {intro}
          </p>
        )}
      </div>

      {packages === null ? (
        <p className="font-chivo text-base text-[#6B7280]">
          Participation categories are temporarily unavailable. Please check back shortly.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {featured && <FeaturedCard pkg={featured} applyUrl={`${applyBaseUrl}?tier=${featured.slug}`} />}
          {tiers.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {tiers.map((pkg) => (
                <TierCard key={pkg.id} pkg={pkg} applyUrl={`${applyBaseUrl}?tier=${pkg.slug}`} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeaturedCard({ pkg, applyUrl }: { pkg: EventPackage; applyUrl: string }) {
  return (
    <div className="w-full bg-[#13305F] shadow-[0px_24px_48px_rgba(11,31,68,0.25)] rounded-[20px] overflow-hidden flex flex-col lg:flex-row items-stretch">
      <div className="w-full lg:w-[456px] bg-[#0B1F44] p-8 flex flex-col justify-between gap-6 shrink-0">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#FFC107] flex items-center justify-center shrink-0">
              <PackageIcon type="AWARD" color="#0B1F44" />
            </div>
            <div className="border-2 border-white/30 rounded-lg px-3 py-1">
              <span className="font-chivo font-medium text-sm leading-5 tracking-[0.08em] uppercase text-white">
                {pkg.badge}
              </span>
            </div>
            {pkg.subBadge && (
              <div className="bg-[#FFC107] rounded-lg px-3 py-1">
                <span className="font-chivo font-medium text-sm leading-5 text-[#0B1F44]">
                  {pkg.subBadge}
                </span>
              </div>
            )}
          </div>

          <h3 className="font-montserrat font-semibold text-2xl sm:text-[28px] leading-9 text-white">
            {pkg.name}
          </h3>

          <div className="flex items-baseline gap-2 pt-2">
            <span className="font-montserrat font-bold text-5xl sm:text-[56px] leading-[64px] text-[#FFC107]">
              {formatPrice(pkg.price, pkg.currency)}
            </span>
            {pkg.priceNote && (
              <span className="font-chivo font-normal text-xs leading-4 text-white/70">
                {pkg.priceNote}
              </span>
            )}
          </div>

          <Link
            href={applyUrl}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FFC107] hover:bg-[#E0A800] rounded-xl font-chivo font-medium text-base text-[#0B1F44] transition-colors w-fit mt-1"
          >
            <span>Apply Now</span>
            <ArrowIcon />
          </Link>
        </div>

        {pkg.notice && (
          <div className="p-4 rounded-xl bg-white/[0.06] border-2 border-white/[0.12] flex items-start gap-2.5">
            <svg className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            <p className="font-chivo font-normal text-xs leading-4 text-white/70">{pkg.notice}</p>
          </div>
        )}
      </div>

      {/* Ticket perforation */}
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
        <h4 className="font-montserrat font-semibold text-lg leading-6 text-white">What&apos;s included</h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pkg.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <GoldenTick dark />
              <span className="font-chivo font-normal text-sm leading-5 text-white">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function TierCard({ pkg, applyUrl }: { pkg: EventPackage; applyUrl: string }) {
  const style = TIER_STYLES[pkg.iconType];

  return (
    <div className="bg-white rounded-[20px] shadow-[0px_16px_40px_rgba(11,31,68,0.1)] flex flex-col justify-between overflow-hidden">
      <div className="p-6 flex flex-col gap-4" style={{ borderTop: `6px solid ${style.border}` }}>
        <div className="flex items-center justify-between gap-3">
          <div className="border-2 border-[#0B1F44]/20 rounded-lg px-3 py-1">
            <span className="font-chivo font-medium text-sm leading-5 tracking-[0.08em] uppercase text-[#0B1F44]">
              {pkg.badge}
            </span>
          </div>
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: style.tileBg }}
          >
            <PackageIcon type={pkg.iconType} color={style.tileColor} />
          </div>
        </div>

        <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44] min-h-[48px]">
          {pkg.name}
        </h3>

        <div className="flex items-baseline gap-2">
          <span className="font-montserrat font-bold text-[44px] leading-[52px] text-[#1E4FB8]">
            {formatPrice(pkg.price, pkg.currency)}
          </span>
          {pkg.priceNote && (
            <span className="font-chivo font-normal text-xs leading-4 text-[#6B7280]">{pkg.priceNote}</span>
          )}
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
          <ul className="flex flex-col gap-3">
            {pkg.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <GoldenTick />
                <span className="font-chivo font-normal text-sm leading-5 text-[#1A1A1A]">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={applyUrl}
          className="w-full h-14 py-4 px-8 border-2 border-[#1E4FB8] rounded-xl font-chivo font-medium text-base leading-4 text-[#1E4FB8] hover:bg-[#1E4FB8] hover:text-white transition-colors flex items-center justify-center gap-2 mt-auto"
        >
          <span>Apply Now</span>
          <ArrowIcon />
        </Link>
      </div>
    </div>
  );
}

function ScholarshipsSkeleton() {
  return (
    <div className="container-page flex flex-col gap-12 animate-pulse" aria-busy="true">
      <div className="h-24 w-full max-w-[776px] rounded-xl bg-white/70" />
      <div className="h-[420px] w-full rounded-[20px] bg-white/70" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[560px] rounded-[20px] bg-white/70" />
        ))}
      </div>
    </div>
  );
}

function GoldenTick({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
        dark ? "bg-white/[0.08]" : "bg-[#FFF6D6]"
      }`}
    >
      <svg className="w-4 h-4 text-[#FFC107]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function PackageIcon({ type, color }: { type: PackageIconType; color: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: type === "AWARD" ? 2 : 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (type) {
    case "AWARD":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case "PRESENTATION":
      return (
        <svg {...common}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case "MAIL":
      return (
        <svg {...common}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          <path d="M13 5v2" />
          <path d="M13 17v2" />
          <path d="M13 11v2" />
        </svg>
      );
  }
}
