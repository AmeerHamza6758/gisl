import Link from "next/link";
import PageHero from "../PageHero";
import { ChevronDownIcon, MailIcon, ShieldCheckIcon } from "../contact/icons";
import LegalBlocks from "./LegalBlocks";
import { ROUTES } from "@/lib/routes";
import { SITE_EMAIL } from "@/lib/site";
import type { LegalDocumentContent, LegalSection } from "@/lib/legal/types";

const sectionNumber = (index: number) => String(index + 1).padStart(2, "0");

function TocLinks({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="flex flex-col gap-1">
      {sections.map((section, i) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="flex items-start gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-sm leading-5 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-primary)]"
          >
            <span className="w-5 shrink-0 font-montserrat font-semibold text-[var(--color-primary)]">
              {sectionNumber(i)}
            </span>
            <span>{section.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-[2px] w-8 bg-[var(--color-eyebrow-line)]" />
      <p className="text-sm font-medium uppercase leading-5 tracking-[0.08em] text-[var(--color-primary)]">
        {children}
      </p>
    </div>
  );
}

// function HelpCard() {
//   return (
//     <div className="flex flex-col gap-3 rounded-[var(--radius-lg)] bg-[var(--color-bg-dark)] p-5 text-white">
//       <p className="font-montserrat text-base font-semibold leading-6">Have a question?</p>
//       <a href={`mailto:${SITE_EMAIL}`} className="flex items-start gap-2 text-sm leading-5 text-white/80 hover:text-white">
//         <MailIcon size={18} className="mt-px shrink-0 text-[var(--color-accent)]" />
//         <span className="break-all">{SITE_EMAIL}</span>
//       </a>
//       <Link
//         href={ROUTES.contact}
//         className="text-sm font-medium leading-5 text-[var(--color-accent)] underline-offset-4 hover:underline"
//       >
//         Contact us
//       </Link>
//     </div>
//   );
// }

function SectionCard({ section, index }: { section: LegalSection; index: number }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="scroll-mt-8 rounded-[var(--radius-lg)] border-2 border-[var(--color-border-subtle)] bg-white p-4 sm:p-6 md:p-8"
    >
      <header className="flex items-start gap-3 sm:gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-yellow-100)] font-montserrat text-sm font-bold text-[var(--color-primary-dark)] sm:h-11 sm:w-11 sm:text-base">
          {sectionNumber(index)}
        </span>
        <h2
          id={`${section.id}-title`}
          className="min-w-0 pt-1.5 font-montserrat text-lg font-bold leading-7 text-[var(--color-primary-dark)] sm:text-xl sm:leading-8 md:text-2xl"
        >
          {section.title}
        </h2>
      </header>
      <div className="mt-5 flex flex-col gap-4 md:pl-15">
        <LegalBlocks blocks={section.blocks} />
      </div>
    </section>
  );
}

export default function LegalDocument({ content }: { content: LegalDocumentContent }) {
  const { title, subtitle, sections, closing, lastUpdated } = content;

  return (
    <main>
      <PageHero
        title={title}
        subtitle={subtitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
        lastUpdated={lastUpdated ?? "1 November 2026"}
      />

      <section className="bg-[var(--color-bg-subtle)] py-10 sm:py-16 lg:py-24">
        <div className="container-page grid items-start gap-6 sm:gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
          <aside className="flex flex-col gap-4 lg:sticky lg:top-8">
            <details className="group rounded-[var(--radius-lg)] border-2 border-[var(--color-border-subtle)] bg-white lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
                <Eyebrow>On this page</Eyebrow>
                <ChevronDownIcon size={20} className="text-[var(--color-primary)] transition-transform group-open:rotate-180" />
              </summary>
              <nav aria-label={`${title} sections`} className="border-t-2 border-[var(--color-border-subtle)] p-2">
                <TocLinks sections={sections} />
              </nav>
            </details>

            <nav
              aria-label={`${title} sections`}
              className="hidden flex-col gap-4 rounded-[var(--radius-lg)] border-2 border-[var(--color-border-subtle)] bg-white p-5 lg:flex"
            >
              <div className="px-3">
                <Eyebrow>On this page</Eyebrow>
              </div>
              <TocLinks sections={sections} />
            </nav>

            {/* <div className="hidden lg:block">
              <HelpCard />
            </div> */}
          </aside>

          <article className="flex min-w-0 flex-col gap-4 sm:gap-6">
            {sections.map((section, i) => (
              <SectionCard key={section.id} section={section} index={i} />
            ))}

            {closing && closing.length > 0 && (
              <div className="flex flex-col gap-4 rounded-[var(--radius-lg)] bg-[var(--color-bg-dark)] p-5 sm:p-6 md:flex-row md:p-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-white/10 text-[var(--color-accent)]">
                  <ShieldCheckIcon size={22} />
                </div>
                <div className="flex flex-col gap-3">
                  {closing.map((text) => (
                    <p key={text} className="text-base leading-7 text-white/85">
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* <div className="lg:hidden">
              <HelpCard />
            </div> */}
          </article>
        </div>
      </section>
    </main>
  );
}
