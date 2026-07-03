import { ReactNode } from "react";

import { PortalSidebar } from "@/components/layout/Dashboard-sidebar";
import DashboardNavbar from "@/components/layout/Dashboard-navbar";

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <PortalSidebar />
      <main className="min-w-0 flex-1 flex flex-col">
        <DashboardNavbar />
        <div className="mx-auto w-full max-w-7xl px-6 py-8 flex-1">{children}</div>
      </main>
    </div>
  );
}
