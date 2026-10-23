interface FilterSelectProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: { value: string; label: string }[];
}

/** Compact filter dropdown used in the applications toolbar; "" means "all" */
export default function FilterSelect({ value, onChange, placeholder, options }: FilterSelectProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={placeholder}
        className="appearance-none bg-white border-2 border-[#D1D5DB] rounded-lg px-3 pr-8 py-2 font-chivo font-medium text-[14px] leading-5 text-[#0B1F44] cursor-pointer hover:border-gray-400 focus:outline-none focus:border-[#1E4FB8] max-w-[220px]"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
