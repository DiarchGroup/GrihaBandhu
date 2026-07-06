"use client";

import { ReactNode, useState } from "react";


import { PortalSidebar } from "@/components/layout/Dashboard-sidebar";
import DashboardNavbar from "@/components/layout/Dashboard-navbar";


export default function PortalLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <PortalSidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <main className="min-w-0 flex-1 flex flex-col">
        <DashboardNavbar onMenuClick={() => setMobileOpen(true)} />
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 flex-1">{children}</div>
      </main>
    </div>
  );
}
