"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { COUNTRIES, type Country } from "@/lib/countries";

export interface CountryDropdownProps {
  id?: string;
  name?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  className?: string;
  containerClassName?: string;
}

export const CountryDropdown: React.FC<CountryDropdownProps> = ({
  id,
  name,
  label = "Host Country",
  placeholder = "Select host country",
  value,
  defaultValue = "",
  onChange,
  required = false,
  disabled = false,
  error,
  helperText,
  className = "",
  containerClassName = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<string>(defaultValue);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const keyBufferRef = useRef<string>("");
  const keyBufferTimerRef = useRef<NodeJS.Timeout | null>(null);

  const activeValue = value !== undefined ? value : internalValue;
  const dropdownId =
    id || (label ? label.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "country-dropdown");

  // Selected country object
  const selectedCountry = COUNTRIES.find(
    (c) =>
      c.name.toLowerCase() === (activeValue || "").toLowerCase() ||
      c.code.toLowerCase() === (activeValue || "").toLowerCase()
  );

  // Filtered countries based on search query
  const filteredCountries = React.useMemo(() => {
    if (!searchQuery.trim()) return COUNTRIES;
    const q = searchQuery.toLowerCase().trim();
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Handle select country
  const handleSelect = useCallback(
    (country: Country) => {
      if (disabled) return;
      if (value === undefined) {
        setInternalValue(country.name);
      }
      setIsOpen(false);
      setSearchQuery("");
      setHighlightedIndex(-1);
      onChange?.(country.name);
    },
    [disabled, value, onChange]
  );

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchQuery("");
        setHighlightedIndex(-1);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Focus search input on open and scroll selected country into view
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);

      // Highlight currently selected item if in the list
      if (selectedCountry) {
        const idx = filteredCountries.findIndex(
          (c) => c.code === selectedCountry.code
        );
        if (idx !== -1) {
          setHighlightedIndex(idx);
          setTimeout(() => {
            itemRefs.current[idx]?.scrollIntoView({
              block: "nearest",
              behavior: "smooth",
            });
          }, 60);
        }
      }
    } else {
      setSearchQuery("");
      setHighlightedIndex(-1);
    }
  }, [isOpen, selectedCountry, filteredCountries]);

  // Scroll highlighted item into view
  const scrollItemIntoView = useCallback((index: number) => {
    if (index >= 0 && itemRefs.current[index]) {
      itemRefs.current[index]?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    }
  }, []);

  // Jump/Drop to country starting with keyword / letters
  const jumpToCountryByPrefix = useCallback(
    (prefix: string) => {
      const cleanPrefix = prefix.toLowerCase().trim();
      if (!cleanPrefix) return;

      const matchIndex = filteredCountries.findIndex((c) =>
        c.name.toLowerCase().startsWith(cleanPrefix)
      );

      if (matchIndex !== -1) {
        setHighlightedIndex(matchIndex);
        scrollItemIntoView(matchIndex);
      }
    },
    [filteredCountries, scrollItemIntoView]
  );

  // Key navigation for search input / dropdown
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => {
        const next = prev < filteredCountries.length - 1 ? prev + 1 : 0;
        scrollItemIntoView(next);
        return next;
      });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => {
        const next = prev > 0 ? prev - 1 : filteredCountries.length - 1;
        scrollItemIntoView(next);
        return next;
      });
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightedIndex >= 0 && highlightedIndex < filteredCountries.length) {
        handleSelect(filteredCountries[highlightedIndex]);
      } else if (filteredCountries.length > 0) {
        handleSelect(filteredCountries[0]);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
    }
  };

  // Keyboard navigation on the main trigger button
  const handleButtonKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsOpen(true);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // Type-to-jump on trigger button
      if (!isOpen) {
        setIsOpen(true);
      }
      if (keyBufferTimerRef.current) clearTimeout(keyBufferTimerRef.current);
      keyBufferRef.current += e.key;
      keyBufferTimerRef.current = setTimeout(() => {
        keyBufferRef.current = "";
      }, 700);
      jumpToCountryByPrefix(keyBufferRef.current);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col items-start gap-2 w-full ${containerClassName}`}
    >
      {label && (
        <label
          htmlFor={dropdownId}
          className="w-full font-chivo text-sm font-medium text-[#0B1F44] leading-5 select-none flex items-center justify-between"
        >
          <div className="flex items-center gap-1">
            <span>{label}</span>
            {required && <span className="text-[#DC2626] font-bold">*</span>}
          </div>
          {selectedCountry && (
            <span className="text-xs text-[#6B7280] font-normal">
              Code: <strong className="font-mono text-[#1E4FB8]">{selectedCountry.code}</strong>
            </span>
          )}
        </label>
      )}

      {name && (
        <input
          type="hidden"
          name={name}
          value={activeValue}
          disabled={disabled}
        />
      )}

      {/* Trigger Button */}
      <button
        type="button"
        id={dropdownId}
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        onKeyDown={handleButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`
          w-full h-[50px] rounded-[12px] px-4 py-3 flex items-center justify-between gap-2
          bg-white outline-none transition-all duration-200 cursor-pointer select-none text-left
          ${
            disabled
              ? "bg-[#F4F6FA] text-[#9CA3AF] cursor-not-allowed border border-[#E5E7EB]"
              : isOpen
              ? "border-2 border-[#1E4FB8] p-[11px_15px] shadow-sm"
              : error
              ? "border-2 border-[#DC3545]"
              : "border border-[#D1D5DB] hover:border-[#9CA3AF]"
          }
          ${className}
        `}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span className="text-[#6B7280] shrink-0 flex items-center justify-center">
            {/* Globe / Map pin icon */}
            <svg
              className="w-5 h-5 text-[#6B7280]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </span>

          <span
            className={`truncate text-base leading-6 ${
              activeValue ? "text-[#0B1F44] font-medium" : "text-[#868D99]"
            }`}
          >
            {activeValue || placeholder}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {selectedCountry && (
            <span className="hidden sm:inline-flex items-center font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#F1F5F9] text-[#475569]">
              {selectedCountry.code}
            </span>
          )}
          <div
            className={`w-5 h-5 flex items-center justify-center transition-transform duration-200 text-[#6B7280] ${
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
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && !disabled && (
        <div
          className="
            absolute top-full mt-2 left-0 right-0 z-50
            w-full bg-white rounded-[16px]
            border border-[#D1D5DB] shadow-[0px_12px_32px_rgba(11,31,68,0.14)]
            overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150
          "
        >
          {/* Search / Keyword Input */}
          <div className="p-3 border-b border-[#E2E8F0] bg-[#F8FAFC] sticky top-0 z-10 flex items-center gap-2.5">
            <svg
              className="w-4 h-4 text-[#94A3B8] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                const val = e.target.value;
                setSearchQuery(val);
                setHighlightedIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Type keyword or country name..."
              className="w-full bg-transparent font-chivo text-sm text-[#0B1F44] placeholder-[#94A3B8] outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-xs text-[#94A3B8] hover:text-[#0B1F44] px-1.5 py-0.5 rounded cursor-pointer"
                title="Clear filter"
              >
                ✕
              </button>
            )}
          </div>

          {/* Options List */}
          <ul
            ref={listRef}
            role="listbox"
            tabIndex={-1}
            className="max-h-[280px] overflow-y-auto divide-y divide-[#F1F5F9] outline-none scroll-smooth"
          >
            {filteredCountries.length === 0 ? (
              <li className="px-5 py-6 text-center font-chivo text-sm text-[#6B7280]">
                No country found matching &ldquo;{searchQuery}&rdquo;
              </li>
            ) : (
              filteredCountries.map((country, index) => {
                const isSelected =
                  country.name.toLowerCase() === (activeValue || "").toLowerCase() ||
                  country.code.toLowerCase() === (activeValue || "").toLowerCase();
                const isHighlighted = highlightedIndex === index;

                return (
                  <li
                    key={country.code}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(country)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    className={`
                      w-full px-5 py-3.5 flex items-center justify-between gap-3
                      cursor-pointer select-none transition-colors duration-150 border-b border-[#F1F5F9] last:border-b-0
                      ${
                        isSelected
                          ? "bg-[#E6EEFC] text-[#1E4FB8] font-semibold"
                          : isHighlighted
                          ? "bg-[#F0F5FE] text-[#0B1F44]"
                          : "text-[#1E293B] hover:bg-[#F8FAFC]"
                      }
                    `}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span className="font-chivo text-sm truncate">
                        {country.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span
                        className={`font-mono text-xs font-semibold px-2 py-0.5 rounded transition-colors ${
                          isSelected
                            ? "bg-[#1E4FB8] text-white"
                            : "bg-[#F1F5F9] text-[#64748B]"
                        }`}
                      >
                        {country.code}
                      </span>

                      {isSelected && (
                        <div className="w-4 h-4 shrink-0 flex items-center justify-center text-[#1E4FB8]">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M16.67 5L7.5 14.17L3.33 10" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })
            )}
          </ul>

          {/* Footer note showing count */}
          <div className="px-4 py-2 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between text-[11px] font-chivo text-[#64748B]">
            <span>
              Showing {filteredCountries.length} of {COUNTRIES.length} countries
            </span>
            <span className="hidden sm:inline">Press keyword to jump</span>
          </div>
        </div>
      )}

      {(error || helperText) && (
        <div className="min-h-[16px] text-xs leading-4">
          {error ? (
            <span className="text-[#DC3545] font-medium">{error}</span>
          ) : (
            <span className="text-[#6B7280]">{helperText}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default CountryDropdown;
