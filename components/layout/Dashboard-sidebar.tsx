"use client";

import {
  ChevronLeft,
  ChevronRight,
  Home,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

import { PORTAL_NAVIGATION as portalNav } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PortalSidebar() {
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

  return (
    <aside
      className={cn(
        "relative sticky top-0 flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white shadow-sm transition-all duration-300",
        collapsed ? "w-[82px]" : "w-[270px]"
      )}
    >
      {/* Logo */}
      <Link
        href="/"
        title="Go to home"
        className="flex h-16 items-center border-b border-slate-200 px-5"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f6e56] to-[#1d9e75] text-white shadow-md">
          <Home className="h-5 w-5" />
        </div>

        {!collapsed && (
          <div className="ml-3 overflow-hidden">
            <h2 className="truncate text-[15px] font-bold text-slate-900">
              Grihabandhu
            </h2>

            <p className="truncate text-xs text-slate-500">
              Diarch Group
            </p>
          </div>
        )}
      </Link>

      {/* Collapse / Expand Toggle */}
      <div
        className={cn(
          "mt-4 flex px-3",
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
      <nav className="flex flex-1 flex-col mt-4 gap-1 px-3">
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

                collapsed && "justify-center px-0"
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

              {!collapsed && (
                <span
                  className={cn(
                    "truncate",
                    active ? "font-semibold text-white" : "text-slate-700"
                  )}
                >
                  {item.label}
                </span>
              )}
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
            collapsed ? "justify-center" : "gap-3"
          )}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0f6e56] to-[#1d9e75] text-xs font-bold text-white shadow-md">
            SA
          </div>
          {!collapsed && (
            <>
              <div className="flex flex-col items-start text-left overflow-hidden animate-in fade-in duration-300">
                <span className="truncate text-xs font-semibold text-slate-850 leading-tight">Sunil Agarwal</span>
                <span className="truncate text-[10px] text-slate-400 font-medium mt-0.5">Project Owner</span>
              </div>
              <ChevronDown className={cn("ml-auto h-3.5 w-3.5 text-slate-400 transition-transform duration-200", dropdownOpen && "rotate-180")} />
            </>
          )}
        </button>

        {/* Profile Dropdown Menu */}
        {dropdownOpen && (
          <div
            className={cn(
              "absolute bottom-full z-50 mb-2 rounded-xl border border-slate-100 bg-white p-1.5 shadow-xl ring-1 ring-black/5 animate-in fade-in slide-in-from-bottom-2 duration-200",
              collapsed ? "left-2 w-52 origin-bottom-left" : "left-3 right-3 origin-bottom"
            )}
          >
            <div className="px-3.5 py-2.5 border-b border-slate-100">
              <p className="text-xs font-bold text-slate-800">Sunil Agarwal</p>
              <p className="text-[10px] text-slate-400 truncate mt-0.5">sunil.agarwal@example.com</p>
            </div>
            <div className="p-1">
              <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0f6e56] transition-colors">
                <User className="h-4 w-4 text-slate-400" />
                My Profile
              </button>
              <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0f6e56] transition-colors">
                <Settings className="h-4 w-4 text-slate-400" />
                Account Settings
              </button>
              <div className="my-1 border-t border-slate-100" />
              <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-red-650 hover:bg-red-50 transition-colors">
                <LogOut className="h-4 w-4 text-red-400" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </div>

    </aside>
  );
}