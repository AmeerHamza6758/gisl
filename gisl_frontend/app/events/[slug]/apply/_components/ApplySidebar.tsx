"use client";

import { useState } from "react";
import { VISIBLE_BENEFITS, type HelpContact, type KeyDateItem } from "./apply-form.config";
import { CalendarIcon, CheckIcon, ChevronDownIcon, ClockIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./icons";

interface ApplySidebarProps {
  benefits: string[];
  keyDates: KeyDateItem[];
  helpContact: HelpContact;
}

const KEY_DATE_ICONS = { clock: ClockIcon, check: CheckIcon, calendar: CalendarIcon } as const;

/** Right column: what the chosen package includes, key dates and help contact */
export default function ApplySidebar({ benefits, keyDates, helpContact }: ApplySidebarProps) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? benefits : benefits.slice(0, VISIBLE_BENEFITS);
  const hiddenCount = Math.max(0, benefits.length - VISIBLE_BENEFITS);

  return (
    <aside className="w-full lg:w-[320px] xl:w-[384px] lg:shrink-0 flex flex-col items-start gap-6">
      {/* What's included */}
      <div className="w-full bg-white border-2 border-[#E6EEFC] rounded-[20px] p-6 shadow-[0px_12px_32px_rgba(11,31,68,0.08)] flex flex-col items-start gap-4">
        <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">
          What’s included
        </h3>
        <div className="w-full flex flex-col gap-3">
          {visible.map((benefit) => (
            <div key={benefit} className="w-full flex items-start gap-3">
              <div className="w-8 h-8 rounded-[12px] bg-[#E6EEFC] flex items-center justify-center shrink-0 mt-0.5 text-[#1E4FB8]">
                <CheckIcon size={16} strokeWidth={2.5} />
              </div>
              <p className="font-chivo font-normal text-sm leading-5 text-[#1A1A1A] flex-1">
                {benefit}
              </p>
            </div>
          ))}
        </div>
        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="font-chivo font-medium text-sm text-[#1E4FB8] hover:text-[#163c8c] hover:underline transition-colors mt-1 select-none flex items-center gap-1 cursor-pointer"
          >
            <span>{showAll ? "Show fewer benefits" : `+ ${hiddenCount} more benefits`}</span>
            <ChevronDownIcon
              size={16}
              className={`transition-transform duration-200 ${showAll ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>

      {/* Key dates */}
      {keyDates.length > 0 && (
        <div className="w-full bg-[#FFFBEB] border-2 border-[#FFEBA3] rounded-[20px] p-6 flex flex-col items-start gap-4">
          <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">Key dates</h3>
          <div className="w-full flex flex-col gap-3">
            {keyDates.map((item) => {
              const Icon = KEY_DATE_ICONS[item.icon];
              return (
                <div key={item.id} className="w-full flex items-center gap-3">
                  <div className="w-9 h-9 rounded-[12px] bg-white flex items-center justify-center shrink-0 shadow-sm text-[#0B1F44]">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="font-chivo font-medium text-sm leading-5 text-[#0B1F44]">
                      {item.date}
                    </span>
                    <span className="font-chivo font-normal text-xs leading-4 text-[#6B7280]">
                      {item.title}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Need help? */}
      <div className="w-full bg-[#0B1F44] rounded-[20px] p-6 flex flex-col items-start gap-3 text-white">
        <h3 className="font-montserrat font-semibold text-lg leading-6 text-white">Need help?</h3>
        <div className="w-full flex items-center gap-3">
          <div className="w-8 h-8 rounded-[12px] bg-white/10 flex items-center justify-center shrink-0 text-[#FFC107]">
            <MailIcon size={18} strokeWidth={2} />
          </div>
          <a
            href={`mailto:${helpContact.email}`}
            className="font-chivo text-xs text-white hover:underline truncate flex-1"
            title={helpContact.email}
          >
            {helpContact.email}
          </a>
        </div>
        <div className="w-full flex items-center gap-3">
          <div className="w-8 h-8 rounded-[12px] bg-white/10 flex items-center justify-center shrink-0 text-[#FFC107]">
            <PhoneIcon size={18} strokeWidth={2} />
          </div>
          <a
            href={`tel:${helpContact.phone.replace(/[^0-9+]/g, "")}`}
            className="font-chivo text-xs text-white hover:underline flex-1"
          >
            {helpContact.phone}
          </a>
        </div>
        <div className="w-full flex items-center gap-3">
          <div className="w-8 h-8 rounded-[12px] bg-white/10 flex items-center justify-center shrink-0 text-[#FFC107]">
            <WhatsAppIcon size={18} strokeWidth={2} />
          </div>
          <a
            href={helpContact.whatsappLink || `https://wa.me/${helpContact.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-chivo text-xs text-white hover:underline flex-1"
          >
            {helpContact.whatsapp}
          </a>
        </div>
        <p className="font-chivo font-normal text-xs leading-4 text-white/70 pt-1">
          {helpContact.hours}
        </p>
      </div>
    </aside>
  );
}
