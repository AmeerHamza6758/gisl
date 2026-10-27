import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Button from "./components/Button";
import { ClockIcon, MailIcon, MessageCircleIcon, UsersIcon } from "./components/contact/icons";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Page Not Found | GISL",
};

const HELPFUL_LINKS = [
  { label: "About Us", href: ROUTES.about, icon: UsersIcon },
  { label: "FAQ", href: ROUTES.faq, icon: MessageCircleIcon },
  { label: "Contact Us", href: ROUTES.contact, icon: MailIcon },
] as const;

const PILL_CLASS =
  "inline-flex items-center gap-2 rounded-[var(--radius-sm)] border-2 border-[var(--color-border-subtle)] bg-white px-3 py-2 text-sm font-medium leading-5";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[680px] w-full flex-col items-center justify-center gap-6 overflow-hidden bg-[var(--color-bg-subtle)] px-4 pt-[120px] pb-16 text-center sm:px-10">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[calc(50%+32px)] -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-montserrat text-[180px] font-bold leading-none tracking-[-0.04em] text-[var(--color-border-subtle)] sm:text-[280px] lg:text-[400px]"
      >
        404
      </span>

      <span className={`${PILL_CLASS} text-[var(--color-primary)]`}>
        <ClockIcon size={14} />
        Error 404
      </span>

      <h1 className="font-montserrat text-[40px] font-bold leading-[48px] text-[var(--color-primary-dark)] md:text-[56px] md:leading-[64px]">
        Page Not Found
      </h1>

      <p className="max-w-[560px] text-base leading-7 text-[var(--color-text-muted)] md:text-lg">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have been moved. Let&rsquo;s get you
        back on track.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button href={ROUTES.home} size="md" iconPosition="right">
          Back to Home
        </Button>
        {/* <Button href={ROUTES.contact} variant="outline" size="md" showIcon={false}>
          Contact us
        </Button> */}
      </div>

      <nav aria-labelledby="helpful-links" className="flex w-full flex-col items-center gap-3">
        <p
          id="helpful-links"
          className="text-xs uppercase leading-4 tracking-[0.08em] text-[var(--color-text-muted)]"
        >
          Or try one of these
        </p>
        <ul className="flex flex-wrap justify-center gap-2">
          {HELPFUL_LINKS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <HelpfulLink href={href} icon={<Icon size={14} className="text-[var(--color-primary)]" />}>
                {label}
              </HelpfulLink>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

function HelpfulLink({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`${PILL_CLASS} text-[var(--color-primary-dark)] transition-colors hover:border-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-border-subtle)]`}
    >
      {icon}
      {children}
    </Link>
  );
}
