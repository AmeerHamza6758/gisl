import type { LegalBlock } from "@/lib/legal/types";
import type { ReactNode } from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { SITE_EMAIL, SITE_NAME, SITE_URL, SITE_WHATSAPP, SITE_WHATSAPP_LINK } from "@/lib/site";
import { CheckCircleIcon, GlobeIcon, MailIcon, WhatsAppIcon } from "../contact/icons";

const COMPACT_ITEM_LENGTH = 48;

function Intro({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="text-base leading-7 text-[var(--color-text-main)]">{text}</p>;
}

function ListBlock({ intro, items }: { intro?: string; items: string[] }) {
  const compact = items.every((item) => item.length <= COMPACT_ITEM_LENGTH);
  return (
    <div className="flex flex-col gap-3">
      <Intro text={intro} />
      <ul className={`grid gap-x-6 gap-y-3 ${compact ? "sm:grid-cols-2" : ""}`}>
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-base leading-7 text-[var(--color-text-muted)]">
            <CheckCircleIcon size={20} className="mt-[4px] shrink-0 text-[var(--color-primary)]" />
            <span className="min-w-0 wrap-anywhere">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ScheduleBlock({ intro, rows }: { intro?: string; rows: { label: string; text: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      <Intro text={intro} />
      <ol className="overflow-hidden rounded-[var(--radius-md)] border-2 border-[var(--color-border-subtle)]">
        {rows.map((row, i) => (
          <li
            key={row.label}
            className="grid border-[var(--color-border-subtle)] sm:grid-cols-[240px_minmax(0,1fr)] [&:not(:first-child)]:border-t-2"
          >
            <div className="flex items-center gap-3 bg-[var(--color-bg-subtle)] px-4 py-3 sm:px-5 sm:py-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] font-montserrat text-xs font-bold text-white">
                {i + 1}
              </span>
              <span className="font-montserrat text-sm font-semibold leading-5 text-[var(--color-primary-dark)]">
                {row.label}
              </span>
            </div>
            <p className="px-4 py-3 text-base leading-7 text-[var(--color-text-muted)] sm:px-5 sm:py-4">{row.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ContactBlock({
  intro,
  organization,
  email,
  subject,
}: {
  intro?: string;
  organization: string;
  email: string;
  subject?: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <Intro text={intro} />
      <div className="flex flex-col gap-4 rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)] p-5 sm:flex-row sm:items-start">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-blue-100)] text-[var(--color-primary)]">
          <MailIcon size={22} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 text-sm leading-5">
          <p className="font-montserrat text-base font-semibold leading-6 text-[var(--color-primary-dark)]">
            {organization}
          </p>
          <dl className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-[var(--color-text-muted)]">Email:</dt>
              <dd>
                <a href={`mailto:${email}`} className="break-all font-medium text-[var(--color-primary)] hover:underline">
                  {email}
                </a>
              </dd>
            </div>
            {subject && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <dt className="text-[var(--color-text-muted)]">Subject:</dt>
                <dd className="rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-2 py-0.5 font-medium text-[var(--color-primary-dark)]">
                  {subject}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}

const CONTACT_FORM_URL = `${SITE_URL.replace(/^https?:\/\//, "").replace(/\/+$/, "")}${ROUTES.contact}`;
const contactLinkClass = "break-all font-medium text-[var(--color-primary)] hover:underline";

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-blue-100)] text-[var(--color-primary)]">
        {icon}
      </div>
      <div className="flex min-w-0 flex-col">
        <dt className="text-xs uppercase tracking-[0.08em] text-[var(--color-text-muted)]">{label}</dt>
        <dd className="text-sm leading-5">{children}</dd>
      </div>
    </div>
  );
}

function ContactDetailsBlock() {
  return (
    <div className="flex flex-col gap-4">
      <Intro text={`For questions or concerns, please contact the ${SITE_NAME} (GISL):`} />
      <dl className="flex flex-col gap-4 rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)] p-5">
        <ContactRow icon={<MailIcon size={20} />} label="Email">
          <a href={`mailto:${SITE_EMAIL}`} className={contactLinkClass}>
            {SITE_EMAIL}
          </a>
        </ContactRow>
        <ContactRow icon={<WhatsAppIcon size={20} />} label="WhatsApp">
          <a href={SITE_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={contactLinkClass}>
            {SITE_WHATSAPP}
          </a>
        </ContactRow>
        <ContactRow icon={<GlobeIcon size={20} />} label="Website">
          <Link href={ROUTES.contact} className={contactLinkClass}>
            {CONTACT_FORM_URL}
          </Link>
        </ContactRow>
      </dl>
    </div>
  );
}

export default function LegalBlocks({ blocks }: { blocks: LegalBlock[] }) {
  return blocks.map((block, i) => {
    switch (block.type) {
      case "paragraph":
        return (
          <p key={i} className="text-base leading-7 text-[var(--color-text-muted)] wrap-anywhere">
            {block.text}
          </p>
        );
      case "note":
        return (
          <p
            key={i}
            className="rounded-r-[var(--radius-sm)] border-l-4 border-[var(--color-accent)] bg-[var(--color-yellow-50)] px-4 py-3 text-base font-medium leading-7 text-[var(--color-primary-dark)] wrap-anywhere"
          >
            {block.text}
          </p>
        );
      case "list":
        return <ListBlock key={i} intro={block.intro} items={block.items} />;
      case "schedule":
        return <ScheduleBlock key={i} intro={block.intro} rows={block.rows} />;
      case "contact":
        return (
          <ContactBlock
            key={i}
            intro={block.intro}
            organization={block.organization}
            email={block.email}
            subject={block.subject}
          />
        );
      case "contactDetails":
        return <ContactDetailsBlock key={i} />;
    }
  });
}
