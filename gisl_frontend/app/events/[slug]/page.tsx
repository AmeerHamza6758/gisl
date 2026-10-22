import type { Metadata } from "next";
import EventHero from "@/app/components/events/EventHero";
import EventExperience from "@/app/components/events/EventExperience";
import EventThemes from "@/app/components/events/EventThemes";
import EventScholarships from "@/app/components/events/EventScholarships";
import TimerCounter from "@/app/components/TimerCounter";
import JoinGisl from "@/app/components/JoinGisl";
import Faqs from "@/app/components/FAQS";

type EventDetailPageProps = {
  params: Promise<{ slug: string }>;
};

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
      <EventExperience />
      <EventThemes />
      <EventScholarships slug={slug} />
      <TimerCounter deadline="2027-02-15T23:59:59" />
      <JoinGisl />
      <Faqs />
    </main>
  );
}
