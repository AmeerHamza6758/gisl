"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ROUTES } from "@/lib/routes";
import {
  SITE_EMAIL,
  SITE_PHONE_TEL,
  SITE_WHATSAPP,
  SITE_WHATSAPP_LINK,
} from "@/lib/site";

const QUICK_LINKS = [
  { label: "Home", href: ROUTES.home },
  { label: "About Us", href: ROUTES.about },
  { label: "Contact Us", href: ROUTES.contact },
  { label: "FAQ", href: ROUTES.faq },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: ROUTES.privacyPolicy },
  { label: "Terms & Conditions", href: ROUTES.termsAndConditions },
  { label: "Refund & Cancellation Policy", href: ROUTES.refundPolicy },
];

export default function Footer() {
  const [year, setYear] = useState<number | string>("2027");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full p-4">
      <div className="mx-auto max-w-[1248px] rounded-[var(--radius-md)] bg-[var(--navy-900)] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[320px_200px_392px_240px] justify-between items-start gap-8 lg:gap-0 p-6 sm:p-8 lg:p-12">

          <div className="w-full lg:w-[320px] flex flex-col items-start gap-4">
            <img src="/icons/Logo-footer.svg" alt="GISL" className="w-16 h-16" />
            <p className="text-sm leading-5 font-normal text-white/80">The Global Institute for Sustainable Leadership (GISL) empowers emerging leaders to turn ambition into meaningful,
              lasting impact through leadership development, global collaboration and practical sustainability initiatives.</p>
          </div>

          <div className="w-full lg:w-[200px] flex flex-col items-start gap-4 md:border-l md:border-white/12 md:pl-8">
            <strong className="text-sm font-medium text-white">Quick Links</strong>
            <ul className="list-none text-sm text-white/75 leading-5 flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full lg:w-[392px] flex flex-col gap-4 lg:border-l lg:border-white/12 lg:pl-8">
            <strong className="text-sm font-medium text-white">Get in touch</strong>
            <div className="flex flex-col gap-3">
              <a href={`mailto:${SITE_EMAIL}`} className="flex items-center gap-2">
                <img src="/icons/mail.svg" alt="" height={16} width={16} />
                <p className="text-sm text-white font-normal leading-5 break-all">{SITE_EMAIL}</p>
              </a>
              <a href={`tel:${(SITE_PHONE_TEL || "").replace(/[^0-9+]/g, "")}`} className="flex items-center gap-2">
                <img src="/icons/phone.svg" alt="" height={16} width={16} />
                <p className="text-sm text-white font-normal leading-5">{SITE_PHONE_TEL}</p>
              </a>
              <a
                href={SITE_WHATSAPP_LINK || `https://wa.me/${(SITE_WHATSAPP || "").replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <img src="/icons/whatsapp.svg" alt="" height={16} width={16} />
                <p className="text-sm text-white font-normal leading-5">{SITE_WHATSAPP}</p>
              </a>
              <div className="flex items-center gap-2">
                <img src="/icons/clock.svg" alt="" height={16} width={16} />
                <p className="text-sm text-white font-normal leading-5">Mon–Fri, 09:00–17:00 GMT</p>
              </div>
              <div className="flex items-center gap-2">
                <img src="/icons/location.svg" alt="" height={16} width={16} className="shrink-0" />
                <p className="text-sm text-white font-normal leading-5">12941 NORTH FWY HOUSTON TX 77060-1240</p>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-[240px] flex flex-col gap-4 md:border-l md:border-white/12 md:pl-8">
            <strong className="text-sm font-medium text-white">Follow us</strong>
            <div className="flex items-center gap-3">
              <a href="https://www.linkedin.com/company/global-institute-for-sustainable-leadership/" target="_blank" className="rounded-full bg-white/10 w-10 h-10 flex items-center justify-center">
                <img src="/icons/linkedin.svg" alt="" className=" w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/gisl.official?mdxt=MWdscW1zeXB3bHZxdQ%3D%3D&utm_source=qr" target="_blank" className="rounded-full bg-white/10 w-10 h-10 flex items-center justify-center">
                <img src="/icons/instagram.svg" alt="" className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/share/14v3ShryXCk/?mibextid=wwXIfr" target="_blank" className="rounded-full bg-white/10 w-10 h-10 flex items-center justify-center">
                <img src="/icons/facebook.svg" alt="" className=" w-5 h-5" />
              </a>
              <a href="#!" target="_blank" className="rounded-full bg-white/10 w-10 h-10 flex items-center justify-center">
                <img src="/icons/youtube.svg" alt="" className=" w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:items-center sm:justify-between px-6 sm:px-8 lg:px-12 py-5 bg-black/25">
          <strong className="text-[10px] sm:text-[12px] leading-4 text-white/70 font-normal">&copy; {year} Global Institute for Sustainable Leadership. All rights reserved.</strong>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-white/85 text-[10px] sm:text-[12px] leading-4 transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
