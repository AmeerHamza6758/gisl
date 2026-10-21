"use client";

import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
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
      placeholder = "Enter your full name",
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
      <div className={`flex flex-col items-start gap-2 w-full ${containerClassName}`}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="w-full font-chivo text-sm font-medium text-[#0B1F44] leading-5 select-none flex items-center gap-1"
          >
            <span>{label}</span>
            {required && <span className="text-[#DC2626] font-bold">*</span>}
          </label>
        )}

        {/* Field Container */}
        <div className="relative w-full flex items-center">
          {/* Prefix (e.g. Phone Code + Divider) */}
          {prefix && (
            <div className="absolute left-3 z-10 flex items-center shrink-0">
              {prefix}
            </div>
          )}

          {/* Optional Left Icon */}
          {leftIcon && !prefix && (
            <div className="absolute left-4 text-[#6B7280] pointer-events-none flex items-center justify-center shrink-0">
              {leftIcon}
            </div>
          )}

          {/* Input Element */}
          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            required={required}
            placeholder={placeholder}
            className={`
              w-full h-[50px] rounded-[12px] px-4 py-3
              font-chivo text-base text-[#1A1A1A] leading-6 bg-white
              placeholder:text-[#868D99] placeholder:font-normal placeholder:text-base
              outline-none transition-all duration-200
              ${prefix ? "pl-[92px]" : leftIcon ? "pl-11" : ""}
              ${error || rightIcon ? "pr-11" : ""}
              ${
                disabled
                  ? "bg-[#F4F6FA] text-[#6B7280] cursor-not-allowed border border-[#D1D5DB]"
                  : error
                  ? "border-2 border-[#DC2626] p-[11px_15px]"
                  : `border border-[#D1D5DB] hover:border-[#6B7280]
                     focus:border-2 focus:border-[#1E4FB8] focus:p-[11px_15px]
                     focus:shadow-[0px_0px_0px_4px_rgba(47,107,224,0.45)]`
              }
              ${className}
            `}
            {...props}
          />

          {/* Right Icon / Error Alert Triangle Icon */}
          {error ? (
            <div
              className="absolute right-4 text-[#DC2626] pointer-events-none flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#DC2626"
                strokeWidth="1.67"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
          ) : rightIcon ? (
            <div className="absolute right-4 text-[#6B7280] pointer-events-none flex items-center justify-center shrink-0">
              {rightIcon}
            </div>
          ) : null}
        </div>

        {/* Helper / Error Text */}
        {(error || helperText) && (
          <div className="min-h-[20px] font-chivo text-sm leading-5">
            {error ? (
              <p className="text-[#DC2626]" role="alert">
                {error}
              </p>
            ) : (
              <p className="text-[#6B7280]">{helperText}</p>
            )}
          </div>
        )}
      </div>
    );
  }
);

export default Input;
