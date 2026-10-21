import type { Metadata } from "next";
import { ApplyHero } from "@/app/components/events";
import ApplyFormClient from "./ApplyFormClient";

interface ApplyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ApplyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const formattedTitle =
    slug === "wsf-2027" || slug === "world-sustainability-forum-2027"
      ? "Apply for WSF 2027"
      : `Apply for ${slug
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ")}`;

  return {
    title: `${formattedTitle} | GISL`,
    description: `Complete your application for the World Sustainability Forum 2027 in Baku, Azerbaijan.`,
  };
}

export default async function ApplyPage({ params }: ApplyPageProps) {
  const { slug } = await params;

  return (
    <main className="w-full min-h-screen bg-[#F4F6FA] pb-24">
      {/* Top Section: Apply Hero */}
      <ApplyHero
        slug={slug}
        eventName="Apply for WSF 2027"
        eventSubtitle="World Sustainability Forum 2027 · Baku, Azerbaijan · 10–13 March 2027"
        packageType="Fully Funded"
        currentStep={2}
      />

      {/* Application Form Body Container */}
      <section className="w-full py-12 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1200px] w-full mx-auto" id="application-form">
          <ApplyFormClient slug={slug} />
        </div>
      </section>
    </main>
  );
}
