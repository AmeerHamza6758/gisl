"use client";

import { useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useApplicationCheckout } from "@/hooks/useApplicationCheckout";
import type { EventPackage } from "@/lib/api/packages";
import { formatPrice } from "@/lib/format";
import ApplicationFields from "./_components/ApplicationFields";
import ApplySidebar from "./_components/ApplySidebar";
import PaymentCard from "./_components/PaymentCard";
import {
  asksForContribution,
  DEFAULT_HELP,
  type HelpContact,
  type KeyDateItem,
} from "./_components/apply-form.config";
import { useApplyForm } from "./_components/useApplyForm";
import { TrackOnView } from "@/app/components/analytics";
import { toMajorUnits } from "@/lib/analytics";

export interface ApplyFormClientProps {
  slug: string;
  eventName: string;
  pkg: EventPackage;
  keyDates: KeyDateItem[];
  helpContact?: HelpContact;
}
export default function ApplyFormClient({
  slug,
  eventName,
  pkg,
  keyDates,
  helpContact = DEFAULT_HELP,
}: ApplyFormClientProps) {
  const router = useRouter();
  const sections = { questions: Boolean(pkg.requiresQuestions), contribution: asksForContribution(pkg) };
  const form = useApplyForm(sections);
  const checkout = useApplicationCheckout(slug, pkg.slug, { eventName, packageName: pkg.badge });
  const amountLabel = formatPrice(pkg.price, pkg.currency);
  const feeTitle = `${pkg.badge} · ${pkg.priceNote ?? "Fee"}`;

  useEffect(() => {
    if (checkout.result?.reference) {
      router.push(`/events/${slug}/apply/success?reference=${checkout.result.reference}`);
    }
  }, [checkout.result, router, slug]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = form.validateAll();
    if (result.invalidField) {
      const field = document.getElementById(result.invalidField);
      const target = field && field.offsetParent === null ? field.parentElement : field;
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    await checkout.submit(result.values, result.files, sections);
  };

  return (
    <div className="w-full flex flex-col lg:flex-row items-start justify-center gap-6">
      <TrackOnView
        event="AddToCart"
        params={{
          content_ids: [slug],
          content_name: eventName || slug,
          content_type: "product",
          content_category: pkg.badge,
          value: toMajorUnits(pkg.price),
          currency: pkg.currency,
        }}
      />
      <div className="w-full lg:min-w-0 lg:flex-1 xl:w-[792px] xl:flex-none flex flex-col items-start gap-6">
        <form onSubmit={handleSubmit} noValidate className="w-full flex flex-col gap-6">
          <ApplicationFields form={form} />
          <PaymentCard
            feeTitle={feeTitle}
            amountLabel={amountLabel}
            isReady={checkout.isReady}
            isSubmitting={checkout.isSubmitting}
            error={checkout.error}
          />
        </form>
      </div>

      <ApplySidebar benefits={pkg.features} keyDates={keyDates} helpContact={helpContact} />
    </div>
  );
}
