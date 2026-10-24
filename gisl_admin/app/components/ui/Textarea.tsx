"use client";

import React, { useState } from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
  containerClassName?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      id,
      label,
      helperText,
      error,
      required = false,
      placeholder,
      maxLength,
      showCharCount = false,
      disabled = false,
      value,
      defaultValue,
      onChange,
      rows = 4,
      className = "",
      containerClassName = "",
      ...props
    },
    ref
  ) {
    const [charLength, setCharLength] = useState<number>(() => {
      if (typeof value === "string") return value.length;
      if (typeof defaultValue === "string") return defaultValue.length;
      return 0;
    });

    const textareaId =
      id || (label ? label.toLowerCase().replace(/[^a-z0-9]+/g, "-") : undefined);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCharLength(e.target.value.length);
      if (onChange) {
        onChange(e);
      }
    };

    const currentCount = typeof value === "string" ? value.length : charLength;

    return (
      <div className={`flex flex-col items-start gap-1.5 w-full ${containerClassName}`}>
        {label && (
          <label
            htmlFor={textareaId}
            className="w-full font-chivo text-sm font-semibold text-[#0B1F44] select-none flex items-center justify-between gap-1"
          >
            <span>
              {label}
              {required && <span className="text-[#DC2626] font-bold ml-1">*</span>}
            </span>
          </label>
        )}

        <div className="relative w-full">
          <textarea
            ref={ref}
            id={textareaId}
            rows={rows}
            disabled={disabled}
            required={required}
            maxLength={maxLength}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            placeholder={placeholder}
            className={`
              w-full rounded-xl px-4 py-2.5
              font-chivo text-sm text-[#1A1A1A] bg-white
              placeholder:text-[#94A3B8] placeholder:font-normal placeholder:text-sm
              outline-none transition-all duration-150 resize-y
              ${
                error
                  ? "border-2 border-[#DC2626] p-[9px_15px]"
                  : `border border-[#D1D5DB] hover:border-[#94A3B8]
                     focus:border-2 focus:border-[#1E4FB8] focus:p-[9px_15px]`
              }
              ${
                disabled
                  ? "bg-[#F4F6FA] text-[#6B7280] cursor-not-allowed border-[#E5E7EB]"
                  : ""
              }
              ${className}
            `}
            {...props}
          />
        </div>

        {(error || helperText || (showCharCount && maxLength !== undefined)) && (
          <div className="flex items-center justify-between w-full min-h-[16px] font-chivo text-xs leading-4">
            {error ? (
              <span className="text-[#DC2626] font-medium" role="alert">
                {error}
              </span>
            ) : helperText ? (
              <span className="text-[#94A3B8]">{helperText}</span>
            ) : (
              <span />
            )}

            {showCharCount && maxLength !== undefined && (
              <span className="text-[#94A3B8] ml-auto select-none tabular-nums">
                {currentCount} / {maxLength}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

export default Textarea;
