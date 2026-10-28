import Image from "next/image";
import type { ReactNode } from "react";
import Button from "../Button";
import type { EventData } from "@/lib/api/events";
import { formatDateRange, formatLongDate } from "@/lib/format";
import { ROUTES } from "@/lib/routes";

interface UpcomingEventCardProps {
  event: EventData;
  /** Only the first card's image is above the fold-ish, so only it is preloaded */
  priority?: boolean;
}

const ICON_PATHS = {
  clock: [
    "M14.6667 7.99967C14.6667 11.6816 11.6819 14.6663 8.00004 14.6663C4.31814 14.6663 1.33337 11.6816 1.33337 7.99967C1.33337 4.31778 4.31814 1.33301 8.00004 1.33301C11.6819 1.33301 14.6667 4.31778 14.6667 7.99967Z",
    "M8 4V8L10.6667 9.33333",
  ],
  check: ["M13.3333 4L6 11.3333L2.66667 8"],
  calendar: [
    "M3.33333 2.66699H12.6667C13.403 2.66699 14 3.26395 14 4.00033V13.3337C14 14.07 13.403 14.667 12.6667 14.667H3.33333C2.59695 14.667 2 14.07 2 13.3337V4.00033C2 3.26395 2.59695 2.66699 3.33333 2.66699Z",
    "M10.6667 1.33301V3.99967M5.33333 1.33301V3.99967M2 6.66634H14",
  ],
  pin: [
    "M13.3333 6.66634C13.3333 10.6663 7.99996 14.6663 7.99996 14.6663C7.99996 14.6663 2.66663 10.6663 2.66663 6.66634C2.66663 5.25185 3.22853 3.8953 4.22872 2.8951C5.22892 1.89491 6.58547 1.33301 7.99996 1.33301C9.41445 1.33301 10.771 1.89491 11.7712 2.8951C12.7714 3.8953 13.3333 5.25185 13.3333 6.66634Z",
    "M10 6.66699C10 7.77156 9.10457 8.66699 8 8.66699C6.89543 8.66699 6 7.77156 6 6.66699C6 5.56242 6.89543 4.66699 8 4.66699C9.10457 4.66699 10 5.56242 10 6.66699Z",
  ],
} as const;

function ChipIcon({ name }: { name: keyof typeof ICON_PATHS }) {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {ICON_PATHS[name].map((d) => (
        <path key={d} d={d} stroke="#FFC107" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

function Chip({ icon, children }: { icon: keyof typeof ICON_PATHS; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.06] border-2 border-white/14 text-white text-xs">
      <ChipIcon name={icon} />
      <span>{children}</span>
    </div>
  );
}

/** One published event in the landing page "Upcoming Forums" list */
export default function UpcomingEventCard({ event, priority = false }: UpcomingEventCardProps) {
  const deadline = formatLongDate(event.applicationDeadline);
  const dates = formatDateRange(event.startDate, event.endDate);

  return (
    <article className="upcoming-card w-full p-6 sm:p-8 flex flex-col-reverse lg:flex-row items-stretch lg:items-center justify-between gap-8 group">
      <div className="relative z-10 flex-1 flex flex-col items-start gap-4 max-w-[700px] w-full">
        <span className="text-xs font-normal tracking-[0.08em] uppercase text-[#FFC107]">
          {event.isFeatured ? "Featured programme" : "Upcoming programme"}
        </span>

        <div className="flex items-center gap-3 flex-wrap">
          {event.logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element -- logo is served by the API, size unknown
            <img
              src={event.logoUrl}
              alt={event.shortName}
              className="w-9 h-9 rounded-lg object-contain bg-white/10 p-1 shrink-0"
            />
          )}
          <h4 className="font-montserrat text-2xl sm:text-[28px] font-semibold text-white leading-tight sm:leading-[36px]">
            {event.name}
          </h4>
        </div>

        <p className="text-sm font-normal text-white/72 leading-relaxed line-clamp-3">{event.description}</p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {deadline && <Chip icon="clock">Application Deadline {deadline}</Chip>}
          {event.resultsNotice && <Chip icon="check">{event.resultsNotice}</Chip>}
          {dates && <Chip icon="calendar">Event date {dates}</Chip>}
        </div>

        <div className="w-full pt-2">
          {event.isActive ? (
            <Button variant="primary" size="md" className="w-full justify-center" href={ROUTES.eventPackages(event.slug)}>
              Apply Now
            </Button>
          ) : (
            <Button
              variant="outline-dark"
              size="md"
              className="w-full justify-center"
              href={ROUTES.event(event.slug)}
            >
              Applications closed · View programme
            </Button>
          )}
        </div>
      </div>

      <div className="relative z-10 w-full lg:w-[400px] h-[240px] sm:h-[300px] lg:h-[352px] shrink-0 rounded-xl overflow-hidden shadow-lg group-hover:shadow-[0px_12px_32px_rgba(255,193,7,0.15)] transition-shadow duration-300">
        <Image
          src="/images/Baku photo (add image) 1.png"
          alt={event.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          sizes="(max-width: 1024px) 100vw, 400px"
          priority={priority}
        />

        {event.hostCountry && (
          <div className="absolute left-4 bottom-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0B1F44]/75 backdrop-blur-md border border-white/10 text-white text-xs shadow-md">
            <ChipIcon name="pin" />
            <span>Host country · {event.hostCountry}</span>
          </div>
        )}
      </div>
    </article>
  );
}
