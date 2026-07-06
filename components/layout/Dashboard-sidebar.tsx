"use client";

import {
  ChevronLeft,
  ChevronRight,
  Home,
  ChevronDown,
  User,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

import { PORTAL_NAVIGATION as portalNav } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface PortalSidebarProps {
  /** Controls the off-canvas drawer on mobile / tablet screens. */
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function PortalSidebar({ mobileOpen = false, onMobileClose }: PortalSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    onMobileClose?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    if (mobileOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [mobileOpen]);

  // Close the drawer on Escape.
  useEffect(() => {
    if (!mobileOpen) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onMobileClose?.();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [mobileOpen, onMobileClose]);

  return (
    <>
      {/* Backdrop — mobile / tablet only */}
      <div
        aria-hidden
        onClick={onMobileClose}
        className={cn(
          "fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <aside
        className={cn(
          "flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white shadow-sm transition-all duration-300",
          // Desktop: sticky in the flow and collapsible
          "lg:sticky lg:top-0 lg:translate-x-0",
          collapsed ? "lg:w-[82px]" : "lg:w-[270px]",
          // Mobile / tablet: off-canvas fixed drawer
          "fixed inset-y-0 left-0 z-50 w-[270px] max-w-[85vw]",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center border-b border-slate-200 px-5">
          <Link href="/" title="Go to home" className="flex flex-1 items-center overflow-hidden">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f6e56] to-[#1d9e75] text-white shadow-md">
              <Home className="h-5 w-5" />
            </div>

            {/* Title hidden only when collapsed on desktop */}
            <div className={cn("ml-3 overflow-hidden", collapsed && "lg:hidden")}>
              <h2 className="truncate text-[15px] font-bold text-slate-900">Grihabandhu</h2>
              <p className="truncate text-xs text-slate-500">Diarch Group</p>
            </div>
          </Link>

          {/* Close button — mobile / tablet only */}
          <button
            onClick={onMobileClose}
            aria-label="Close menu"
            className="ml-2 flex items-center justify-center rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0f6e56] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Collapse / Expand Toggle — desktop only */}
        <div
          className={cn(
            "mt-4 hidden px-3 lg:flex",
            collapsed ? "justify-center" : "justify-end"
          )}
        >
          <button
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex items-center justify-center rounded-md p-1.5 text-slate-500 transition-colors duration-200 hover:bg-slate-100 hover:text-[#0f6e56]"
          >
            {collapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto px-3">
          {portalNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "group relative flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-all duration-300",

                  active
                    ? "bg-gradient-to-r from-[#0f6e56] to-[#168467] text-white shadow-md shadow-[#0f6e56]/20"
                    : "text-slate-700 hover:translate-x-1 hover:bg-slate-100 hover:text-slate-900",

                  collapsed && "lg:justify-center lg:px-0"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 shrink-0 transition-all duration-300",
                    active
                      ? "scale-110 text-white"
                      : "text-slate-500 group-hover:text-[#0f6e56]"
                  )}
                />

                <span
                  className={cn(
                    "truncate",
                    active ? "font-semibold text-white" : "text-slate-700",
                    collapsed && "lg:hidden"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile Section at the Bottom */}
        <div ref={dropdownRef} className="relative mt-auto border-t border-slate-200 p-3">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={cn(
              "flex w-full items-center rounded-xl p-2 transition-all duration-200 hover:bg-slate-100",
              collapsed ? "gap-3 lg:justify-center lg:gap-0" : "gap-3"
            )}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0f6e56] to-[#1d9e75] text-xs font-bold text-white shadow-md">
              SA
            </div>
            <div className={cn("contents", collapsed && "lg:hidden")}>
              <div
                className={cn(
                  "flex flex-col items-start overflow-hidden text-left",
                  collapsed && "lg:hidden"
                )}
              >
                <span className="truncate text-xs font-semibold leading-tight text-slate-850">
                  Sunil Agarwal
                </span>
                <span className="mt-0.5 truncate text-[10px] font-medium text-slate-400">
                  Project Owner
                </span>
              </div>
              <ChevronDown
                className={cn(
                  "ml-auto h-3.5 w-3.5 text-slate-400 transition-transform duration-200",
                  dropdownOpen && "rotate-180",
                  collapsed && "lg:hidden"
                )}
              />
            </div>
          </button>

          {/* Profile Dropdown Menu */}
          {dropdownOpen && (
            <div
              className={cn(
                "absolute bottom-full z-50 mb-2 rounded-xl border border-slate-100 bg-white p-1.5 shadow-xl ring-1 ring-black/5 animate-in fade-in slide-in-from-bottom-2 duration-200",
                collapsed
                  ? "left-3 right-3 origin-bottom lg:left-2 lg:right-auto lg:w-52 lg:origin-bottom-left"
                  : "left-3 right-3 origin-bottom"
              )}
            >
              <div className="border-b border-slate-100 px-3.5 py-2.5">
                <p className="text-xs font-bold text-slate-800">Sunil Agarwal</p>
                <p className="mt-0.5 truncate text-[10px] text-slate-400">
                  sunil.agarwal@example.com
                </p>
              </div>
              <div className="p-1">
                <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0f6e56]">
                  <User className="h-4 w-4 text-slate-400" />
                  My Profile
                </button>
                <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0f6e56]">
                  <Settings className="h-4 w-4 text-slate-400" />
                  Account Settings
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-red-650 transition-colors hover:bg-red-50">
                  <LogOut className="h-4 w-4 text-red-400" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
