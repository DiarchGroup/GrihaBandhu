"use client";

import { Bell, Boxes, Camera, ChevronLeft, ClipboardList, Home, LayoutDashboard, Sparkles, DraftingCompass, CircleDollarSign } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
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

export function PortalSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width]",
        collapsed ? "w-[76px]" : "w-[264px]",
      )}
    >
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-4">
        <div className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#0f6e56] text-white">
          <Home className="size-4" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Grihabandhu</p>
            <p className="truncate text-xs text-sidebar-muted">.com · Diarch Group</p>
          </div>
        )}
      </div>

      {!collapsed && (
        <div className="border-b border-sidebar-border px-4 py-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center justify-between">
              <span className="grid size-8 place-items-center rounded-full bg-[#0f6e56] text-xs font-semibold text-white">RO</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1d9e75]/20 px-2 py-1 text-[11px] font-medium text-[#9fe1cb]">
                <Bell className="size-3" />
                3 alerts
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold">Ranjan Ojha</p>
            <p className="mt-1 text-xs leading-5 text-sidebar-muted">Villa Ranchi · GRB-2026-0412</p>
          </div>
        </div>
      )}

      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {portalNav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                "flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors",
                active ? "bg-sidebar-active text-sidebar-foreground" : "text-sidebar-muted hover:bg-sidebar-active/70 hover:text-sidebar-foreground",
                collapsed && "justify-center px-0",
              )}
            >
              <Icon className="size-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Button
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn("w-full border-sidebar-border bg-transparent text-sidebar-foreground hover:bg-sidebar-active", collapsed && "px-0")}
          variant="secondary"
          onClick={() => setCollapsed((value) => !value)}
        >
          <ChevronLeft className={cn("size-4 transition-transform", collapsed && "rotate-180")} />
          {!collapsed && <span>Collapse</span>}
        </Button>
      </div>
    </aside>
  );
}
