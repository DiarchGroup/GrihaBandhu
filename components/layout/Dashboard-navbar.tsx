"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, Settings, Check, Menu } from "lucide-react";
import { PORTAL_METADATA } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface DashboardNavbarProps {
  /** Opens the sidebar drawer on mobile / tablet screens. */
  onMenuClick?: () => void;
}

export default function DashboardNavbar({ onMenuClick }: DashboardNavbarProps) {
  const pathname = usePathname();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Retrieve title/description mapping
  const metadata = PORTAL_METADATA[pathname] || {
    title: "Portal Page",
    description: "Welcome to your Grihabandhu dashboard portal.",
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-6">
        
        {/* Left Side: Hamburger (mobile) + Dynamic Header Title & Subtitle */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={onMenuClick}
            aria-label="Open menu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0f6e56] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex min-w-0 flex-col justify-center animate-in fade-in slide-in-from-top-1 duration-300">
            <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 md:text-xl">
              {metadata.title}
            </h1>
            <p className="hidden text-xs font-medium text-slate-500 md:block mt-0.5">
              {metadata.description}
            </p>
          </div>
        </div>

        {/* Right Side: Notifications, Profile */}
        <div className="flex items-center gap-4">

          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
              }}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0f6e56]"
              title="Notifications"
            >
              <Bell className="h-6.5 w-6.5" />
              {/* Notification Pulse Dot */}
              <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1d9e75] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1d9e75]"></span>
              </span>
            </button>

            {/* Notification Dropdown Menu */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2.5 w-80 origin-top-right rounded-xl border border-slate-100 bg-white p-4 shadow-xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                  <h4 className="text-xs font-bold text-slate-900">Notifications</h4>
                  <span className="text-[10px] font-semibold text-[#0f6e56] bg-[#e1f5ee] px-2 py-0.5 rounded-full">2 New</span>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-2.5 rounded-lg p-2 hover:bg-slate-50 transition-colors">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e1f5ee] text-[#0f6e56]">
                      <Check className="h-3 w-3" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">Plinth concrete approved</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Today at 11:30 AM</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 rounded-lg p-2 hover:bg-slate-50 transition-colors">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                      <Settings className="h-3 w-3" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">New drawing uploaded: 3D elevation</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Yesterday</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}