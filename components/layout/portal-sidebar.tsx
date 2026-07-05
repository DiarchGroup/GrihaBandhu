"use client";

import { 
  Boxes, 
  Camera, 
  ChevronLeft, 
  ChevronRight,
  ClipboardList, 
  Home, 
  LayoutDashboard, 
  Sparkles, 
  DraftingCompass, 
  CircleDollarSign,
  LogOut,
  Settings,
  Bell,
  Sun,
  User
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { cn } from "@/lib/utils";

const portalNav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/designs", label: "Designs", icon: DraftingCompass },
  { href: "/materials", label: "Material Hub", icon: Boxes },
  { href: "/payments", label: "Payments", icon: CircleDollarSign },
  { href: "/live-monitor", label: "Live Monitor", icon: Camera },
  { href: "/ai-planner", label: "AI Planner", icon: Sparkles },
  { href: "/boq", label: "BOQ Estimator", icon: ClipboardList },
];

const navBadges: Record<string, string> = {
  "/payments": "2",
  "/live-monitor": "4",
  "/ai-planner": "New"
};

type PortalUser = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  project_id: string;
};

export function PortalSidebar({ user }: { user?: PortalUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  // Tooltip helper states for action bar
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const { data: summary } = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: async () => {
      const res = await fetch("/api/dashboard-summary");
      if (!res.ok) throw new Error();
      return res.json();
    }
  });

  const initials = user?.name 
    ? user.name.trim().split(/\s+/).map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "RO";

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.refresh();
      window.location.href = "/";
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

  // Progress metrics calculations
  const completionPercentage = summary?.project?.completionPercentage ?? 35;
  const radius = 16;
  const stroke = 3;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (completionPercentage / 100) * circumference;

  return (
    <div
      className={cn(
        "shrink-0 transition-all duration-300 z-50 relative",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      <aside
        className={cn(
          "fixed left-0 top-0 flex h-screen shrink-0 flex-col bg-[#071A14] text-[#F8FAFC] transition-all duration-300 z-50 font-satoshi border-r border-emerald-950/20 shadow-2xl no-scrollbar",
          collapsed ? "w-[72px]" : "w-[260px]",
        )}
      >
      {/* 1. VISUAL BRANDING & VILLA BACKGROUND */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-8 pointer-events-none transition-all" 
        style={{ backgroundImage: "url('/images/villa_render.png')" }} 
      />
      
      {/* 2. BLUEPRINT GRAPH OVERLAY */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(22,163,74,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(22,163,74,0.03)_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none" />

      {/* 3. LOGO HEADER SECTION */}
      <div className="flex h-20 items-center px-5 shrink-0 z-10 relative">
        {/* Soft green ambient glow behind logo */}
        <div className="absolute left-6 top-5 size-12 rounded-full bg-emerald-500/10 blur-xl pointer-events-none" />

        <Link href="/" className="flex items-center gap-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-transform duration-200 hover:scale-105">
            <Home className="size-4.5" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-space text-sm font-extrabold uppercase tracking-widest text-[#F8FAFC] leading-none">
                GrihaBandhu
              </span>
              <span className="font-mono text-[8px] font-extrabold text-teal-400 uppercase tracking-widest mt-1">
                CONSTRUCTION OS
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* 4. EXPANDED ONLY: PROJECT MONITOR CARD & WEATHER */}
      {!collapsed && (
        <div className="px-4 py-1.5 space-y-3 shrink-0 z-10 relative">
          {/* Weather Widget */}
          <div className="flex items-center justify-between bg-white/5 border border-white/5 backdrop-blur-md rounded-xl px-3.5 py-2 font-inter text-[10px] text-[#94A3B8]">
            <div className="flex items-center gap-1.5">
              <Sun className="size-3.5 text-amber-400" />
              <span>Patna Site · Sunny</span>
            </div>
            <strong className="text-[#F8FAFC]">31°C</strong>
          </div>

          {/* Project card */}
          <div className="bg-[#0B2A20]/45 border border-emerald-900/35 backdrop-blur-lg rounded-2xl p-3 flex items-center justify-between transition-all hover:scale-[1.01] hover:border-emerald-800/40 relative shadow-sm">
            <div className="flex items-center gap-3 min-w-0">
              <div className="size-9 rounded-xl overflow-hidden border border-emerald-800/30 shrink-0 bg-[#071A14]">
                <img src="/images/construction_site.png" alt="Build Site" className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0 font-inter">
                <div className="flex items-center gap-1">
                  <strong className="truncate text-xs font-bold text-[#F8FAFC]">Villa Ranchi</strong>
                  <span className="size-1.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
                </div>
                <p className="truncate text-[8px] font-mono text-[#94A3B8] mt-0.5 font-semibold">
                  {user?.project_id || "GRB-2026-0412"}
                </p>
              </div>
            </div>

            {/* Circular progress completion indicator */}
            <div className="relative shrink-0 flex items-center justify-center">
              <svg className="size-8 transform -rotate-90">
                <circle
                  className="text-emerald-950/20"
                  strokeWidth={stroke}
                  stroke="currentColor"
                  fill="transparent"
                  r={radius}
                  cx="16"
                  cy="16"
                />
                <circle
                  className="text-emerald-500"
                  strokeWidth={stroke}
                  strokeDasharray={circumference}
                  style={{ strokeDashoffset }}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r={radius}
                  cx="16"
                  cy="16"
                />
              </svg>
              <span className="absolute text-[8px] font-mono font-bold text-teal-400">{completionPercentage}%</span>
            </div>
          </div>
        </div>
      )}

      {/* 5. NAVIGATION ITEMS */}
      <div className="flex-grow overflow-y-auto no-scrollbar py-5 px-3 space-y-1.5 z-10 relative">
        <nav className="flex flex-col gap-1">
          {portalNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            const badge = navBadges[item.href];

            return (
              <div key={item.href} className="relative group flex items-center">
                <Link
                  href={item.href}
                  className={cn(
                    "flex w-full h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-all duration-300 relative select-none",
                    active 
                      ? "bg-gradient-to-r from-emerald-500/10 to-teal-500/5 text-white font-bold shadow-md shadow-emerald-950/50" 
                      : "text-[#94A3B8] hover:bg-white/5 hover:text-white",
                    collapsed && "justify-center px-0",
                  )}
                >
                  {/* Glowing active indicator line on the left */}
                  {active && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 bg-emerald-500 rounded-r-md shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                  )}

                  <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <Icon className={cn("size-4.5 shrink-0 transition-colors duration-300", active ? "text-emerald-400" : "text-[#94A3B8] group-hover:text-white")} />
                    {/* Tiny badge dot in collapsed state */}
                    {collapsed && badge && (
                      <span className="absolute -top-1 -right-1 size-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]" />
                    )}
                  </div>

                  {!collapsed && (
                    <span className="truncate tracking-wide text-xs font-semibold">
                      {item.label}
                    </span>
                  )}

                  {/* Badge text pill in expanded state */}
                  {!collapsed && badge && (
                    <span className={cn(
                      "ml-auto px-2 py-0.5 rounded-full font-mono text-[9px] font-bold border select-none transition-all",
                      badge === "New" 
                        ? "bg-gradient-to-r from-red-500 to-rose-600 text-white border-transparent shadow-[0_0_6px_rgba(239,68,68,0.4)] animate-pulse" 
                        : active 
                          ? "bg-emerald-500/20 text-emerald-300 border-transparent" 
                          : "bg-teal-500/10 text-teal-300 border-teal-500/20"
                    )}>
                      {badge}
                    </span>
                  )}
                </Link>

                {/* Collapsed state tooltip fallback */}
                {collapsed && (
                  <div className="absolute left-16 z-50 px-2.5 py-1.5 text-[10px] font-bold text-white bg-slate-900/95 border border-emerald-900/30 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* 6. BOTTOM PROFILE SECTION & COMPACT ACTIONS */}
      <div className="border-t border-emerald-950/40 p-4 shrink-0 flex flex-col gap-4 bg-[#071A14]/90 z-10 relative">
        
        {/* Floating Toggle Icon on the border */}
        <button
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute top-[-14px] right-3.5 z-50 size-7 rounded-full bg-[#0B2A20] text-gray-400 hover:text-[#F8FAFC] border border-emerald-900 flex items-center justify-center transition-all duration-200 shadow-md cursor-pointer hover:scale-105"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight className="size-3.5" /> : <ChevronLeft className="size-3.5" />}
        </button>

        {collapsed ? (
          <div className="flex flex-col items-center gap-3 py-1">
            <span className="grid size-9 place-items-center rounded-full bg-emerald-500/10 text-xs font-bold text-emerald-400 border border-emerald-500/20 shadow-inner">
              {initials}
            </span>
            <button
              onClick={handleLogout}
              className="grid size-8 place-items-center rounded-xl bg-white/5 text-[#94A3B8] hover:text-red-400 hover:bg-red-500/10 transition-colors duration-200 cursor-pointer"
              aria-label="Log out"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            
            {/* User profile layout */}
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-500/10 text-xs font-bold text-emerald-400 border border-emerald-500/20 shadow-inner">
                {initials}
              </span>
              <div className="min-w-0 font-inter">
                <p className="truncate text-xs font-bold text-[#F8FAFC] leading-tight">
                  {user?.name || "Ranjan Ojha"}
                </p>
                <p className="truncate text-[9px] font-semibold text-[#94A3B8] mt-0.5">
                  Project Owner
                </p>
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="flex items-center justify-between border-t border-white/5 pt-3.5">
              <div className="flex gap-2">
                {[
                  { id: "settings", icon: Settings, label: "System Settings", onClick: () => router.push("/dashboard") },
                  { id: "notifications", icon: Bell, label: "Core Alerts", onClick: () => router.push("/live-monitor") }
                ].map((act) => {
                  const ActIcon = act.icon;
                  return (
                    <div key={act.id} className="relative group/action">
                      <button
                        onClick={act.onClick}
                        onMouseEnter={() => setActiveTooltip(act.id)}
                        onMouseLeave={() => setActiveTooltip(null)}
                        className="grid size-8 place-items-center rounded-xl bg-white/5 text-[#94A3B8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        aria-label={act.label}
                      >
                        <ActIcon className="size-4" />
                      </button>
                      {activeTooltip === act.id && (
                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-slate-900 border border-emerald-950 px-2.5 py-1.5 rounded-lg text-[9px] font-bold text-white whitespace-nowrap shadow-xl z-20 font-inter">
                          {act.label}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Logout button */}
              <button
                onClick={handleLogout}
                className="grid size-8 place-items-center rounded-xl bg-white/5 text-[#94A3B8] hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                title="Log Out"
              >
                <LogOut className="size-4" />
              </button>
            </div>
            
          </div>
        )}

        {/* Floating AI assistant shortcut fixed bottom */}
        {!collapsed && (
          <Link 
            href="/ai-planner" 
            className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 text-white h-9 px-3 text-[10px] font-bold font-inter uppercase tracking-wide hover:border-emerald-500/40 hover:scale-[1.01] transition-all shadow-md"
          >
            <Sparkles className="size-3.5 text-teal-400 fill-teal-400" /> AI Assistant OS
          </Link>
        )}
      </div>
    </aside>
    </div>
  );
}
