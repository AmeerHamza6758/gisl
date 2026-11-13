import Button from "../Button";
import type { EventData } from "@/lib/api/events";
import { areApplicationsOpen, formatDateRange, formatLongDate } from "@/lib/format";
import { ROUTES } from "@/lib/routes";

interface UpcomingEventCardProps {
  event: EventData;
  priority?: boolean;
}

export default function UpcomingEventCard({ event }: UpcomingEventCardProps) {
  const deadline = formatLongDate(event.applicationDeadline);
  const dates = formatDateRange(event.startDate, event.endDate);
  const location = [event.hostCity, event.hostCountry].filter(Boolean).join(", ");

  const applicationsOpen = areApplicationsOpen(event);
  const exploreHref = ROUTES.event(event.slug);

  return (
    <article className="upcoming-card w-full rounded-[20px] bg-[#13305F] shadow-[0px_24px_48px_rgba(0,0,0,0.25)] border-2 border-white/14 overflow-hidden flex flex-col lg:flex-row min-h-0 lg:min-h-[440px] transition-all duration-300">
      <div className="w-full lg:w-[340px] shrink-0 bg-[#163E79] p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-5 sm:gap-6 relative z-10">
        <div className="flex flex-row md:flex-col items-center sm:items-center lg:items-center gap-4 sm:gap-6 w-full">
          <div className="w-[112px] h-[107px] bg-white rounded-xl p-3.5 flex items-center justify-center shrink-0 shadow-md">
            {event.logoUrl ? (
              <img
                src={event.logoUrl}
                alt={event.shortName || event.name}
                className="w-20 h-[75px] object-contain"
              />
            ) : (
              <img
                src="/images/Logo.svg"
                alt={event.shortName || event.name}
                className="w-20 h-[75px] object-contain"
              />
            )}
          </div>

          <div className="flex flex-col items-center gap-3 min-w-0 flex-1">
            <span className="text-xs font-normal uppercase tracking-[0.08em] text-white/72">
              {event.isFeatured ? "Featured programme" : "Upcoming programme"}
            </span>
            {event.shortName && (
              <span className="font-montserrat font-bold text-xl sm:text-2xl text-white truncate max-w-full">
                {event.shortName}
              </span>
            )}
            {dates && (
              <span className="box-border inline-flex items-center gap-2 px-3 py-2 min-h-[36px] max-w-full rounded-lg bg-white/[0.12] border-2 border-white/20 text-white text-xs leading-4">
                <img
                  src="/icons/calendar.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="w-4 h-4 shrink-0"
                />
                <span className="truncate">{dates}</span>
              </span>
            )}
          </div>
        </div>

        <div className="hidden lg:flex flex-col gap-3 w-full mt-auto pt-6">
          {applicationsOpen && (
            <Button
              variant="primary"
              size="md"
              href={ROUTES.eventPackages(event.slug)}
              className="w-full justify-center"
            >
              Apply Now
            </Button>
          )}

          <Button
            variant="outline-dark"
            size="md"
            showIcon={false}
            href={exploreHref}
            className="w-full justify-center"
          >
            Explore programme
          </Button>
        </div>
      </div>

      <div className="flex-1 bg-[#13305F] p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-6 relative z-10 min-w-0">
        <div className="flex flex-col gap-4 sm:gap-5">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            {applicationsOpen ? (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFC107] text-[#163E79] shadow-sm shrink-0">
                <svg
                  className="w-3.5 h-3.5 shrink-0"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="#163E79"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2.5 6.5L4.5 8.5L9.5 3.5" />
                </svg>
                <span className="text-xs font-semibold uppercase tracking-[0.08em]">
                  Applications open
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-white/75 shrink-0">
                <span className="w-2 h-2 rounded-full bg-white/40 shrink-0" />
                <span className="text-xs font-medium uppercase tracking-[0.08em]">
                  Applications closed
                </span>
              </div>
            )}

            {event.isFeatured && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#FFC107] bg-[#FFC107]/10 border border-[#FFC107]/25 px-3 py-1 rounded-full shrink-0">
                Featured Forum
              </span>
            )}
          </div>

          <h3 className="font-montserrat font-bold text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] text-white leading-snug sm:leading-tight lg:leading-[42px] xl:leading-[44px] tracking-tight break-words">
            {event.name}
          </h3>

          <p className="whitespace-pre-wrap font-normal text-sm sm:text-base text-white/72 leading-relaxed line-clamp-4 sm:line-clamp-5 lg:line-clamp-6 break-words">
            {event.description}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {deadline && (
              <div className="box-border inline-flex items-center gap-2 px-3 py-2 min-h-[36px] max-w-full rounded-lg bg-white/[0.12] border-2 border-white/20 text-white text-xs leading-4">
                <img
                  src="/icons/clock.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                />
                <span className="truncate">Deadline {deadline}</span>
              </div>
            )}
            {location && (
              <div className="box-border inline-flex items-center gap-2 px-3 py-2 min-h-[36px] max-w-full rounded-lg bg-white/[0.12] border-2 border-white/20 text-white text-xs leading-4">
                <img
                  src="/icons/location.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                />
                <span className="truncate">{location}</span>
              </div>
            )}
            {event.resultsNotice && (
              <div className="box-border inline-flex items-center gap-2 px-3 py-2 min-h-[36px] max-w-full rounded-lg bg-white/[0.12] border-2 border-white/20 text-white text-xs leading-4">
                <img
                  src="/icons/golden-tick.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                />
                <span className="truncate">{event.resultsNotice}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex lg:hidden flex-col sm:flex-row gap-3 w-full pt-4 mt-auto border-t border-white/10">
          {applicationsOpen && (
            <Button
              variant="primary"
              size="md"
              href={ROUTES.eventPackages(event.slug)}
              className="w-full sm:flex-1 justify-center"
            >
              Apply Now
            </Button>
          )}

          <Button
            variant="outline-dark"
            size="md"
            showIcon={false}
            href={exploreHref}
            className="w-full sm:flex-1 justify-center"
          >
            Explore programme
          </Button>
        </div>
      </div>
    </article>
  );
}
