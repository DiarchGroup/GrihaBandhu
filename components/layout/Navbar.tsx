"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Bell,
  ChevronDown,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";

const navLinks = [
  //{ href: "/", label: "Home" },
  { href: "/about", label: "About" },
  // { href: "/designs", label: "Designs" },
  // { href: "/materials", label: "Materials" },
  // { href: "/payments", label: "Payments" },
  // { href: "/live-monitor", label: "Live monitor" },
  // { href: "/ai-planner", label: "AI planner" },
  //href: "/franchise", label: "Franchise" },
  { href: "/contact", label: "Contact" },
];

const userName = "Ranjan Ojha";

export function Navbar() {
  const avatarInitial = userName.trim().charAt(0).toUpperCase();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!userMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [userMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-30  border-b border-[#e8edf2] bg-white shadow-[0_1px_3px_rgba(15,110,86,0.04)] backdrop-blur-xl">
      {/* full-width bar; content stretches edge to edge with generous gutters */}
      <div className="flex h-20 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-linear-to-br from-[#0f6e56] to-[#12876a] text-white shadow-sm shadow-[#0f6e56]/20">
            <Home className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-[20px] font-semibold tracking-tight text-[#0f6e56]">
              Grihabandhu
            </span>
            <span className="block text-xs text-[#718096]">Diarch Group</span>
          </span>
        </Link>

        {/* Primary nav — centered, grows to fill width */}
        <nav className="hidden flex-1 items-center justify-center gap-0.5 text-[16px] font-medium text-[#4a5568] xl:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-lg px-4 py-2.5 transition-colors duration-150 ${active
                    ? "text-[#0f6e56]"
                    : "hover:text-[#0f6e56]"
                  }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[#0f6e56]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            className="relative grid size-11 place-items-center rounded-lg border border-[#e2e8f0] bg-white text-[#4a5568] transition-colors hover:bg-[#f1f6f4] hover:text-[#0f6e56]"
            type="button"
            aria-label="Notifications"
          >
            <Bell className="size-5" />
            <span className="absolute right-[9px] top-[9px] size-2 rounded-full border-2 border-white bg-[#e53e3e]" />
          </button>

          
          <div className="relative hidden md:block" ref={userMenuRef}>
            <button
              type="button"
              onClick={() => setUserMenuOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={userMenuOpen}
              className="flex items-center gap-2 rounded-lg py-2 pl-2.5 pr-3.5 text-[13px] font-medium text-[#1a1a1a] transition-colors"
            >
              <span className="grid size-8 place-items-center rounded-full bg-linear-to-br from-[#0f6e56] to-[#12876a] text-xs font-semibold text-white">
                {avatarInitial}
              </span>
              <span className="max-w-[100px] truncate">{userName}</span>
              <ChevronDown
                className={`size-3.5 text-[#718096] transition-transform duration-150 ${userMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {userMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full z-40 mt-2 w-52 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.10)]"
              >
                <Link
                  href="/dashboard"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2.5 text-[13px] font-medium text-[#4a5568] transition-colors hover:bg-[#f3f4f6] hover:text-[#0f6e56]"
                >
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2.5 text-[13px] font-medium text-[#4a5568] transition-colors hover:bg-[#f3f4f6] hover:text-[#0f6e56]"
                >
                  <User className="size-4" />
                  Profile
                </Link>
                <div className="my-1 h-px bg-[#e8edf2]" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex w-full items-center gap-2.5 px-3 py-2.5 text-[13px] font-medium text-[#e53e3e] transition-colors hover:bg-[#fdf0f0]"
                >
                  <LogOut className="size-4" />
                  Sign out
                </button>
              </div>
            )}
          </div>
          <button
            className="grid size-11 place-items-center rounded-lg border border-[#e2e8f0] bg-white text-[#4a5568] transition-colors hover:bg-[#f1f6f4] xl:hidden"
            type="button"
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer — portaled to body so it escapes the header's
          backdrop-blur/stacking context and renders truly full-height */}
      {mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-100 xl:hidden ${mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
            aria-hidden={!mobileMenuOpen}
          >
            {/* Backdrop */}
            <div
              className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100" : "opacity-0"
                }`}
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Sliding panel */}
            <div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className={`absolute inset-y-0 right-0 flex h-full w-[82%] max-w-xs flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
              <div className="flex h-20 shrink-0 items-center justify-between border-b border-[#e8edf2] px-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-full bg-linear-to-br from-[#0f6e56] to-[#12876a] text-sm font-semibold text-white">
                    {avatarInitial}
                  </span>
                  <span className="truncate text-[15px] font-medium text-[#1a1a1a]">
                    {userName}
                  </span>
                </div>
                <button
                  className="grid size-10 place-items-center rounded-lg border border-[#e2e8f0] bg-white text-[#4a5568] transition-colors hover:bg-[#f1f6f4] hover:text-[#0f6e56]"
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="size-5" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-4">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-lg px-3.5 py-3 text-[15px] font-medium transition-colors ${active
                          ? "bg-[#e1f5ee] text-[#0f6e56]"
                          : "text-[#4a5568] hover:bg-[#f1f6f4] hover:text-[#0f6e56]"
                        }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <div className="my-2 h-px bg-[#e8edf2]" />

                <Link
                  href="/dashboard"
                  aria-current={isActive("/dashboard") ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3.5 py-3 text-[15px] font-medium transition-colors ${isActive("/dashboard")
                      ? "bg-[#e1f5ee] text-[#0f6e56]"
                      : "text-[#4a5568] hover:bg-[#f1f6f4] hover:text-[#0f6e56]"
                    }`}
                >
                  <LayoutDashboard className="size-5" />
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  aria-current={isActive("/profile") ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3.5 py-3 text-[15px] font-medium transition-colors ${isActive("/profile")
                      ? "bg-[#e1f5ee] text-[#0f6e56]"
                      : "text-[#4a5568] hover:bg-[#f1f6f4] hover:text-[#0f6e56]"
                    }`}
                >
                  <User className="size-5" />
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center gap-3 rounded-lg px-3.5 py-3 text-[15px] font-medium text-[#e53e3e] transition-colors hover:bg-[#fdf0f0]"
                >
                  <LogOut className="size-5" />
                  Sign out
                </button>
              </nav>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
