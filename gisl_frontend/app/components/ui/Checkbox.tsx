"use client";

import React from "react";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  error?: string;
  containerClassName?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      id,
      label,
      error,
      checked,
      defaultChecked,
      onChange,
      disabled = false,
      required = false,
      className = "",
      containerClassName = "",
      ...props
    },
    ref
  ) {
    const checkboxId =
      id || (typeof label === "string" ? label.toLowerCase().replace(/[^a-z0-9]+/g, "-") : undefined);

    return (
      <div className={`flex flex-col gap-1 ${containerClassName}`}>
        <label
          htmlFor={checkboxId}
          className={`flex items-start gap-3 cursor-pointer select-none ${
            disabled ? "cursor-not-allowed opacity-60" : ""
          }`}
        >
          <div className="relative flex items-center justify-center mt-0.5 shrink-0">
            <input
              ref={ref}
              type="checkbox"
              id={checkboxId}
              checked={checked}
              defaultChecked={defaultChecked}
              onChange={onChange}
              disabled={disabled}
              required={required}
              className={`
                peer appearance-none w-5 h-5 rounded-[4px] bg-white
                border-2 transition-all duration-200 cursor-pointer
                ${
                  error
                    ? "border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20"
                    : "border-[#D1D5DB] checked:bg-[#1E4FB8] checked:border-[#1E4FB8] hover:border-[#6B7280] focus:ring-2 focus:ring-[#1E4FB8]/20"
                }
                ${className}
              `}
              {...props}
            />

            {/* Checkmark Icon */}
            <svg
              className="absolute w-3.5 h-3.5 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-150"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
            </svg>
          </div>

          {label && (
            <div className="font-chivo text-sm text-[#1A1A1A] leading-5">
              {label}
              {required && (
                <span className="text-[#DC2626] font-bold ml-1">*</span>
              )}
            </div>
          )}
        </label>

        {error && (
          <p className="font-chivo text-xs text-[#DC2626] leading-4 pl-8" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

export default Checkbox;
