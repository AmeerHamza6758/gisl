"use client";

import React from "react";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems?: number;
  itemsPerPage?: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
  className?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage = 10,
  onPageChange,
  itemLabel = "items",
  className = "",
}: PaginationProps) {
  if (totalPages <= 0 && (!totalItems || totalItems === 0)) {
    return null;
  }

  const effectiveTotalPages = Math.max(1, totalPages);
  const startItem = totalItems !== undefined ? Math.min((currentPage - 1) * itemsPerPage + 1, totalItems) : 1;
  const endItem = totalItems !== undefined ? Math.min(currentPage * itemsPerPage, totalItems) : itemsPerPage;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (effectiveTotalPages <= 5) {
      for (let i = 1; i <= effectiveTotalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push("ellipsis-1");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(effectiveTotalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }

    if (currentPage < effectiveTotalPages - 2) {
      pages.push("ellipsis-2");
    }

    if (!pages.includes(effectiveTotalPages)) {
      pages.push(effectiveTotalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div
      className={`h-14 px-4 py-3 bg-white border-t border-[#E5E7EB] flex flex-row items-center justify-between gap-4 w-full select-none ${className}`}
    >
      <span className="font-chivo font-normal text-[12px] leading-4 text-[#6B7280]">
        {totalItems !== undefined
          ? `Showing ${startItem}–${endItem} of ${totalItems} ${itemLabel}`
          : `Page ${currentPage} of ${effectiveTotalPages}`}
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="w-8 h-8 rounded-lg border-2 border-[#D1D5DB] flex items-center justify-center text-[#0B1F44] hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          aria-label="Previous page"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M8.75 3.5L5.25 7L8.75 10.5"
              stroke="#0B1F44"
              strokeWidth="1.33"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {pageNumbers.map((p, index) => {
          if (typeof p === "string") {
            return (
              <div
                key={`ellipsis-${index}`}
                className="w-8 h-8 rounded-lg border-2 border-[#D1D5DB] flex items-center justify-center font-chivo text-[12px] text-[#0B1F44]"
              >
                …
              </div>
            );
          }

          const isActive = p === currentPage;
          return (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`w-8 h-8 rounded-lg font-chivo text-[12px] font-normal transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#1E4FB8] text-white"
                  : "border-2 border-[#D1D5DB] text-[#0B1F44] hover:bg-gray-50"
              }`}
            >
              {p}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(effectiveTotalPages, currentPage + 1))}
          disabled={currentPage >= effectiveTotalPages}
          className="w-8 h-8 rounded-lg border-2 border-[#D1D5DB] flex items-center justify-center text-[#0B1F44] hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          aria-label="Next page"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M5.25 3.5L8.75 7L5.25 10.5"
              stroke="#0B1F44"
              strokeWidth="1.33"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
