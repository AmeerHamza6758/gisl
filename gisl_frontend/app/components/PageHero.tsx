import Link from "next/link";
import { CalendarIcon, ChevronRightIcon } from "./contact/icons";

export interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  image?: string;
  lastUpdated?: string;
}

export default function PageHero({
  title,
  subtitle,
  breadcrumbs = [],
  image = "",
  lastUpdated,
}: PageHeroProps) {
  return (
    <section
      className="flex min-h-[400px] w-full flex-col items-center justify-center gap-5 px-4 pt-[120px] pb-14 text-center sm:px-10 md:min-h-[480px]"
      style={
        image
          ? {
            backgroundImage: `linear-gradient(0deg, rgba(11, 31, 68, 0.6), rgba(11, 31, 68, 0.6)), url('${encodeURI(image)}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }
          : {
            backgroundImage: "linear-gradient(90deg, #0B1F44 0%, #13305F 100%)",
          }
      }
    >
      {breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 rounded-[var(--radius-sm)] border-2 border-white/16 bg-white/[0.08] px-3 py-2 text-xs leading-4">
            {breadcrumbs.map((crumb, i) => {
              const isCurrent = i === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="flex items-center gap-2">
                  {i > 0 && <ChevronRightIcon size={12} className="text-[var(--color-accent)]" />}
                  {crumb.href && !isCurrent ? (
                    <Link href={crumb.href} className="text-white/72 transition-colors hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white" aria-current={isCurrent ? "page" : undefined}>
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <h1 className="font-montserrat text-[40px] font-bold leading-[48px] text-white md:text-[56px] md:leading-[64px]">
        {title}
      </h1>

      {subtitle && (
        <p className="max-w-[640px] text-base leading-7 text-white/72 md:text-lg">
          {subtitle}
        </p>
      )}

      {lastUpdated && (
        <div className="mt-1 inline-flex items-center gap-2.5 rounded-xl border-2 border-[#DCE7F9] bg-white px-5 py-2.5 shadow-sm">
          <CalendarIcon size={22} className="text-[#1E4FB8]" />
          <span className="font-montserrat text-sm font-semibold leading-5 text-[#0B1F44] sm:text-base">
            Last updated: {lastUpdated}
          </span>
        </div>
      )}
    </section>
  );
}
