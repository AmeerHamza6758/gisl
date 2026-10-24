"use client";

import React from "react";

export interface ToggleProps {
  id?: string;
  label?: React.ReactNode;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  containerClassName?: string;
}

export function Toggle({
  id,
  label,
  hint,
  checked,
  onChange,
  disabled = false,
  className = "",
  containerClassName = "",
}: ToggleProps) {
  const toggleId =
    id || (typeof label === "string" ? label.toLowerCase().replace(/[^a-z0-9]+/g, "-") : undefined);

  return (
    <div className={`flex items-start gap-3 select-none ${containerClassName}`}>
      <button
        type="button"
        role="switch"
        id={toggleId}
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#1E4FB8]/20 ${
          checked ? "bg-[#1E4FB8]" : "bg-[#D1D5DB]"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
      {label && (
        <label
          htmlFor={toggleId}
          onClick={() => !disabled && onChange(!checked)}
          className={`flex flex-col cursor-pointer ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
        >
          <span className="font-chivo text-sm font-medium text-[#0B1F44] leading-5">{label}</span>
          {hint && <span className="font-chivo text-xs text-[#94A3B8]">{hint}</span>}
        </label>
      )}
    </div>
  );
}

export default Toggle;
