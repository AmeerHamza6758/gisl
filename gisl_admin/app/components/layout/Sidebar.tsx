"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

type Section = "applications" | "events" | "faqs" | "settings" | null;

function sectionForPath(pathname: string): Section {
  if (pathname.startsWith("/events")) return "events";
  if (pathname.startsWith("/faqs")) return "faqs";
  if (pathname.startsWith("/backup") || pathname.startsWith("/settings")) return "settings";
  if (pathname.startsWith("/applications")) return "applications";
  return null;
}

export default function Sidebar({
  isMobileOpen = false,
  onMobileClose,
  isCollapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentStatus = searchParams?.get("status") || "all";
  const { user, logout } = useAuth();

  const [openSection, setOpenSection] = useState<Section>(() => sectionForPath(pathname));
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    const active = sectionForPath(pathname);
    if (active) setOpenSection(active);
  }

  const applicationsOpen = openSection === "applications";
  const eventsOpen = openSection === "events";
  const faqsOpen = openSection === "faqs";
  const settingsOpen = openSection === "settings";

  const toggleSection = (section: NonNullable<Section>) => {
    if (isCollapsed && onToggleCollapse) {
      onToggleCollapse();
    }
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const isApplicationsRoute = pathname.startsWith("/applications");
  const isEventsRoute = pathname.startsWith("/events");
  const isFaqRoute = pathname.startsWith("/faqs");
  const isMessagesRoute = pathname.startsWith("/enquiries");
  const isPackagesRoute = pathname.startsWith("/packages");
  const isSettingsRoute = pathname.startsWith("/backup") || pathname.startsWith("/settings");
  const isSuperAdmin = Boolean(user?.isSuperAdmin);

  const adminInitials = user?.name
    ? user.name
      .split(" ")
      .map((p) => p.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase()
    : "AB";

  return (
    <>
      {isMobileOpen && (
        <div
          onClick={onMobileClose}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      <aside
        className={`
          fixed lg:sticky top-4 z-50 flex flex-col justify-between shrink-0
          min-h-[calc(100vh-32px)] max-h-[calc(100vh-32px)]
          bg-[#0B1F44] text-white rounded-[20px] shadow-[0px_8px_24px_rgba(11,31,68,0.16)]
          transition-all duration-300 ease-in-out select-none
          ${isCollapsed ? "w-[84px] px-2.5 py-4" : "w-[264px] p-[16px_12px]"}
          ${isMobileOpen ? "translate-x-4" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden lg:flex absolute -right-3.5 top-[22px] w-7 h-7 bg-white rounded-full shadow-[0px_2px_8px_rgba(11,31,68,0.12)] items-center justify-center text-[#0B1F44] hover:bg-[#F0F5FE] transition-transform z-30 cursor-pointer"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className={`transition-transform duration-200 ${isCollapsed ? "rotate-180" : ""}`}
          >
            <path
              d="M8.75 3.5L5.25 7L8.75 10.5"
              stroke="#0B1F44"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="flex flex-col flex-1 min-h-0">
          <div className={`flex items-center gap-3 h-11 px-2 mb-6 ${isCollapsed ? "justify-center px-0" : ""}`}>
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 p-1.5 shadow-sm">
              <Image
                src="/Logo.svg"
                alt="GISL Logo"
                width={28}
                height={28}
                className="object-contain"
                priority
              />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-montserrat font-semibold text-[18px] leading-6 text-white truncate">
                  GISL Admin
                </span>
                <span className="font-chivo font-normal text-[12px] leading-4 text-white/72 truncate">
                  Content & applications
                </span>
              </div>
            )}
          </div>

          <nav className="flex flex-col gap-1 overflow-y-auto flex-1 pr-0.5 custom-scrollbar">
            <Link
              href="/"
              onClick={onMobileClose}
              title="Dashboard"
              className={`
                flex items-center gap-3 px-3 py-2 rounded-xl transition-colors
                ${isCollapsed ? "justify-center px-0 h-10" : "h-9"}
                ${pathname === "/"
                  ? "bg-white/16 text-white font-medium"
                  : "text-white/80 hover:text-white hover:bg-white/10"
                }
              `}
            >
              <svg className="w-[18px] h-[18px] opacity-80 shrink-0" viewBox="0 0 18 18" fill="none">
                <rect x="2.5" y="2.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <rect x="10" y="2.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <rect x="2.5" y="10" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <rect x="10" y="10" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              {!isCollapsed && (
                <span className="font-chivo font-medium text-[14px] leading-5 truncate">
                  Dashboard
                </span>
              )}
            </Link>

            <div className="flex flex-col">
              <div
                onClick={() => toggleSection("applications")}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-colors
                  ${isCollapsed ? "justify-center px-0 h-10" : "h-10"}
                  ${isApplicationsRoute
                    ? "bg-white/16 text-white font-medium"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                  }
                `}
              >
                <svg className="w-[18px] h-[18px] shrink-0" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M10.5 2.25H4.5C3.67157 2.25 3 2.92157 3 3.75V14.25C3 15.0784 3.67157 15.75 4.5 15.75H13.5C14.3284 15.75 15 15.0784 15 14.25V6.75L10.5 2.25Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.5 2.25V6.75H15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {!isCollapsed && (
                  <>
                    <span className="font-chivo font-medium text-[14px] leading-5 flex-1 truncate">
                      Applications
                    </span>
                    {/* <span className="px-2 py-0.5 bg-[#E6EEFC] text-[#1E4FB8] rounded-lg font-chivo text-[12px] leading-4 font-normal">
                      12
                    </span> */}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`text-white/75 transition-transform duration-200 ${applicationsOpen ? "" : "-rotate-90"}`}
                    >
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="currentColor"
                        strokeWidth="1.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                )}
              </div>

              {!isCollapsed && applicationsOpen && (
                <div className="flex flex-row items-stretch px-3 py-1 mt-1">
                  <div className="w-[2px] bg-white/24 rounded-full self-stretch" />
                  <div className="flex flex-col gap-1 pl-2 flex-1">
                    <Link
                      href="/applications"
                      onClick={onMobileClose}
                      className={`
                        px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                        ${pathname === "/applications" && currentStatus === "all"
                          ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                        }
                      `}
                    >
                      All applications
                    </Link>
                    <Link
                      href="/applications?status=pending"
                      onClick={onMobileClose}
                      className={`
                        px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                        ${pathname === "/applications" && currentStatus === "pending"
                          ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                        }
                      `}
                    >
                      Pending
                    </Link>
                    <Link
                      href="/applications?status=accepted"
                      onClick={onMobileClose}
                      className={`
                        px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                        ${pathname === "/applications" && currentStatus === "accepted"
                          ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                        }
                      `}
                    >
                      Accepted
                    </Link>
                    <Link
                      href="/applications?status=rejected"
                      onClick={onMobileClose}
                      className={`
                        px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                        ${pathname === "/applications" && currentStatus === "rejected"
                          ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                        }
                      `}
                    >
                      Rejected
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <div
                onClick={() => toggleSection("events")}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-colors
                  ${isCollapsed ? "justify-center px-0 h-10" : "h-9"}
                  ${isEventsRoute
                    ? "bg-white/16 text-white font-medium"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                  }
                `}
              >
                <svg className="w-[18px] h-[18px] opacity-80 shrink-0" viewBox="0 0 18 18" fill="none">
                  <rect x="2.5" y="3.5" width="13" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M2.5 7.5H15.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M5.5 2V4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M12.5 2V4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>

                {!isCollapsed && (
                  <>
                    <span className="font-chivo font-medium text-[14px] leading-5 flex-1 truncate">
                      Events
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`text-white/75 transition-transform duration-200 ${eventsOpen ? "" : "-rotate-90"}`}
                    >
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="currentColor"
                        strokeWidth="1.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                )}
              </div>

              {!isCollapsed && eventsOpen && (
                <div className="flex flex-row items-stretch px-3 py-1 mt-1">
                  <div className="w-[2px] bg-white/24 rounded-full self-stretch" />
                  <div className="flex flex-col gap-1 pl-2 flex-1">
                    <Link
                      href="/events"
                      onClick={onMobileClose}
                      className={`
                        px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                        ${pathname === "/events"
                          ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                        }
                      `}
                    >
                      All events
                    </Link>
                    <Link
                      href="/events/new"
                      onClick={onMobileClose}
                      className={`
                        px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                        ${pathname === "/events/new"
                          ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                        }
                      `}
                    >
                      Add event
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <div
                onClick={() => toggleSection("faqs")}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-colors
                  ${isCollapsed ? "justify-center px-0 h-10" : "h-9"}
                  ${isFaqRoute
                    ? "bg-white/16 text-white font-medium"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                  }
                `}
              >
                <svg className="w-[18px] h-[18px] opacity-80 shrink-0" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="6.75" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M6.75 7.5C6.75 6.25736 7.75736 5.25 9 5.25C10.2426 5.25 11.25 6.25736 11.25 7.5C11.25 8.74264 9.75 9.375 9.75 10.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="9.75" cy="12.75" r="0.75" fill="currentColor" />
                </svg>

                {!isCollapsed && (
                  <>
                    <span className="font-chivo font-medium text-[14px] leading-5 flex-1 truncate">
                      FAQs
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`text-white/75 transition-transform duration-200 ${faqsOpen ? "" : "-rotate-90"}`}
                    >
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="currentColor"
                        strokeWidth="1.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                )}
              </div>

              {!isCollapsed && faqsOpen && (
                <div className="flex flex-row items-stretch px-3 py-1 mt-1">
                  <div className="w-[2px] bg-white/24 rounded-full self-stretch" />
                  <div className="flex flex-col gap-1 pl-2 flex-1">
                    <Link
                      href="/faqs"
                      onClick={onMobileClose}
                      className={`
                        px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                        ${pathname === "/faqs" && searchParams?.get("action") !== "add"
                          ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                        }
                      `}
                    >
                      All FAQs
                    </Link>
                    <Link
                      href="/faqs?action=add"
                      onClick={onMobileClose}
                      className={`
                        px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                        ${searchParams?.get("action") === "add"
                          ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                        }
                      `}
                    >
                      Add FAQ
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/packages"
              onClick={onMobileClose}
              title="Packages"
              className={`
                flex items-center gap-3 px-3 py-2 rounded-xl transition-colors
                ${isCollapsed ? "justify-center px-0 h-10" : "h-10"}
                ${isPackagesRoute
                  ? "bg-white/16 text-white font-medium"
                  : "text-white/80 hover:text-white hover:bg-white/10"
                }
              `}
            >
              <svg className="w-[18px] h-[18px] opacity-80 shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M1.5 6.75a1.5 1.5 0 0 0 0 4.5v1.5A1.5 1.5 0 0 0 3 14.25h12a1.5 1.5 0 0 0 1.5-1.5v-1.5a1.5 1.5 0 0 1 0-4.5v-1.5A1.5 1.5 0 0 0 15 3.75H3a1.5 1.5 0 0 0-1.5 1.5v1.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path d="M10.5 3.75v10.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1.5 1.5" />
              </svg>
              {!isCollapsed && (
                <span className="font-chivo font-medium text-[14px] leading-5 flex-1 truncate">
                  Packages
                </span>
              )}
            </Link>

            <Link
              href="/enquiries"
              onClick={onMobileClose}
              title="Messages"
              className={`
                flex items-center gap-3 px-3 py-2 rounded-xl transition-colors
                ${isCollapsed ? "justify-center px-0 h-10" : "h-10"}
                ${isMessagesRoute
                  ? "bg-white/16 text-white font-medium"
                  : "text-white/80 hover:text-white hover:bg-white/10"
                }
              `}
            >
              <svg className="w-[18px] h-[18px] opacity-80 shrink-0" viewBox="0 0 18 18" fill="none">
                <path
                  d="M3 3H15C15.8284 3 16.5 3.67157 16.5 4.5V13.5C16.5 14.3284 15.8284 15 15 15H3C2.17157 15 1.5 14.3284 1.5 13.5V4.5C1.5 3.67157 2.17157 3 3 3Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M16.5 6L9 10.5L1.5 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {!isCollapsed && (
                <>
                  <span className="font-chivo font-medium text-[14px] leading-5 flex-1 truncate">
                    Messages
                  </span>
                  {/* <span className="w-6 h-6 flex items-center justify-center bg-[#FFC107] text-[#0B1F44] rounded-lg font-chivo text-[12px] leading-4 font-normal">
                    3
                  </span> */}
                </>
              )}
            </Link>

            {user && (
              <div className="flex flex-col">
                <div
                  onClick={() => toggleSection("settings")}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-colors
                    ${isCollapsed ? "justify-center px-0 h-10" : "h-9"}
                    ${isSettingsRoute
                      ? "bg-white/16 text-white font-medium"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                    }
                  `}
                >
                  <svg className="w-[18px] h-[18px] opacity-80 shrink-0" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      d="M14.5 9C14.5 8.65 14.45 8.35 14.35 8.05L16 6.75L14.5 4.15L12.55 4.9C12.15 4.55 11.65 4.3 11.15 4.15L10.85 2.1H7.85L7.55 4.15C7.05 4.3 6.55 4.55 6.15 4.9L4.2 4.15L2.7 6.75L4.35 8.05C4.25 8.35 4.2 8.65 4.2 9C4.2 9.35 4.25 9.65 4.35 9.95L2.7 11.25L4.2 13.85L6.15 13.1C6.55 13.45 7.05 13.7 7.55 13.85L7.85 15.9H10.85L11.15 13.85C11.65 13.7 12.15 13.45 12.55 13.1L14.5 13.85L16 11.25L14.35 9.95C14.45 9.65 14.5 9.35 14.5 9Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {!isCollapsed && (
                    <>
                      <span className="font-chivo font-medium text-[14px] leading-5 flex-1 truncate">
                        Settings
                      </span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={`text-white/75 transition-transform duration-200 ${settingsOpen ? "" : "-rotate-90"}`}
                      >
                        <path
                          d="M4 6L8 10L12 6"
                          stroke="currentColor"
                          strokeWidth="1.33"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </>
                  )}
                </div>

                {!isCollapsed && settingsOpen && (
                  <div className="flex flex-row items-stretch px-3 py-1 mt-1">
                    <div className="w-[2px] bg-white/24 rounded-full self-stretch" />
                    <div className="flex flex-col gap-1 pl-2 flex-1">
                      <Link
                        href="/settings/change-password"
                        onClick={onMobileClose}
                        className={`
                          px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                          ${pathname === "/settings/change-password"
                            ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                            : "text-white/75 hover:text-white hover:bg-white/10"
                          }
                        `}
                      >
                        Change Password
                      </Link>
                      {isSuperAdmin && (
                        <Link
                          href="/backup"
                          onClick={onMobileClose}
                          className={`
                            px-3 py-2 rounded-lg font-chivo text-[14px] leading-5 transition-all
                            ${pathname === "/backup"
                              ? "bg-white text-[#1E4FB8] font-medium shadow-[0px_2px_8px_rgba(11,31,68,0.12)]"
                              : "text-white/75 hover:text-white hover:bg-white/10"
                            }
                          `}
                        >
                          Sub Admins
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </nav>
        </div>

        <div className={`pt-3 border-t border-white/10 w-full ${isCollapsed ? "flex justify-center" : ""}`}>
          <div className={`flex items-center gap-3 px-2 py-1.5 w-full ${isCollapsed ? "justify-center px-0" : ""}`}>
            <div className="w-9 h-9 rounded-full bg-[#FFC107] flex items-center justify-center font-chivo font-semibold text-[12px] text-[#0B1F44] shrink-0">
              {adminInitials}
            </div>

            {!isCollapsed && (
              <>
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-chivo font-medium text-[14px] leading-5 text-white truncate">
                    {user?.name || "Admin name"}
                  </span>
                  <span className="font-chivo font-normal text-[12px] leading-4 text-white/72 truncate">
                    {isSuperAdmin ? "Super Admin" : "Admin"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={logout}
                  title="Sign out"
                  className="p-1.5 text-white/75 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M6.75 15.75H3.75C3.35218 15.75 2.97064 15.592 2.68934 15.3107C2.40804 15.0294 2.25 14.6478 2.25 14.25V3.75C2.25 3.35218 2.40804 2.97064 2.68934 2.68934C2.97064 2.40804 3.35218 2.25 3.75 2.25H6.75"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 12.75L15.75 9L12 5.25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M15.75 9H6.75"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
