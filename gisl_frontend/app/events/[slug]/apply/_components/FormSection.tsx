import type { ReactNode } from "react";

interface FormSectionProps {
  number: number;
  title: string;
  description?: string;
  children: ReactNode;
}

/** Numbered section of the apply form ("1 · Personal details", …) */
export default function FormSection({ number, title, description, children }: FormSectionProps) {
  return (
    <div className="w-full flex flex-col items-start gap-6">
      <div className="w-full flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#0B1F44] flex items-center justify-center shrink-0">
          <span className="font-chivo font-medium text-sm leading-5 text-[#FFC107]">{number}</span>
        </div>
        <div className="flex flex-col items-start gap-1">
          <h3 className="font-montserrat font-semibold text-lg leading-6 text-[#0B1F44]">{title}</h3>
          {description && (
            <p className="font-chivo text-xs leading-4 text-[#6B7280]">{description}</p>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}

export function SectionDivider() {
  return <div className="w-full h-[2px] bg-[#E6EEFC]" />;
}
