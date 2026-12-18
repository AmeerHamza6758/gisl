import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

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
import { TrackOnView } from "@/app/components/analytics";
import { getEventBySlug } from "@/lib/api/events";
import { ApiError } from "@/lib/api/server";
import { areApplicationsOpen, formatDateRange, formatLongDate } from "@/lib/format";

type EventDetailPageProps = {
  params: Promise<{ slug: string }>;
};
export const instant = false;

export async function generateMetadata({ params }: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    return null;
  });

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
  await connection();
  const { slug } = await params;
  const event = await getEventBySlug(slug).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });

  const eventDates = formatDateRange(event?.startDate, event?.endDate);
  const deadlineLabel = formatLongDate(event?.applicationDeadline);
  const applicationsOpen = areApplicationsOpen(event);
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
      <TrackOnView
        event="ViewContent"
        params={{
          content_ids: [slug],
          content_name: event?.name ?? slug,
          content_type: "product",
        }}
      />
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
        applicationsOpen={applicationsOpen}
      />

      <EventAbout paragraphs={paragraphs} />

      <EventExperience />
      <EventThemes />
       <TimerCounter
        deadline={event?.applicationDeadline ?? ""}
        eventDates={eventDates}
        location={locationLabel}
        description={event?.resultsNotice ?? undefined}
        eventSlug={slug}
        applicationsOpen={applicationsOpen}
        eventName={event?.shortName || event?.name}
      />
      <EventScholarships slug={slug} eventShortName={event?.shortName} applicationsOpen={applicationsOpen} />
     
      <JoinGisl eventSlug={slug} applicationsOpen={applicationsOpen} />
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
