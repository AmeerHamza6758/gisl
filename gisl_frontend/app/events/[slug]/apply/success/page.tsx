"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import Button from "@/app/components/Button";
import GlobalLoader from "@/app/components/ui/GlobalLoader";
import { getApplicationStatusBySession } from "@/lib/api/applications";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { SITE_EMAIL } from "@/lib/site";
import { toMajorUnits, track } from "@/lib/analytics";

const NEXT_STEPS = [
  {
    title: "Confirmation email",
    text: "Sent automatically to the email address on your application.",
    icon: "/icons/check-20-white.svg",
    alt: "Confirmed",
    card: "bg-white border-[#E6EEFC]",
    badge: "bg-[#16A34A]",
  },
  {
    title: "Application review",
    text: "Our team reviews every application through the official selection process.",
    icon: "/icons/hourglass.svg",
    alt: "Under review",
    card: "bg-[#FFFBEB] border-[#FFEBA3]",
    badge: "bg-[#FFC107]",
  },
  {
    title: "Decision by email",
    text: "You’ll hear from us within one week after the application deadline.",
    icon: "/icons/mail-20-blue.svg",
    alt: "Decision email",
    card: "bg-white border-[#E6EEFC]",
    badge: "bg-[#E6EEFC]",
  },
] as const;

type PageState = "loading" | "paid" | "pending" | "failed" | "invalid";

const POLL_INTERVAL_MS = 2500;
const MAX_POLLS = 8;

