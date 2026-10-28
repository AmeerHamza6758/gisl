import type { ReactNode } from "react";

interface RowActionsProps {
  applicantName: string;
  onViewCv: () => void;
  onViewDetails: () => void;
}

export default function RowActions({ applicantName, onViewCv, onViewDetails }: RowActionsProps) {
  return (
    <div className="inline-flex items-center justify-end gap-2">
      <ActionButton label={`View CV of ${applicantName}`} tooltip="View CV" onClick={onViewCv}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </ActionButton>
      <ActionButton
        label={`View application details for ${applicantName}`}
        tooltip="Application details"
        onClick={onViewDetails}
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M15 3v18M10 15l-3-3 3-3" />
      </ActionButton>
    </div>
  );
}

function ActionButton({
  label,
  tooltip,
  onClick,
  children,
}: {
  label: string;
  tooltip: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={tooltip}
      className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#E6EEFC] bg-white text-[#1E4FB8] hover:bg-[#F0F5FE] hover:border-[#1E4FB8]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4FB8]/40 transition-colors cursor-pointer"
    >
      <svg
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </button>
  );
}
