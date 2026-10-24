"use client";

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface AdminLayoutProps {
  title: string;
  breadcrumbs?: string[];
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export default function AdminLayout({
  title,
  breadcrumbs,
  actions,
  children,
}: AdminLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F6FA] p-4 flex flex-row items-start gap-4 relative antialiased selection:bg-[#1E4FB8]/20 selection:text-[#0B1F44]">
      <React.Suspense fallback={<div className={isCollapsed ? "w-20 shrink-0" : "w-64 shrink-0"} />}>
        <Sidebar
          isMobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
        />
      </React.Suspense>

      <div className="flex-1 flex flex-col gap-6 min-w-0 min-h-[calc(100vh-32px)]">
        <Header
          title={title}
          breadcrumbs={breadcrumbs}
          onMenuToggle={() => setMobileOpen(true)}
          actions={actions}
        />

        <main className="flex-1 w-full min-w-0 flex flex-col gap-6">
          {children}
        </main>
      </div>
    </div>
  );
}
