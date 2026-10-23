import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ApplyHero from "@/app/components/events/ApplyHero";
import { getEventPackage, getEventPackages, type EventPackage } from "@/lib/api/packages";
import { ApiError } from "@/lib/api/server";
import ApplyFormClient from "./ApplyFormClient";

interface ApplyPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tier?: string }>;
}

/** Event data is still hardcoded; it moves to the Events API later */
const EVENT = {
  name: "World Sustainability Forum 2027",
  shortName: "WSF 2027",
  subtitle: "World Sustainability Forum 2027 · Baku, Azerbaijan · 10–13 March 2027",
};

export function generateStaticParams() {
  return [{ slug: "wsf-2027" }];
}

export const metadata: Metadata = {
  title: `Apply for ${EVENT.shortName} | GISL`,
  description: `Complete your application for the ${EVENT.name} in Baku, Azerbaijan.`,
};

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
  const pkg = await resolvePackage(slug, tier);

  return (
    <>
      <ApplyHero
        slug={slug}
        eventName={`Apply for ${EVENT.shortName}`}
        eventSubtitle={EVENT.subtitle}
        packageType={pkg.shortName}
        currentStep={2}
      />
      <section className="w-full py-12">
        <div className="container-page" id="application-form">
          <ApplyFormClient slug={slug} eventName={EVENT.name} pkg={pkg} />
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
