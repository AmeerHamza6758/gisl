"use client";

import React from "react";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  prefix?: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      id,
      label,
      helperText,
      error,
      required = false,
      placeholder,
      disabled = false,
      prefix,
      leftIcon,
      rightIcon,
      type = "text",
      className = "",
      containerClassName = "",
      ...props
    },
    ref
  ) {
    const inputId =
      id || (label ? label.toLowerCase().replace(/[^a-z0-9]+/g, "-") : undefined);

    return (
      <div className={`flex flex-col items-start gap-1.5 w-full ${containerClassName}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="w-full font-chivo text-sm font-semibold text-[#0B1F44] select-none flex items-center justify-between gap-1"
          >
            <span>
              {label}
              {required && <span className="text-[#DC2626] font-bold ml-1">*</span>}
            </span>
          </label>
        )}

        <div className="relative w-full flex items-center">
          {prefix && (
            <div className="absolute left-3 z-10 flex items-center shrink-0">
              {prefix}
            </div>
          )}

          {leftIcon && !prefix && (
            <div className="absolute left-4 text-[#6B7280] pointer-events-none flex items-center justify-center shrink-0 z-10">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            required={required}
            placeholder={placeholder}
            className={`
              w-full h-[46px] rounded-xl py-2.5
              font-chivo text-sm text-[#1A1A1A] bg-white
              placeholder:text-[#94A3B8] placeholder:font-normal placeholder:text-sm
              outline-none transition-all duration-150
              ${prefix ? "pl-[92px]" : leftIcon ? "pl-11" : "pl-4"}
              ${error || rightIcon ? "pr-11" : "pr-4"}
              ${disabled
                ? "bg-[#F4F6FA] text-[#6B7280] cursor-not-allowed border border-[#D1D5DB]"
                : error
                  ? "border-2 border-[#DC2626] py-[9px]"
                  : `border border-[#D1D5DB] hover:border-[#94A3B8]
                     focus:border-2 focus:border-[#1E4FB8] focus:py-[9px]`
              }
              ${className}
            `}
            {...props}
          />

          {error ? (
            <div
              className="absolute right-4 text-[#DC2626] pointer-events-none flex items-center justify-center shrink-0 z-10"
              aria-hidden="true"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#DC2626"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
          ) : rightIcon ? (
            <div className="absolute right-4 text-[#6B7280] flex items-center justify-center shrink-0 z-10">
              {rightIcon}
            </div>
          ) : null}
        </div>

        {(error || helperText) && (
          <div className="font-chivo text-xs leading-4">
            {error ? (
              <p className="text-[#DC2626] font-medium" role="alert">
                {error}
              </p>
            ) : (
              <p className="text-[#94A3B8]">{helperText}</p>
            )}
          </div>
        )}
      </div>
    );
  }
);

export default Input;
