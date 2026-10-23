"use client";

import { useMemo, type FormEvent } from "react";
import { Elements } from "@stripe/react-stripe-js";
import type { StripeElementsOptions } from "@stripe/stripe-js";
import { useApplicationCheckout } from "@/hooks/useApplicationCheckout";
import type { EventPackage } from "@/lib/api/packages";
import { formatPrice } from "@/lib/format";
import { getStripe } from "@/lib/stripe";
import ApplicationFields from "./_components/ApplicationFields";
import ApplicationSuccess from "./_components/ApplicationSuccess";
import ApplySidebar from "./_components/ApplySidebar";
import PaymentCard from "./_components/PaymentCard";
import {
  DEFAULT_HELP,
  DEFAULT_KEY_DATES,
  type HelpContact,
  type KeyDateItem,
} from "./_components/apply-form.config";
import { useApplyForm } from "./_components/useApplyForm";

export interface ApplyFormClientProps {
  slug: string;
  eventName: string;
  /** The package chosen via `?tier=` */
  pkg: EventPackage;
  keyDates?: KeyDateItem[];
  helpContact?: HelpContact;
}

/** Matches the site's form styling inside Stripe's card iframe */
const STRIPE_APPEARANCE: StripeElementsOptions["appearance"] = {
  theme: "stripe",
  variables: {
    colorPrimary: "#1E4FB8",
    colorText: "#1A1A1A",
    colorDanger: "#DC2626",
    borderRadius: "12px",
    fontFamily: "Chivo, system-ui, sans-serif",
  },
};

/**
 * Apply page body. Stripe Elements is set up in "deferred" mode with the package
 * amount, so the card form renders immediately; the PaymentIntent is created on
 * submit, after the application is saved.
 */
export default function ApplyFormClient(props: ApplyFormClientProps) {
  const { pkg } = props;
  const options = useMemo<StripeElementsOptions>(
    () => ({
      mode: "payment",
      amount: pkg.price,
      currency: pkg.currency.toLowerCase(),
      allowedPaymentMethodTypes: ["card"],
      appearance: STRIPE_APPEARANCE,
    }),
    [pkg.price, pkg.currency],
  );

  return (
    <Elements stripe={getStripe()} options={options}>
      <ApplyForm {...props} />
    </Elements>
  );
}

function ApplyForm({
  slug,
  eventName,
  pkg,
  keyDates = DEFAULT_KEY_DATES,
  helpContact = DEFAULT_HELP,
}: ApplyFormClientProps) {
  const form = useApplyForm();
  const checkout = useApplicationCheckout(slug, pkg.slug);
  const amountLabel = formatPrice(pkg.price, pkg.currency);
  const feeTitle = `${pkg.shortName} · ${pkg.priceNote ?? "Fee"}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const values = form.validateAll();
    if (!values || !form.cv) {
      // Let React render the error messages first, then bring the first into view
      requestAnimationFrame(() =>
        document
          .querySelector('[aria-invalid="true"], .text-\\[\\#DC2626\\]')
          ?.scrollIntoView({ behavior: "smooth", block: "center" }),
      );
      return;
    }
    await checkout.submit(values, form.cv);
  };

  return (
    <div className="w-full flex flex-col lg:flex-row items-start justify-center gap-6">
      {/* 792 + 24 + 384 = 1200 from xl; between 1024-1279 the form column flexes */}
      <div className="w-full lg:min-w-0 lg:flex-1 xl:w-[792px] xl:flex-none flex flex-col items-start gap-6">
        {checkout.result ? (
          <ApplicationSuccess result={checkout.result} eventSlug={slug} eventName={eventName} />
        ) : (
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
        )}
      </div>

      <ApplySidebar benefits={pkg.features} keyDates={keyDates} helpContact={helpContact} />
    </div>
  );
}