export default function ThankYouPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const slug = params.slug as string;
  const sessionId = searchParams.get("session_id");

  const [state, setState] = useState<PageState>(sessionId ? "loading" : "invalid");
  const [reference, setReference] = useState("");
  const [eventName, setEventName] = useState("");
  const [eventShortName, setEventShortName] = useState("");

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    http
      .get(ENDPOINTS.EVENTS.DETAIL(slug))
      .then((res) => {
        if (cancelled) return;
        const event = res.data?.data || res.data;
        setEventName(event?.name ?? "");
        setEventShortName(event?.shortName || event?.name || "event");
      })
      .catch(() => undefined);

    if (!sessionId) return;

    let attempts = 0;
    const check = async () => {
      attempts += 1;
      try {
        const status = await getApplicationStatusBySession(sessionId);
        if (cancelled) return;
        setReference(status.reference);

        if (status.paymentStatus === "succeeded") {
          track(
            "Purchase",
            {
              content_ids: [status.eventSlug || slug],
              content_name: status.eventSlug || slug,
              content_type: "product",
              content_category: status.packageName,
              value: toMajorUnits(status.amount),
              currency: status.currency,
              num_items: 1,
            },
            { eventId: `purchase-${status.reference}`, once: true },
          );
          track(
            "SubmitApplication",
            {
              content_ids: [status.eventSlug || slug],
              content_name: status.eventSlug || slug,
              content_type: "product",
              content_category: status.packageName,
            },
            { eventId: `application-${status.reference}`, once: true },
          );
          setState("paid");
        } else if (status.paymentStatus === "pending" && attempts < MAX_POLLS) {
          timer = setTimeout(check, POLL_INTERVAL_MS);
        } else {
          setState(status.paymentStatus === "pending" ? "pending" : "failed");
        }
      } catch {
        if (cancelled) return;
        if (attempts < MAX_POLLS) {
          timer = setTimeout(check, POLL_INTERVAL_MS);
        } else {
          setState("invalid");
        }
      }
    };
    void check();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [slug, sessionId]);

  if (state === "loading") {
    return <GlobalLoader text="Confirming your payment..." className="!bg-[#F4F6FA]" />;
  }

  if (state !== "paid") {
    const copy = {
      pending: {
        badge: "Payment processing",
        title: "We’re confirming your payment",
        text: "Your payment is still being processed. You’ll receive a confirmation email as soon as it completes — please don’t submit a second payment.",
      },
      failed: {
        badge: "Payment not completed",
        title: "Your payment didn’t go through",
        text: "Your application has not been submitted because the payment was not completed. You can try again — your card has not been charged for this attempt.",
      },
      invalid: {
        badge: "Unable to verify",
        title: "We couldn’t verify this payment",
        text: "This confirmation link is invalid or has expired. If you completed a payment, check your email for a confirmation or contact us.",
      },
    }[state];

    return (
      <main
        id="thank-you-page"
        className="fixed inset-0 z-[100] w-screen h-screen overflow-y-auto bg-[#F4F6FA] flex flex-col items-center justify-start py-6 sm:py-10 px-4"
      >
        <div className="w-full max-w-[600px] bg-white border-2 border-[#E6EEFC] rounded-[16px] sm:rounded-[20px] shadow-[0px_16px_40px_rgba(11,31,68,0.08)] p-5 sm:p-8 flex flex-col items-center gap-4 text-center mx-auto my-auto">
          <div className="flex items-center justify-center px-3 py-1 h-7 bg-[#FFFBEB] rounded-[8px] shrink-0">
            <span className="font-chivo font-medium text-[13px] leading-5 text-[#92400E]">
              {copy.badge}
            </span>
          </div>
          <h2 className="font-montserrat font-bold text-[24px] leading-8 sm:text-[28px] sm:leading-9 text-[#0B1F44] self-stretch tracking-tight">
            {copy.title}
          </h2>
          <p className="font-chivo font-normal text-[14px] leading-[22px] sm:text-[16px] sm:leading-6 text-[#6B7280] max-w-[520px] mx-auto">
            {copy.text}
          </p>
          {reference && (
            <p className="font-chivo font-medium text-[13px] leading-5 text-[#0B1F44]">
              Reference: <strong className="font-mono font-semibold break-all">{reference}</strong>
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full mt-1">
            {state === "pending" ? (
              <Button
                onClick={() => window.location.reload()}
                variant="primary"
                size="md"
                className="w-full sm:w-auto justify-center"
              >
                Check again
              </Button>
            ) : (
              <Button
                href={`/events/${slug}/apply`}
                variant="primary"
                size="md"
                className="w-full sm:w-auto justify-center"
              >
                Try again
              </Button>
            )}
            <Button
              href={`/events/${slug}`}
              variant="outline"
              size="md"
              showIcon={false}
              className="w-full sm:w-auto justify-center"
            >
              View {eventShortName || "event"}
            </Button>
          </div>
          <p className="font-chivo font-normal text-[12px] leading-4 text-center text-[#6B7280] max-w-[520px]">
            Need help? Contact us at{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="underline break-all hover:text-[#0B1F44] transition-colors">
              {SITE_EMAIL}
            </a>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main
      id="thank-you-page"
      className="fixed inset-0 z-[100] w-screen h-screen overflow-y-auto bg-[#F4F6FA] flex flex-col items-center justify-start py-6 sm:py-10 px-4"
    >
      <div className="w-full max-w-[600px] bg-white border-2 border-[#E6EEFC] rounded-[16px] sm:rounded-[20px] shadow-[0px_16px_40px_rgba(11,31,68,0.08)] p-5 sm:p-8 flex flex-col items-center gap-4 text-center mx-auto my-auto">
        <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[rgba(22,163,74,0.08)] flex items-center justify-center shrink-0">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[rgba(22,163,74,0.16)] flex items-center justify-center shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#16A34A] flex items-center justify-center shrink-0 shadow-sm">
              <Image
                src="/icons/check-26-white.svg"
                alt="Success check"
                width={20}
                height={20}
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
                priority
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-3 py-1 h-7 bg-[#E6EEFC] rounded-[8px] shrink-0">
          <span className="font-chivo font-medium text-[13px] leading-5 text-[#1E4FB8]">
            Application submitted
          </span>
        </div>

        <h2 className="font-montserrat font-bold text-[24px] leading-8 sm:text-[28px] sm:leading-9 text-[#0B1F44] self-stretch tracking-tight">
          Thank you for applying!
        </h2>

        <p className="font-chivo font-normal text-[14px] leading-[22px] sm:text-[16px] sm:leading-6 text-[#6B7280] max-w-[520px] mx-auto">
          We’ve received your application for the {eventName}. A confirmation email is on its
          way to your inbox.
        </p>

        <div className="rounded-md bg-[#F4F6FA] px-3 py-2.5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 shrink-0">
          <div className="flex items-center gap-2 shrink-0">
            <Image src="/icons/hash-blue.svg" alt="Application ID" width={16} height={16} className="shrink-0" />
            <span className="font-chivo font-medium text-[13px] leading-5 text-[#0B1F44]">
              Application ID:{" "}
              <strong className="font-mono text-[#0B1F44] font-semibold break-all">{reference}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Image src="/icons/mail-blue.svg" alt="Email confirmation" width={16} height={16} className="shrink-0" />
            <span className="font-chivo font-medium text-[13px] leading-5 text-[#0B1F44]">
              Confirmation sent to your email
            </span>
          </div>
        </div>

        <div className="w-full flex flex-col items-start gap-2.5 text-left mt-1">
          <h3 className="font-montserrat font-semibold text-[16px] leading-6 text-[#0B1F44]">
            What happens next
          </h3>

          {NEXT_STEPS.map((step) => (
            <div key={step.title} className={`w-full border-2 rounded-[12px] p-3 flex items-start gap-3 ${step.card}`}>
              <div className={`w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 ${step.badge}`}>
                <Image src={step.icon} alt={step.alt} width={16} height={16} className="w-4 h-4 shrink-0" />
              </div>
              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <h4 className="font-chivo font-medium text-[14px] leading-5 text-[#0B1F44]">{step.title}</h4>
                <p className="font-chivo font-normal text-[13px] leading-5 text-[#6B7280]">{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full mt-1">
          <Button
            href={`/events/${slug}`}
            variant="outline"
            size="md"
            showIcon={false}
            className="w-full sm:w-auto justify-center"
          >
            View {eventShortName}
          </Button>
            <Button href="/" variant="primary" size="md" className="w-full sm:w-auto justify-center">
            Go to Home
          </Button>
        </div>

        <p className="font-chivo font-normal text-[12px] leading-4 text-center text-[#6B7280] max-w-[520px]">
          Didn’t get the email? Check your spam folder or contact us at{" "}
          <a
            href={`mailto:${SITE_EMAIL}`}
            className="underline break-all hover:text-[#0B1F44] transition-colors"
          >
            {SITE_EMAIL}
          </a>
        </p>
      </div>
    </main>
  );
}
