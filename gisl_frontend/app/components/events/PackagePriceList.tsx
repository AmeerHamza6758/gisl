import { Suspense } from "react";
import { getEventPackages, type EventPackage } from "@/lib/api/packages";
import { formatPrice } from "@/lib/format";

interface PackagePriceListProps {
  eventSlug?: string;
  initialPackages?: EventPackage[];
}

const ROW_SHADOW = "shadow-[0px_8px_24px_rgba(11,31,68,0.05)]";

export default function PackagePriceList({
  eventSlug,
  initialPackages,
}: PackagePriceListProps) {
  if (initialPackages && initialPackages.length > 0) {
    return <PackagePriceListView packages={initialPackages} />;
  }

  return (
    <Suspense fallback={<PriceListSkeleton />}>
      <PriceListContent eventSlug={eventSlug} />
    </Suspense>
  );
}

async function PriceListContent({ eventSlug }: { eventSlug?: string }) {
  const packages = await getEventPackages(eventSlug).catch(() => []);
  if (!packages || packages.length === 0) {
    return (
      <div className="bg-white/80 rounded-xl p-4 text-center text-sm text-[#6B7280]">
        Fee options and packages available upon application.
      </div>
    );
  }

  return <PackagePriceListView packages={packages} />;
}

function PackagePriceListView({ packages }: { packages: EventPackage[] }) {
  return (
    <ul className="flex flex-col gap-2 w-full">
      {packages.map((pkg) => (
        <li
          key={pkg.id}
          className={`bg-white ${pkg.isFeatured ? "border-2 border-[#FFC107]" : ""} ${ROW_SHADOW} rounded-lg px-3 py-1.5 flex items-center justify-between`}
        >
          <span className="text-sm font-medium text-[#0B1F44]">{pkg.badge || pkg.name}</span>
          <span className="text-sm font-medium text-[#B38600]">
            {formatPrice(pkg.price, pkg.currency)}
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

