import { Suspense } from "react";
import { getEventPackages, type EventPackage, type PackageIconType } from "@/lib/api/packages";
import { formatPrice } from "@/lib/format";
import { SECTION_IDS } from "@/lib/routes";
import Button from "../Button";

export interface EventScholarshipsProps {
  slug?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
  eventShortName?: string;
  applicationsOpen?: boolean;
}

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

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
  slug,
  eventShortName,
  applicationsOpen = true,
}: EventScholarshipsProps) {
  const packages = await getEventPackages(slug).catch(() => null);
  const applyBaseUrl = `/events/${slug}/apply`;
  const count = packages?.length ?? 0;
  return (
    <div className="container-page flex flex-col gap-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="flex flex-col items-start gap-4 max-w-[776px]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-[2px] bg-[#E0A800]" />
            <span className=" font-medium text-sm leading-5 tracking-[0.08em] uppercase text-[#1E4FB8]">
              Participation categories
            </span>
          </div>
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-[#0B1F44] leading-[44px]">
            Choose how you take part
          </h2>
        </div>
        <p className=" font-normal text-base leading-6 text-[#6B7280] max-w-[400px]">
          {`${NUMBER_WORDS[count]} ways to join ${eventShortName}. Compare what each category includes and apply for the one that fits you.`}
        </p>
      </div>

      {packages === null ? (
        <p className=" text-base text-[#6B7280]">
          Participation categories are temporarily unavailable. Please check back shortly.
        </p>
      ) : packages.length === 0 ? (
        <p className=" text-base text-[#6B7280]">
          No participation categories available at this time.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch w-full">
          {packages.map((pkg) => (
            <TierCard
              key={pkg.id}
              pkg={pkg}
              applyUrl={applicationsOpen ? `${applyBaseUrl}?tier=${pkg.slug}` : null}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function TierCard({ pkg, applyUrl }: { pkg: EventPackage; applyUrl: string | null }) {
  const displaySubBadge = pkg.subBadge?.trim() || (pkg.totalSeats ? `${pkg.totalSeats} SEATS` : null);

  return (
    <div className="bg-[#0B1F44] rounded-[20px] shadow-[0px_16px_40px_rgba(11,31,68,0.1)] flex flex-col justify-between overflow-hidden">
      <div className="p-6 flex flex-col gap-4 bg-[#0B1F44]">
        <div className="flex items-center justify-between gap-3 w-full">
          <div className="flex flex-wrap items-center gap-2">
            <div className="border-2 border-[#D1D5DB] rounded-lg px-3 py-1">
              <span className=" font-medium text-xs sm:text-sm leading-5 tracking-[0.08em] uppercase text-white">
                {pkg.badge}
              </span>
            </div>

            {displaySubBadge && (
              <div className="bg-[#FFC107] text-[#0B1F44] rounded-lg px-2.5 py-1  font-semibold text-xs leading-5 uppercase tracking-wide flex items-center gap-1.5 shadow-sm">
                <span>{displaySubBadge}</span>
              </div>
            )}
          </div>

          <div className="w-11 h-11 rounded-xl bg-[#FFC107] flex items-center justify-center shrink-0">
            <PackageIcon type={pkg.iconType} color="#0B1F44" />
          </div>
        </div>

        <h3 className="font-montserrat font-semibold text-lg leading-6 text-white min-h-[48px]">
          {pkg.name}
        </h3>

        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-montserrat font-bold text-[40px] sm:text-[44px] leading-[52px] text-[#FFC107]">
            {formatPrice(pkg.price, pkg.currency)}
          </span>
          {pkg.priceNote && (
            <span className=" font-normal text-[10px] sm:text-sm leading-5 text-white/70">
              {pkg.priceNote}
            </span>
          )}
        </div>
      </div>

      <div className="relative h-6 flex items-center w-full shrink-0">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-[#0B1F44]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[#13305F]" />
        <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-[#F0F5FE] z-10" />
        <div className="w-full border-t-2 border-dashed border-[#D1D5DB] mx-6 z-10" />
        <div className="absolute -right-3 top-0 w-6 h-6 rounded-full bg-[#F0F5FE] z-10" />
      </div>

      <div className="p-6 flex flex-col justify-between flex-1 gap-6 bg-[#13305F]">
        <div className="flex flex-col gap-4">
          <span className=" font-normal text-xs leading-4 tracking-[0.08em] uppercase text-white">
            Includes
          </span>
          <ul className="flex flex-col gap-3">
            {pkg.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#26416C] flex items-center justify-center shrink-0">
                  <img src="/icons/golden-tick.svg" alt="" width={16} height={16} className="shrink-0" />
                </div>
                <span className=" font-normal text-sm leading-5 text-white">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        {applyUrl ? (
          <Button href={applyUrl} className="mt-auto w-full" variant="outline-dark" size="lg">
            Apply Now
          </Button>
        ) : (
          <Button className="mt-auto w-full" variant="outline-dark" size="lg" showIcon={false} disabled>
            Applications closed
          </Button>
        )}
      </div>
    </div>
  );
}

function ScholarshipsSkeleton() {
  return (
    <div className="container-page flex flex-col gap-12 animate-pulse" aria-busy="true">
      <div className="h-24 w-full max-w-[776px] rounded-xl bg-white/70" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[560px] rounded-[20px] bg-white/70" />
        ))}
      </div>
    </div>
  );
}

function PackageIcon({ type, color = "#0B1F44" }: { type?: PackageIconType; color?: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 2,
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
