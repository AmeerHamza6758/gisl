"use client";

import React from "react";
import { useAuth } from "@/hooks/useAuth";

interface HeaderProps {
  title: string;
  breadcrumbs?: string[];
  onMenuToggle?: () => void;
  actions?: React.ReactNode;
}

export default function Header({
  title,
  breadcrumbs = ["Admin", "Applications", "All applications"],
  onMenuToggle,
  actions,
}: HeaderProps) {
  const { user } = useAuth();

  const userInitials = user?.name
    ? user.name
        .split(" ")
        .map((p) => p.charAt(0))
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "AB";

  return (
    <header className="w-full h-[84px] bg-white border-2 border-[#D1D5DB] rounded-[20px] px-6 sm:px-8 py-4 flex items-center justify-between gap-6 shrink-0 shadow-xs">
      <div className="flex items-center gap-4 min-w-0">
        {onMenuToggle && (
          <button
            type="button"
            onClick={onMenuToggle}
            className="lg:hidden p-2 text-[#0B1F44] hover:bg-[#F0F5FE] rounded-xl transition-colors cursor-pointer shrink-0"
            aria-label="Toggle navigation menu"
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        )}

        <div className="flex flex-col min-w-0">
          <div className="font-chivo font-normal text-[12px] leading-4 text-[#6B7280] truncate">
            {breadcrumbs.join(" › ")}
          </div>
          <h1 className="font-montserrat font-semibold text-[20px] sm:text-[22px] leading-7 text-[#0B1F44] truncate">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        {actions}

        <div
          title={user?.name || "Admin"}
          className="w-10 h-10 rounded-full bg-[#E6EEFC] flex items-center justify-center font-chivo font-semibold text-[12px] leading-4 text-[#1E4FB8] select-none"
        >
          {userInitials}
        </div>
      </div>
    </header>
  );
}
