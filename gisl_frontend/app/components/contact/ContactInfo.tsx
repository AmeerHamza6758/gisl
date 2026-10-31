import {
  SITE_EMAIL,
  SITE_PHONE_TEL,
  SITE_WHATSAPP,
  SITE_WHATSAPP_LINK,
} from "@/lib/site";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "./icons";

const cards = [
  {
    label: "Email",
    value: SITE_EMAIL,
    href: `mailto:${SITE_EMAIL}`,
    note: "General enquiries · Press · Applications, accommodation & travel support",
    Icon: MailIcon,
    isExternal: false,
  },
  {
    label: "Phone",
    value: SITE_PHONE_TEL,
    href: `tel:${(SITE_PHONE_TEL || "").replace(/[^0-9+]/g, "")}`,
    note: "Mon–Fri 09:00–17:00 GMT · reply within 24 hours",
    Icon: PhoneIcon,
    isExternal: false,
  },
  {
    label: "WhatsApp",
    value: SITE_WHATSAPP,
    href: SITE_WHATSAPP_LINK,
    note: "Mon–Fri 09:00–17:00 GMT · reply within 24 hours",
    Icon: WhatsAppIcon,
    isExternal: true,
  },
];

export default function ContactInfo() {
  return (
    <div className="flex w-full flex-col items-start gap-6 lg:w-[440px] lg:shrink-0">
      <div className="flex flex-col items-start gap-4">
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-8 bg-[var(--color-eyebrow-line)]" />
          <p className="text-sm font-medium uppercase leading-5 tracking-[0.08em] text-[var(--color-primary)]">
            Contact us
          </p>
        </div>
        <h2 className="font-montserrat text-[32px] font-bold leading-10 text-[var(--color-primary-dark)] md:text-[36px] md:leading-[44px]">
          Get in Touch
        </h2>
      </div>

      <p className="text-base leading-7 text-[var(--color-text-muted)] md:text-lg">
        Whether you’re a prospective participant, institutional partner, or member of the media,
        we’d be pleased to hear from you.
      </p>

      <div className="flex w-full flex-col gap-3">
        {cards.map(({ label, value, href, note, Icon, isExternal }) => (
          <div
            key={label}
            className="flex w-full items-start gap-4 rounded-[var(--radius-md)] border-2 border-[var(--color-border-subtle)] bg-white p-4"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-blue-100)] text-[var(--color-primary)]">
              <Icon size={22} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="text-sm font-medium leading-5 text-[var(--color-primary-dark)]">{label}</p>
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="break-all text-sm leading-5 text-[var(--color-primary)] hover:underline"
              >
                {value}
              </a>
              <p className="text-xs leading-4 text-[var(--color-text-muted)]">{note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
