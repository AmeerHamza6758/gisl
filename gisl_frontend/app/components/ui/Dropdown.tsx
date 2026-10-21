"use client";

import React, { useState, useRef, useEffect } from "react";

export interface DropdownOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export type DropdownItem = string | DropdownOption;

export interface DropdownProps {
  id?: string;
  name?: string;
  label?: string;
  placeholder?: string;
  options: DropdownItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  id,
  name,
  label,
  placeholder = "Select an option",
  options = [],
  value,
  defaultValue,
  onChange,
  required = false,
  disabled = false,
  leftIcon,
  error,
  helperText,
  className = "",
  containerClassName = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<string>(
    defaultValue || ""
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownId =
    id || (label ? label.toLowerCase().replace(/[^a-z0-9]+/g, "-") : undefined);

  // Normalize options into { label, value, disabled } objects
  const normalizedOptions: DropdownOption[] = options.map((opt) =>
    typeof opt === "string" ? { label: opt, value: opt } : opt
  );

  // Active value: controlled value takes precedence
  const activeValue = value !== undefined ? value : internalValue;

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Handle option selection
  const handleSelect = (option: DropdownOption) => {
    if (option.disabled || disabled) return;
    if (value === undefined) {
      setInternalValue(option.value);
    }
    setIsOpen(false);
    if (onChange) {
      onChange(option.value);
    }
  };

  // Find currently selected option
  const selectedOption = normalizedOptions.find(
    (opt) => opt.value === activeValue
  );

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    } else if (e.key === "ArrowDown" && !isOpen) {
      e.preventDefault();
      setIsOpen(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col items-start gap-2 w-full ${containerClassName}`}
    >
      {/* Label */}
      {label && (
        <label
          htmlFor={dropdownId}
          className="w-full font-chivo text-sm font-medium text-[#0B1F44] leading-5 select-none flex items-center gap-1"
        >
          <span>{label}</span>
          {required && <span className="text-[#DC2626] font-bold">*</span>}
        </label>
      )}

      {/* Hidden input for standard form submission */}
      {name && (
        <input
          type="hidden"
          name={name}
          value={activeValue}
          disabled={disabled}
        />
      )}

      {/* Field Trigger Button */}
      <button
        type="button"
        id={dropdownId}
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`
          w-full h-[50px] rounded-[12px] px-4 py-3 flex items-center justify-between gap-2
          bg-white outline-none transition-all duration-200 cursor-pointer select-none text-left
          ${
            disabled
              ? "bg-[#F4F6FA] text-[#9CA3AF] cursor-not-allowed border border-[#E5E7EB]"
              : isOpen
              ? "border-2 border-[#1E4FB8] p-[11px_15px]"
              : error
              ? "border-2 border-[#DC3545]"
              : "border border-[#D1D5DB] hover:border-[#9CA3AF]"
          }
          ${className}
        `}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {leftIcon && (
            <span className="text-[#6B7280] shrink-0 flex items-center justify-center">
              {leftIcon}
            </span>
          )}
          {/* Selected Value / Placeholder */}
          <span
            className={`truncate text-base leading-6 ${
              selectedOption ? "text-[#1A1A1A]" : "text-[#868D99]"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>

        {/* Chevron Icon */}
        <div
          className={`w-5 h-5 flex items-center justify-center shrink-0 transition-transform duration-200 text-[#6B7280] ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.67"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 7.5L10 12.5L15 7.5" />
          </svg>
        </div>
      </button>

      {/* Menu Dropdown Popup */}
      {isOpen && !disabled && (
        <ul
          role="listbox"
          tabIndex={-1}
          className="
            absolute top-full mt-2 left-0 right-0 z-50
            w-full py-2 bg-white rounded-[12px]
            border border-[#D1D5DB] shadow-[0px_8px_24px_rgba(11,31,68,0.12)]
            max-h-[260px] overflow-y-auto outline-none
          "
        >
          {normalizedOptions.length === 0 ? (
            <li className="px-4 py-3 text-sm text-[#6B7280]">
              No options available
            </li>
          ) : (
            normalizedOptions.map((option) => {
              const isSelected = option.value === internalValue;

              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(option)}
                  className={`
                    w-full h-[48px] px-4 py-3 flex items-center justify-between gap-2
                    text-base leading-6 cursor-pointer select-none transition-colors duration-150
                    ${
                      option.disabled
                        ? "text-[#9CA3AF] cursor-not-allowed bg-transparent"
                        : isSelected
                        ? "bg-[#E6EEFC] text-[#1E4FB8] font-medium"
                        : "text-[#1A1A1A] hover:bg-[#F4F6FA]"
                    }
                  `}
                >
                  <span className="truncate">{option.label}</span>

                  {/* Active selection checkmark */}
                  {isSelected && (
                    <div className="w-5 h-5 shrink-0 flex items-center justify-center text-[#1E4FB8]">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.67"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M16.67 5L7.5 14.17L3.33 10" />
                      </svg>
                    </div>
                  )}
                </li>
              );
            })
          )}
        </ul>
      )}

      {/* Error or Helper text */}
      {(error || helperText) && (
        <div className="min-h-[16px] text-xs leading-4">
          {error ? (
            <span className="text-[#DC3545]">{error}</span>
          ) : (
            <span className="text-[#6B7280]">{helperText}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
