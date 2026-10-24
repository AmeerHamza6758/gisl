import type { Metadata } from "next";

import {
  EventHero,
  EventAbout,
  EventExperience,
  EventThemes,
} from "@/app/components/events";
import TimerCounter from "@/app/components/TimerCounter";
import JoinGisl from "@/app/components/JoinGisl";
import Faqs from "@/app/components/FAQS";
import EventScholarships from "@/app/components/events/EventScholarships";
import { getEventBySlug } from "@/lib/api/events";

type EventDetailPageProps = {
  params: Promise<{ slug: string }>;
};

/** Known events are prerendered (required for `params` with Cache Components) */
export function generateStaticParams() {
  return [{ slug: "wsf-2027" }];
}

function formatEventDates(startDate?: string, endDate?: string): string | undefined {
  if (!startDate || !endDate) return undefined;
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return undefined;

  const startDay = start.getDate();
  const endDay = end.getDate();
  const month = end.toLocaleDateString("en-GB", { month: "long" });
  const year = end.getFullYear();

  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${startDay}–${endDay} ${month} ${year}`;
  }
  return `${startDay} ${start.toLocaleDateString("en-GB", { month: "short" })} – ${endDay} ${month} ${year}`;
}

function formatDeadline(deadline?: string): string | undefined {
  if (!deadline) return undefined;
  const d = new Date(deadline);
  if (isNaN(d.getTime())) return undefined;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export async function generateMetadata({ params }: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug).catch(() => null);

  const formattedTitle =
    event?.name ??
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  return {
    title: `${formattedTitle} | Events | GISL`,
    description: event?.description?.slice(0, 160) ?? "",
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug).catch(() => null);

  const eventDates = formatEventDates(event?.startDate, event?.endDate);
  const deadlineLabel = formatDeadline(event?.applicationDeadline);
  const locationLabel =
    event?.hostCity && event?.hostCountry
      ? `${event.hostCity}, ${event.hostCountry}`
      : undefined;

  const paragraphs = event?.description
    ? event.description
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : undefined;

  return (
    <main className="w-full">
      <EventHero
        slug={slug}
        title={event?.name}
        shortName={event?.shortName}
        logoUrl={event?.logoUrl ?? undefined}
        subtitle={paragraphs?.[0]}
        hostCountry={event?.hostCountry}
        hostCity={event?.hostCity}
        eventDates={eventDates}
        deadline={deadlineLabel}
        resultsNotice={event?.resultsNotice ?? undefined}
        isActive={event ? event.isActive : true}
      />

      {/* About the forum */}
      <EventAbout paragraphs={paragraphs} />

      {/* The Forum Experience */}
      <EventExperience />
      <EventThemes />
      <EventScholarships slug={slug} eventShortName={event?.shortName} />
      <TimerCounter
        deadline={event?.applicationDeadline ?? ""}
        eventDates={eventDates}
        location={locationLabel}
        description={event?.resultsNotice ?? undefined}
      />
      <JoinGisl />
      <Faqs
        eventId={event?.id}
        subtitle={
          event?.shortName
            ? `Quick answers about ${event.shortName} and applications.`
            : undefined
        }
      />
    </main>
  );
}
