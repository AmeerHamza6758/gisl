import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import Button from "@/app/components/Button";
import ApplyHero from "@/app/components/events/ApplyHero";
import { getEventPackage, getEventPackages, type EventPackage } from "@/lib/api/packages";
import { getEventBySlug } from "@/lib/api/events";
import { ApiError } from "@/lib/api/server";
import { areApplicationsOpen, formatDateRange, formatLongDate } from "@/lib/format";
import { ROUTES } from "@/lib/routes";
import ApplyFormClient from "./ApplyFormClient";
import SelectedPackageCard from "./_components/SelectedPackageCard";
import { buildKeyDates } from "./_components/apply-form.config";

interface ApplyPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tier?: string }>;
}

export const instant = false;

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
      <Suspense fallback={<ApplyPageSkeleton />}>
        <ApplyContent params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ApplyContent({ params, searchParams }: ApplyPageProps) {
  await connection();
  const { slug } = await params;
  const { tier } = await searchParams;
  const [pkg, event] = await Promise.all([
    resolvePackage(slug, tier),
    getEventBySlug(slug).catch(() => null),
  ]);

  const eventName = event?.name ?? "";
  const eventShortName = event?.shortName ?? "";
  const dates = formatDateRange(event?.startDate, event?.endDate);
  const location =
    event?.hostCity && event?.hostCountry
      ? `${event.hostCity}, ${event.hostCountry}`
      : "";
  const eventSubtitle = [eventName, location, dates].filter(Boolean).join(" · ");
  const applicationsOpen = event ? areApplicationsOpen(event) : false;

  return (
    <>
      <ApplyHero
        slug={slug}
        eventShortName={eventShortName}
        eventName={`Apply for ${eventShortName}`}
        eventSubtitle={eventSubtitle}
        packageType={pkg.badge}
        currentStep={2}
      />
      <section className="w-full py-12">
        <div className="container-page flex flex-col gap-6" id="application-form">
          <SelectedPackageCard
            slug={slug}
            eventName={eventName}
            location={location}
            dates={dates}
            deadline={formatLongDate(event?.applicationDeadline)}
            pkg={pkg}
          />
          {applicationsOpen ? (
            <ApplyFormClient slug={slug} eventName={eventName} pkg={pkg} keyDates={buildKeyDates(event)} />
          ) : (
            <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-8 sm:p-10 flex flex-col items-center gap-4 text-center">
              <h2 className="font-montserrat font-semibold text-2xl text-[#0B1F44]">Applications are closed</h2>
              <p className="font-chivo text-base text-[#6B7280] max-w-[520px]">
                The application deadline for {eventShortName || "this event"} has passed, so new applications can no longer be submitted.
              </p>
              <Button href={ROUTES.event(slug)} variant="primary" size="md" showIcon={false}>
                Back to event
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

async function resolvePackage(slug: string, tier?: string): Promise<EventPackage> {
  try {
    if (tier) return await getEventPackage(slug, tier);
    const packages = await getEventPackages(slug);
    const pkg = packages[0];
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
      <div className="container-page pt-12">
        <div className="h-[274px] w-full rounded-[20px] bg-[#13305F]/20" />
      </div>
      <div className="container-page py-6 flex flex-col lg:flex-row gap-6">
        <div className="h-[900px] w-full rounded-[20px] bg-white" />
        <div className="h-[600px] w-full lg:w-[320px] xl:w-[384px] shrink-0 rounded-[20px] bg-white" />
      </div>
    </div>
  );
}
