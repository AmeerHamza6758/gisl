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
      placeholder = "Tell us in a few lines...",
      maxLength = 500,
      showCharCount = true,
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
      <div className={`flex flex-col items-start gap-2 w-full ${containerClassName}`}>
        {/* Label */}
        {label && (
          <label
            htmlFor={textareaId}
            className="w-full font-chivo text-sm font-medium text-[#0B1F44] leading-5 select-none flex items-center gap-1"
          >
            <span>{label}</span>
            {required && <span className="text-[#DC2626] font-bold">*</span>}
          </label>
        )}

        {/* Textarea Field */}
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
              w-full h-[128px] min-h-[128px] rounded-[12px] p-[12px_16px]
              text-base text-[#1A1A1A] leading-6 bg-white
              placeholder:text-[#6B7280] placeholder:font-normal placeholder:text-base
              outline-none transition-all duration-200 resize-none
              ${
                error
                  ? "border-2 border-[#DC3545] focus:shadow-[0px_0px_0px_4px_rgba(220,53,69,0.2)]"
                  : `border border-[#D1D5DB] hover:border-[#9CA3AF]
                     focus:border-2 focus:border-[#1E4FB8] focus:p-[11px_15px]
                     focus:shadow-[0px_0px_0px_4px_rgba(47,107,224,0.45)]`
              }
              ${
                disabled
                  ? "bg-[#F4F6FA] text-[#9CA3AF] cursor-not-allowed border-[#E5E7EB] hover:border-[#E5E7EB]"
                  : ""
              }
              ${className}
            `}
            {...props}
          />
        </div>

        {/* Helper / Character count / Error */}
        <div className="flex items-center justify-between w-full min-h-[16px] text-xs leading-4">
          {error ? (
            <span className="text-[#DC3545]">{error}</span>
          ) : helperText ? (
            <span className="text-[#6B7280]">{helperText}</span>
          ) : (
            <span />
          )}

          {showCharCount && maxLength !== undefined && (
            <span className="text-[#6B7280] ml-auto select-none tabular-nums">
              {currentCount} / {maxLength} characters
            </span>
          )}
        </div>
      </div>
    );
  }
);

export default Textarea;
