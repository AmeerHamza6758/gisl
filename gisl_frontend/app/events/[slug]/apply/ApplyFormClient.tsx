"use client";

import { useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useApplicationCheckout } from "@/hooks/useApplicationCheckout";
import type { EventPackage } from "@/lib/api/packages";
import { formatPrice } from "@/lib/format";
import ApplicationFields from "./_components/ApplicationFields";
import ApplySidebar from "./_components/ApplySidebar";
import PaymentCard from "./_components/PaymentCard";
import { DEFAULT_HELP, type HelpContact, type KeyDateItem } from "./_components/apply-form.config";
import { useApplyForm } from "./_components/useApplyForm";

export interface ApplyFormClientProps {
  slug: string;
  eventName: string;
  /** The package chosen via `?tier=` */
  pkg: EventPackage;
  /** Built from the event on the server (`buildKeyDates`) */
  keyDates: KeyDateItem[];
  helpContact?: HelpContact;
}

/**
 * Apply page client component.
 * Validates inputs, saves application, and routes to Stripe Hosted Checkout
 * or redirects to the standalone Thank You page upon completion.
 */
export default function ApplyFormClient({
  slug,
  pkg,
  keyDates,
  helpContact = DEFAULT_HELP,
}: ApplyFormClientProps) {
  const router = useRouter();
  const requiresQuestions = Boolean(pkg.requiresQuestions);
  const form = useApplyForm(requiresQuestions);
  const checkout = useApplicationCheckout(slug, pkg.slug);
  const amountLabel = formatPrice(pkg.price, pkg.currency);
  const feeTitle = `${pkg.badge} · ${pkg.priceNote ?? "Fee"}`;

  // If application status is returned directly, navigate to the standalone thank you page
  useEffect(() => {
    if (checkout.result?.reference) {
      router.push(`/events/${slug}/apply/success?reference=${checkout.result.reference}`);
    }
  }, [checkout.result, router, slug]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = form.validateAll();
    if (result.invalidField) {
      // Bring first validation error into view
      const field = document.getElementById(result.invalidField);
      const target = field && field.offsetParent === null ? field.parentElement : field;
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    await checkout.submit(result.values, result.files, requiresQuestions);
  };

  return (
    <div className="w-full flex flex-col lg:flex-row items-start justify-center gap-6">
      {/* Form Column */}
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

      {/* Sidebar with benefits, key dates and contact */}
      <ApplySidebar benefits={pkg.features} keyDates={keyDates} helpContact={helpContact} />
    </div>
  );
}
