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
        {label && (
          <label
            htmlFor={inputId}
            className="w-full font-chivo text-sm font-medium text-[#0B1F44] leading-5 select-none flex items-center gap-1"
          >
            <span>{label}</span>
            {required && <span className="text-[#DC2626] font-bold">*</span>}
          </label>
        )}

        <div
          className={`
            relative w-full h-[50px] rounded-[12px] bg-white transition-all duration-200
            flex items-center gap-2.5 px-3.5
            ${
              disabled
                ? "bg-[#F4F6FA] text-[#6B7280] cursor-not-allowed border border-[#D1D5DB]"
                : error
                  ? "border-2 border-[#DC2626] focus-within:ring-2 focus-within:ring-[#DC2626]/20"
                  : "border border-[#D1D5DB] hover:border-[#6B7280] focus-within:border-2 focus-within:border-[#1E4FB8] focus-within:ring-2 focus-within:ring-[#1E4FB8]/15"
            }
          `}
        >
          {prefix && (
            <div className="flex items-center shrink-0">
              {prefix}
            </div>
          )}

          {leftIcon && !prefix && (
            <div className="text-[#6B7280] flex items-center justify-center shrink-0 pointer-events-none">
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
              w-full min-w-0 flex-1 h-full bg-transparent
              font-chivo text-base text-[#1A1A1A] leading-6
              placeholder:text-[#868D99] placeholder:font-normal placeholder:text-base
              outline-none border-none p-0
              ${disabled ? "cursor-not-allowed text-[#6B7280]" : ""}
              ${className}
            `}
            {...props}
          />

          {error ? (
            <div
              className="text-[#DC2626] flex items-center justify-center shrink-0 pl-1 pointer-events-none"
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
            <div className="text-[#6B7280] flex items-center justify-center shrink-0 pl-1 pointer-events-none">
              {rightIcon}
            </div>
          ) : null}
        </div>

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
