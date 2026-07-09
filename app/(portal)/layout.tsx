import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { Bell, MessageSquare, Search, ChevronDown } from "lucide-react";

import { getAuthenticatedUser } from "@/lib/server/auth";
import { PortalSidebar } from "@/components/layout/portal-sidebar";

export const dynamic = "force-dynamic";

export default async function PortalLayout({ children }: { children: ReactNode }) {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect("/login");
  }

  const initials = user?.name
    ? user.name.trim().split(/\s+/).map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "RO";

  return (
    <div className="flex h-screen bg-[#F3F4F6] font-sans overflow-hidden">

      {/* Fixed Dark Green Sidebar */}
      <PortalSidebar user={user} />

      {/* Right side: Top Bar + Scrollable Content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* Sticky Top Navigation Bar */}
        <header className="h-[60px] bg-white border-b border-[#E5E7EB] flex items-center px-6 gap-4 shrink-0 z-30">

          {/* Left: Construction OS label */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-bold text-[#6B7280] tracking-wider uppercase">
              Construction OS
              <span className="ml-1.5 inline-block size-1.5 bg-[#555555] rounded-full align-middle" />
            </span>
          </div>



          {/* Right: Actions + User */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Notification Bell */}
            <button className="relative size-9 grid place-items-center rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] transition-colors cursor-pointer">
              <Bell className="size-4 text-[#6B7280]" />
              <span className="absolute top-1.5 right-1.5 size-2 bg-[#EF4444] rounded-full border border-white" />
            </button>

            {/* Chat / Messages */}
            <button className="size-9 grid place-items-center rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] transition-colors cursor-pointer">
              <MessageSquare className="size-4 text-[#6B7280]" />
            </button>

            {/* User Info */}
            <div className="flex items-center gap-2 border-l border-[#E5E7EB] pl-3 cursor-pointer group">
              <span className="grid size-8 place-items-center rounded-full bg-[#111111] text-[11px] font-bold text-white select-none">
                {initials}
              </span>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-bold text-[#111111] leading-tight">{user.name}</span>
                <span className="text-[9px] text-[#9CA3AF] font-semibold leading-tight">Project Owner</span>
              </div>
              <ChevronDown className="size-3.5 text-[#9CA3AF] hidden sm:block" />
            </div>
          </div>
        </header>

        {/* Main Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 max-w-[1400px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
