"use client";

import {
  LayoutDashboard,
  FolderOpen,
  Sparkles,
  Video,
  CreditCard,
  Package,
  Users,
  FileText,
  BarChart3,
  CalendarDays,
  ClipboardCheck,
  UserCircle2,
  Settings,
  LogOut,
  Crown,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const portalNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/designs", label: "Projects", icon: FolderOpen },
  { href: "/ai-planner", label: "AI Design Studio", icon: Sparkles, badge: "NEW" },
  { href: "/live-monitor", label: "Live Monitoring", icon: Video },
  { href: "/payments", label: "Escrow & Payments", icon: CreditCard },
  { href: "/materials", label: "Materials & Inventory", icon: Package },
  { href: "/contractors", label: "Contractors", icon: Users },
  { href: "/boq", label: "Documents", icon: FileText },
  { href: "/analytics", label: "Analytics & Reports", icon: BarChart3 },
  { href: "/schedule", label: "Schedule & Timeline", icon: CalendarDays },
  { href: "/inspections", label: "Site Inspections", icon: ClipboardCheck },
  { href: "/team", label: "Team & Roles", icon: UserCircle2 },
  { href: "/settings", label: "Settings", icon: Settings },
];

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

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.refresh();
      window.location.href = "/";
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

  return (
    <aside className="w-[220px] xl:w-[240px] shrink-0 bg-white border-r border-[#E5E7EB] flex flex-col h-screen sticky top-0 overflow-hidden">

      {/* Logo Area */}
      <div className="flex items-center gap-2.5 px-5 h-[60px] border-b border-[#E5E7EB] shrink-0">
        <img
          src="/images/logo.png"
          alt="GrihaBandhu"
          className="h-7 w-auto object-contain"
        />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-2.5 py-3 space-y-0.5 overflow-y-auto scrollbar-none">
        {portalNav.map((item, idx) => {
          const Icon = item.icon;
          // Unique key using href + index since some hrefs repeat for placeholder items
          const active = pathname === item.href;

          return (
            <Link
              key={`${item.href}-${idx}`}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[12.5px] font-medium transition-all duration-150 select-none group",
                active
                  ? "bg-zinc-100 text-zinc-900 font-semibold"
                  : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
              )}
            >
              <Icon
                className={cn(
                  "size-[15px] shrink-0 transition-colors",
                  active ? "text-zinc-900" : "text-zinc-400 group-hover:text-zinc-600"
                )}
              />
              <span className="truncate flex-1 leading-none">{item.label}</span>
              {item.badge && (
                <span className="text-[8px] font-bold bg-zinc-100 text-zinc-700 px-1.5 py-0.5 rounded-md uppercase tracking-wide shrink-0">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade to Pro Card */}
      <div className="px-2.5 pb-2 shrink-0">
        <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-4">
          <p className="text-zinc-900 text-[12px] font-bold leading-tight">Upgrade to Pro</p>
          <p className="text-zinc-500 text-[10px] mt-1 mb-3 leading-relaxed">
            Unlock advanced analytics, custom reports and more.
          </p>
          <button className="w-full flex items-center justify-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-[11px] font-bold py-2 rounded-xl transition-colors cursor-pointer">
            <Crown className="size-3.5" />
            Upgrade Now
          </button>
        </div>
      </div>

      {/* Logout */}
      <div className="px-3 pb-4 pt-3 border-t border-zinc-100 shrink-0">
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 px-3 py-2 border border-zinc-200 rounded-xl text-xs font-semibold text-zinc-600 bg-white hover:text-red-600 hover:border-red-200 hover:bg-red-50/50 transition-all duration-200 cursor-pointer shadow-sm"
        >
          <LogOut className="size-3.5 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
