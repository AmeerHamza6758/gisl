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

type EventDetailPageProps = {
  params: Promise<{ slug: string }>;
};

/** Known events are prerendered (required for `params` with Cache Components) */
export function generateStaticParams() {
  return [{ slug: "wsf-2027" }];
}

export async function generateMetadata({ params }: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const formattedTitle =
    slug === "wsf-2027" || slug === "world-sustainability-forum-2027"
      ? "World Sustainability Forum 2027"
      : slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

  return {
    title: `${formattedTitle} | Events | GISL`,
    description: `An international, multi-stakeholder platform for dialogue, collaboration and practical solutions — hosted in Baku, Azerbaijan.`,
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;

  return (
    <main className="w-full">
      <EventHero slug={slug} />

      {/* About the forum */}
      <EventAbout />

      {/* The Forum Experience */}
      <EventExperience />
      <EventThemes />
      <EventScholarships slug={slug} />
      <TimerCounter deadline="2027-02-15T23:59:59" />
      <JoinGisl />
      <Faqs />
    </main>
  );
}
