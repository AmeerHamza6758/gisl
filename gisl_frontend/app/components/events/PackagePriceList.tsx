import { Suspense } from "react";
import { getEventPackages } from "@/lib/api/packages";
import { formatPrice } from "@/lib/format";

interface PackagePriceListProps {
  eventSlug?: string;
}

const ROW_SHADOW = "shadow-[0px_8px_24px_rgba(11,31,68,0.05)]";

/** Compact package/price list (home page "Transparent fee structures" card) */
export default function PackagePriceList({ eventSlug = "wsf-2027" }: PackagePriceListProps) {
  return (
    <Suspense fallback={<PriceListSkeleton />}>
      <PriceListContent eventSlug={eventSlug} />
    </Suspense>
  );
}

async function PriceListContent({ eventSlug }: Required<PackagePriceListProps>) {
  const packages = await getEventPackages(eventSlug).catch(() => []);
  if (packages.length === 0) return null;

  return (
    <ul className="flex flex-col gap-2 w-full">
      {packages.map((pkg) => (
        <li
          key={pkg.id}
          className={`bg-white ${pkg.isFeatured ? "border-2 border-[#FFC107]" : ""} ${ROW_SHADOW} rounded-lg px-3 py-1.5 flex items-center justify-between`}
        >
          <span className="text-sm font-medium text-[#0B1F44]">{pkg.shortName}</span>
          <span className="text-sm font-medium text-[#B38600]">
            {formatPrice(pkg.price, pkg.currency)}
            {/* The featured (scholarship) price is an application fee, not a ticket price */}
            {pkg.isFeatured && " fee"}
          </span>
        </li>
      ))}
    </ul>
  );
}

function PriceListSkeleton() {
  return (
    <div className="flex flex-col gap-2 w-full animate-pulse" aria-busy="true">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={`h-8 rounded-lg bg-white ${ROW_SHADOW}`} />
      ))}
    </div>
  );
}
