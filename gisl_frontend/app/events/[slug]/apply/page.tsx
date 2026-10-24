import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ApplyHero from "@/app/components/events/ApplyHero";
import { getEventPackage, getEventPackages, type EventPackage } from "@/lib/api/packages";
import { getEventBySlug } from "@/lib/api/events";
import { ApiError } from "@/lib/api/server";
import ApplyFormClient from "./ApplyFormClient";

interface ApplyPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tier?: string }>;
}

export function generateStaticParams() {
  return [{ slug: "wsf-2027" }];
}

export async function generateMetadata({ params }: ApplyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug).catch(() => null);
  const shortName = event?.shortName ?? "";
  const name = event?.name ?? "";

  return {
    title: `Apply for ${shortName} | GISL`,
    description: `Complete your application for ${name}.`,
  };
}

export default function ApplyPage({ params, searchParams }: ApplyPageProps) {
  return (
    <main className="w-full min-h-screen bg-[#F4F6FA] pb-24">
      {/* `?tier=` and package data are request-time data → streamed inside Suspense */}
      <Suspense fallback={<ApplyPageSkeleton />}>
        <ApplyContent params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ApplyContent({ params, searchParams }: ApplyPageProps) {
  const { slug } = await params;
  const { tier } = await searchParams;
  const [pkg, event] = await Promise.all([
    resolvePackage(slug, tier),
    getEventBySlug(slug).catch(() => null),
  ]);

  const eventName = event?.name ?? "";
  const eventShortName = event?.shortName ?? "";
  const dates =
    event?.startDate && event?.endDate
      ? `${new Date(event.startDate).getDate()}–${new Date(event.endDate).getDate()} ${new Date(event.endDate).toLocaleDateString("en-GB", { month: "long" })} ${new Date(event.endDate).getFullYear()}`
      : "";
  const location =
    event?.hostCity && event?.hostCountry
      ? `${event.hostCity}, ${event.hostCountry}`
      : "";
  const eventSubtitle = [eventName, location, dates].filter(Boolean).join(" · ");

  return (
    <>
      <ApplyHero
        slug={slug}
        eventName={`Apply for ${eventShortName}`}
        eventSubtitle={eventSubtitle}
        packageType={pkg.badge}
        currentStep={2}
      />
      <section className="w-full py-12">
        <div className="container-page" id="application-form">
          <ApplyFormClient slug={slug} eventName={eventName} pkg={pkg} />
        </div>
      </section>
    </>
  );
}

/** The `?tier=` package, or the event's featured package when no tier is given */
async function resolvePackage(slug: string, tier?: string): Promise<EventPackage> {
  try {
    if (tier) return await getEventPackage(slug, tier);
    const packages = await getEventPackages(slug);
    const pkg = packages.find((p) => p.isFeatured) ?? packages[0];
    if (!pkg) notFound();
    return pkg;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

function ApplyPageSkeleton() {
  return (
    <div className="w-full animate-pulse" aria-busy="true" aria-label="Loading application form">
      <div className="h-[440px] lg:h-[452px] w-full bg-[#0B1F44]" />
      <div className="container-page py-12 flex flex-col lg:flex-row gap-6">
        <div className="h-[900px] w-full rounded-[20px] bg-white" />
        <div className="h-[600px] w-full lg:w-[320px] xl:w-[384px] shrink-0 rounded-[20px] bg-white" />
      </div>
    </div>
  );
}
