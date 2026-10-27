import Link from "next/link";
import type { EventPackage } from "@/lib/api/packages";
import { formatPrice } from "@/lib/format";
import { ROUTES } from "@/lib/routes";
import { AlertIcon, ArrowRightIcon, CalendarIcon, ClockIcon, MapPinIcon } from "./icons";

export interface SelectedPackageCardProps {
  slug: string;
  eventName: string;
  location: string;
  dates: string;
  deadline: string;
  pkg: EventPackage;
}

/** Ticket-style summary above the form: the event on the left, the chosen package on the right */
export default function SelectedPackageCard({
  slug,
  eventName,
  location,
  dates,
  deadline,
  pkg,
}: SelectedPackageCardProps) {
  const meta = [
    { icon: MapPinIcon, label: location },
    { icon: CalendarIcon, label: dates },
    { icon: ClockIcon, label: deadline && `Deadline ${deadline}` },
  ].filter((item) => item.label);
  const subBadge = pkg.subBadge?.trim();

  return (
    <section
      aria-label="Selected package"
      className="w-full flex flex-col lg:flex-row items-stretch rounded-[20px] bg-[#13305F] shadow-[0px_16px_40px_rgba(11,31,68,0.2)] overflow-hidden"
    >
      {/* Forum */}
      <div className="flex-1 min-w-0 flex flex-col items-start gap-4 bg-[#0B1F44] p-6 sm:p-8">
        <span className="font-chivo text-xs leading-4 tracking-[0.08em] uppercase text-[#FFC107]">
          You&rsquo;re applying to
        </span>
        <h2 className="font-montserrat font-semibold text-2xl leading-8 sm:text-[28px] sm:leading-9 text-white">
          {eventName}
        </h2>
        {meta.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {meta.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-lg border-2 border-white/14 bg-white/[0.06] px-3 py-2 font-chivo text-xs leading-4 text-white"
              >
                <Icon size={16} className="shrink-0 text-[#FFC107]" />
                {label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Perforation: notches take the page background */}
      <div aria-hidden="true" className="hidden lg:flex w-6 shrink-0 flex-col items-center justify-between bg-[#13305F]">
        <div className="-mt-3 h-6 w-6 rounded-full bg-[#F4F6FA]" />
        <div className="my-3 flex-1 border-r-2 border-dashed border-white/25" />
        <div className="-mb-3 h-6 w-6 rounded-full bg-[#F4F6FA]" />
      </div>

      {/* Package */}
      <div className="w-full lg:w-[384px] lg:shrink-0 flex flex-col items-start gap-3 p-6 sm:p-8 border-t-2 border-dashed border-white/25 lg:border-t-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg border-2 border-white/30 px-3 py-1 font-chivo text-xs leading-4 tracking-[0.08em] uppercase text-white">
            Selected package
          </span>
          {subBadge && (
            <span className="rounded-lg bg-[#FFC107] px-3 py-1 font-chivo text-xs leading-4 text-[#0B1F44]">
              {subBadge}
            </span>
          )}
        </div>

        <h3 className="font-montserrat font-semibold text-[22px] leading-7 text-white">{pkg.name}</h3>

        <p className="flex flex-wrap items-end gap-2">
          <span className="font-montserrat font-bold text-[44px] leading-[52px] text-[#FFC107]">
            {formatPrice(pkg.price, pkg.currency)}
          </span>
          <span className="pb-2 font-chivo text-xs leading-4 text-white/72">
            {pkg.priceNote || "Application fee"}
          </span>
        </p>

        {pkg.notice && (
          <p className="flex items-start gap-2 font-chivo text-xs leading-4 text-white/72">
            <AlertIcon size={16} className="shrink-0 text-[#FFC107]" />
            {pkg.notice}
          </p>
        )}

        <Link
          href={ROUTES.eventPackages(slug)}
          className="mt-1 inline-flex items-center gap-1 font-chivo font-medium text-sm leading-5 text-white hover:underline"
        >
          Change package
          <ArrowRightIcon size={16} className="text-[#FFC107]" />
        </Link>
      </div>
    </section>
  );
}
