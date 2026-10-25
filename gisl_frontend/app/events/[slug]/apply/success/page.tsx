"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import Button from "@/app/components/Button";
import GlobalLoader from "@/app/components/ui/GlobalLoader";
import { getApplicationStatusBySession } from "@/lib/api/applications";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";

export default function ThankYouPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const slug = params.slug as string;
  const sessionId = searchParams.get("session_id");
  const queryRef = searchParams.get("reference");

  const [loading, setLoading] = useState(true);
  const [reference, setReference] = useState(queryRef || "");
  const [eventName, setEventName] = useState("");
  const [eventShortName, setEventShortName] = useState("");

  useEffect(() => {
    async function init() {
      try {
        const [eventRes, statusData] = await Promise.all([
          http.get(ENDPOINTS.EVENTS.DETAIL(slug)),
          sessionId ? getApplicationStatusBySession(sessionId) : Promise.resolve(null),
        ]);

        const event = eventRes.data?.data || eventRes.data;
        setEventName(event.name);
        setEventShortName(event.shortName || event.name);

        if (statusData?.reference) {
          setReference(statusData.reference);
        }
      } catch (err) {
        console.error("Failed to load confirmation:", err);
      } finally {
        setLoading(false);
      }
    }

    init();
  }, [slug, sessionId]);

  if (loading) {
    return <GlobalLoader text="Verifying your application..." className="!bg-[#F4F6FA]" />;
  }

  return (
    <main
      id="thank-you-page"
      className="fixed inset-0 z-[100] w-screen h-screen overflow-y-auto bg-[#F4F6FA] flex flex-col items-center justify-start sm:justify-center py-8 sm:py-12 md:py-16 px-4"
    >
      <div className="w-full max-w-[720px] bg-white border-2 border-[#E6EEFC] rounded-[16px] sm:rounded-[20px] shadow-[0px_16px_40px_rgba(11,31,68,0.08)] p-5 sm:p-8 md:p-12 flex flex-col items-center gap-5 sm:gap-6 text-center mx-auto my-auto transition-all">
        {/* Top green success icon */}
        <div className="w-[84px] h-[84px] sm:w-[96px] sm:h-[96px] rounded-full bg-[rgba(22,163,74,0.08)] flex items-center justify-center shrink-0">
          <div className="w-[64px] h-[64px] sm:w-[72px] sm:h-[72px] rounded-full bg-[rgba(22,163,74,0.16)] flex items-center justify-center shrink-0">
            <div className="w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] rounded-full bg-[#16A34A] flex items-center justify-center shrink-0 shadow-sm">
              <Image
                src="/icons/check-26-white.svg"
                alt="Success check"
                width={26}
                height={26}
                className="w-5 h-5 sm:w-[26px] sm:h-[26px] shrink-0"
                priority
              />
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex flex-row items-center justify-center px-3 py-1 gap-2 h-7 bg-[#E6EEFC] rounded-[8px] shrink-0">
          <span className="font-chivo font-medium text-[13px] sm:text-[14px] leading-5 text-[#1E4FB8]">
            Application submitted
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-montserrat font-bold text-[26px] sm:text-[32px] md:text-[36px] leading-[32px] sm:leading-[40px] md:leading-[44px] text-[#0B1F44] self-stretch tracking-tight">
          Thank you for applying!
        </h2>

        {/* Description */}
        <p className="font-chivo font-normal text-[15px] sm:text-[17px] md:text-[18px] leading-[22px] sm:leading-[26px] md:leading-[28px] text-[#6B7280] self-stretch max-w-[620px] mx-auto">
          We’ve received your application for the {eventName}. A confirmation email is on its
          way to your inbox.
        </p>

        {/* Details Pill */}
        <div className="rounded-md bg-[#F4F6FA] p-3 sm:px-4 sm:py-3 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 shrink-0">
          <div className="flex items-center gap-2 shrink-0">
            <Image
              src="/icons/hash-blue.svg"
              alt="Application ID"
              width={16}
              height={16}
              className="shrink-0"
            />
            <span className="font-chivo font-medium text-[13px] sm:text-[14px] leading-5 text-[#0B1F44]">
              Application ID:{" "}
              <strong className="font-mono text-[#0B1F44] font-semibold break-all">
                {reference}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Image
              src="/icons/mail-blue.svg"
              alt="Email confirmation"
              width={16}
              height={16}
              className="shrink-0"
            />
            <span className="font-chivo font-medium text-[13px] sm:text-[14px] leading-5 text-[#0B1F44]">
              Confirmation sent to your email
            </span>
          </div>
        </div>

        {/* What happens next */}
        <div className="w-full max-w-[620px] flex flex-col items-start gap-3 sm:gap-4 text-left self-stretch mt-1 sm:mt-2">
          <h3 className="font-montserrat font-semibold text-[17px] sm:text-[18px] leading-6 text-[#0B1F44] self-stretch">
            What happens next
          </h3>

          <div className="w-full min-h-[72px] sm:min-h-[80px] bg-white border-2 border-[#E6EEFC] rounded-[12px] p-3.5 sm:p-4 flex items-start gap-3 sm:gap-4 self-stretch">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] bg-[#16A34A] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
              <Image
                src="/icons/check-20-white.svg"
                alt="Confirmed"
                width={20}
                height={20}
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
              />
            </div>
            <div className="flex flex-col gap-0.5 sm:gap-1 flex-1 min-w-0">
              <h4 className="font-chivo font-medium text-[14px] leading-5 text-[#0B1F44]">
                Confirmation email
              </h4>
              <p className="font-chivo font-normal text-[13px] sm:text-[14px] leading-5 text-[#6B7280]">
                Sent automatically to the email address on your application.
              </p>
            </div>
          </div>

          <div className="w-full min-h-[72px] sm:min-h-[80px] bg-[#FFFBEB] border-2 border-[#FFEBA3] rounded-[12px] p-3.5 sm:p-4 flex items-start gap-3 sm:gap-4 self-stretch">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] bg-[#FFC107] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
              <Image
                src="/icons/hourglass.svg"
                alt="Under review"
                width={20}
                height={20}
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
              />
            </div>
            <div className="flex flex-col gap-0.5 sm:gap-1 flex-1 min-w-0">
              <h4 className="font-chivo font-medium text-[14px] leading-5 text-[#0B1F44]">
                Application review
              </h4>
              <p className="font-chivo font-normal text-[13px] sm:text-[14px] leading-5 text-[#6B7280]">
                Our team reviews every application through the official selection process.
              </p>
            </div>
          </div>

          <div className="w-full min-h-[72px] sm:min-h-[80px] bg-white border-2 border-[#E6EEFC] rounded-[12px] p-3.5 sm:p-4 flex items-start gap-3 sm:gap-4 self-stretch">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] bg-[#E6EEFC] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
              <Image
                src="/icons/mail-20-blue.svg"
                alt="Decision email"
                width={20}
                height={20}
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
              />
            </div>
            <div className="flex flex-col gap-0.5 sm:gap-1 flex-1 min-w-0">
              <h4 className="font-chivo font-medium text-[14px] leading-5 text-[#0B1F44]">
                Decision by email
              </h4>
              <p className="font-chivo font-normal text-[13px] sm:text-[14px] leading-5 text-[#6B7280]">
                You’ll hear from us within one week after the application deadline.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-[390px] mt-1 sm:mt-2">
          <Button
            href="/"
            variant="primary"
            size="lg"
            className="w-full sm:w-[180px] h-[52px] !text-base font-chivo font-medium justify-center shadow-sm"
          >
            Go to Home
          </Button>
          <Button
            href={`/events/${slug}`}
            variant="outline"
            size="lg"
            showIcon={false}
            className="w-full sm:w-[186px] h-[52px] !text-base font-chivo font-medium justify-center"
          >
            View {eventShortName}
          </Button>
        </div>

        {/* Footer info */}
        <p className="font-chivo font-normal text-[11px] sm:text-[12px] leading-4 text-center text-[#6B7280] max-w-[620px] self-stretch px-1">
          Didn’t get the email? Check your spam folder or contact us at{" "}
          <a
            href="mailto:info@globalinstituteforsustainableleadership.org"
            className="underline hover:text-[#0B1F44] transition-colors"
          >
            info@globalinstituteforsustainableleadership.org
          </a>
        </p>
      </div>
    </main>
  );
}
