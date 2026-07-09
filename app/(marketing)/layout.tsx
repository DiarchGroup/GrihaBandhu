"use client";

import Link from "next/link";
import { ReactNode, useState, useEffect } from "react";
import { Menu, Facebook, Instagram, Youtube, Linkedin, ShieldCheck, X, Search, Bell, ChevronDown, LogOut } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

const navLinks = [
  ["Features", "/#features"],
  ["Pricing", "/#pricing"],
  ["Franchise", "/#franchise"],
  ["Reviews", "/#testimonials"],
  ["Contact", "/#contact"],
];

export default function MarketingLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const router = useRouter();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("features");

  // Scroll listener to toggle navbar size and position dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-based active section tracking
  useEffect(() => {
    if (pathname !== "/") return;
    const sectionIds = ["features", "pricing", "franchise", "testimonials", "contact"];

    const getActiveSection = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    getActiveSection();
    window.addEventListener("scroll", getActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", getActiveSection);
  }, [pathname]);

  const { data: user, isLoading } = useQuery({
    queryKey: ["auth-me"],
    queryFn: async () => {
      const res = await fetch("/api/auth/me");
      if (!res.ok) return null;
      return res.json();
    },
    retry: false
  });

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.refresh();
      window.location.href = "/";
    } catch (e) {
      console.error("Logout error", e);
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffff] flex flex-col font-satoshi text-[#111111]">

      {/* Sticky Premium Floating Capsule Header */}
      <header className={`fixed left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-7xl border border-black/[0.06] bg-white/75 backdrop-blur-lg shadow-[0_8px_30px_rgba(0,0,0,0.05)] rounded-2xl flex items-center px-4 lg:px-6 transition-all duration-300 ${scrolled ? "top-2 h-[52px]" : "top-3.5 h-[60px]"
        }`}>
        <div className="w-full flex items-center justify-between h-full relative">

          {/* Logo on Left & Vertical Separator */}
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/" className="select-none hover:opacity-90 transition-opacity shrink-0">
              <img 
                src="/images/logo.png" 
                alt="Griha Bandhu" 
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? "h-8 xl:h-8.5" : "h-9.5 xl:h-10"
                }`} 
              />
            </Link>
            <span className="h-4 w-px bg-neutral-200 hidden lg:inline" />
          </div>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5 justify-center h-full mx-3 flex-1">
            {navLinks.map(([label, href]) => {
              const sectionId = href.replace("/#", "");
              const isActive =
                pathname === "/"
                  ? activeSection === sectionId
                  : pathname === href;
              return (
                <div key={label} className="relative flex items-center h-full shrink-0">
                  <Link
                    href={href}
                    className={`font-satoshi text-[9px] xl:text-[11px] font-bold transition-all uppercase tracking-[0.08em] py-1.5 ${isActive ? "text-[#111111]" : "text-[#5F6368] hover:text-[#111111]"
                      }`}
                  >
                    {label}
                  </Link>
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#111111] rounded-full animate-fadeIn" />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-3.5 shrink-0">

            {/* Search Toggle */}
            <div className="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-1.5 hover:bg-neutral-100/80 rounded-full transition-all text-[#6B7280] hover:text-[#111111] cursor-pointer"
                title="Search"
              >
                <Search className="size-4" />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-full mt-3 w-64 bg-white border border-[#EAEAEA] rounded-xl shadow-lg p-2 z-50 animate-fadeIn">
                  <input
                    type="text"
                    placeholder="Search GrihaBandhu..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-1.5 bg-neutral-50 text-xs rounded-lg border border-[#EAEAEA] focus:outline-none focus:border-neutral-400 font-sans"
                    autoFocus
                  />
                </div>
              )}
            </div>

            {/* Notifications Button */}
            <button
              className="p-1.5 hover:bg-neutral-100/80 rounded-full transition-all text-[#6B7280] hover:text-[#111111] relative cursor-pointer"
              title="Notifications"
            >
              <Bell className="size-4" />
              <span className="absolute top-1.5 right-1.5 size-1.5 bg-[#555555] rounded-full ring-1 ring-white" />
            </button>

            {/* Avatar Dropdown */}
            {isLoading ? (
              <span className="text-[10px] text-[#5F6368]/45 font-mono">...</span>
            ) : user ? (
              <div className="relative">
                <button
                  onClick={() => setAvatarMenuOpen(!avatarMenuOpen)}
                  className="flex items-center gap-1 hover:bg-neutral-100/80 p-1 rounded-xl transition-all cursor-pointer select-none"
                >
                  <div className="w-7 h-7 rounded-full bg-neutral-100 border border-neutral-200 text-[#111111] flex items-center justify-center text-xs font-bold font-mono">
                    {user.name.split(" ").map((n: string) => n[0]).join("")}
                  </div>
                  <span className="text-xs font-bold text-[#5F6368] hidden xl:inline-block">
                    {user.name.split(" ")[0]}
                  </span>
                  <ChevronDown className={`size-3 text-[#6B7280] transition-transform duration-200 ${avatarMenuOpen ? "rotate-180" : ""}`} />
                </button>

                {avatarMenuOpen && (
                  <div className="absolute right-0 top-full mt-3 w-60 bg-white border border-[#E5E7EB] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.10)] p-1.5 z-50 animate-fadeIn text-left">

                    {/* User identity block */}
                    <div className="flex items-center gap-3 px-3 py-3 mb-1">
                      <div className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center text-sm font-bold font-mono shrink-0 shadow-sm">
                        {user.name.split(" ").map((n: string) => n[0]).join("")}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-bold text-[#111111] truncate leading-tight">{user.name}</p>
                        <p className="text-[10px] text-[#6B7280] font-medium mt-0.5 truncate">{user.email ?? "Project Owner"}</p>
                      </div>
                    </div>

                    <div className="h-px bg-[#E5E7EB] mx-1 mb-1" />

                    {/* Nav links */}
                    <Link
                      href="/dashboard"
                      onClick={() => setAvatarMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2.5 text-[12px] font-semibold text-[#111111] hover:bg-[#FAFAF8] rounded-xl transition-colors group"
                    >
                      <span className="w-6 h-6 rounded-lg bg-[#F4F4F4] flex items-center justify-center text-[11px] group-hover:bg-[#111111] group-hover:text-white transition-colors">⌂</span>
                      Dashboard
                    </Link>

                    <div className="h-px bg-[#E5E7EB] mx-1 my-1" />

                    {/* Logout */}
                    <button
                      onClick={() => {
                        setAvatarMenuOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left flex items-center gap-2.5 px-3 py-1.5 text-[11px] font-semibold text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                    >
                      <LogOut className="size-3.5 shrink-0" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : null}

            {/* Logged Out Actions */}
            {!isLoading && !user && (
              <>
                <Link
                  href="/login"
                  className="font-satoshi text-xs font-bold text-[#5F6368] hover:text-[#111111] transition-colors uppercase tracking-[0.06em] hidden sm:inline-block"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="font-satoshi text-xs font-bold bg-[#111111] hover:bg-neutral-800 text-[#ffffff] px-4 py-2 rounded-xl transition-all duration-200 shadow-sm uppercase tracking-[0.06em] shrink-0"
                  style={{ color: '#ffffff' }}
                >
                  Start Building
                </Link>
              </>
            )}

          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex justify-end">
            <button
              className="grid size-10 place-items-center border border-[#EAEAEA] bg-transparent text-[#111111] hover:bg-[#111111]/5 transition-colors rounded-md"
              type="button"
              aria-label="Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className={`absolute inset-x-0 border border-black/[0.06] bg-white px-6 py-6 flex flex-col gap-5 shadow-xl lg:hidden rounded-2xl animate-fadeIn z-50 transition-all duration-300 ${scrolled ? "top-[60px]" : "top-[68px]"
            }`}>
            {/* Profile Section on Top */}
            {user && (
              <div className="flex items-center gap-3 border-b border-[#EAEAEA] pb-4">
                <div className="w-10 h-10 rounded-full bg-neutral-100 border border-neutral-200 text-[#111111] flex items-center justify-center text-sm font-bold font-mono">
                  {user.name.split(" ").map((n: string) => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#111111] truncate">{user.name}</div>
                  <div className="text-[10px] text-neutral-400 font-mono tracking-wider">PROJECT OWNER</div>
                </div>
              </div>
            )}

            {/* Mobile Search & Notifications Banner */}
            <div className="flex flex-col gap-3.5">
              <div className="relative w-full">
                <div className="flex items-center gap-2 px-3 py-2 bg-neutral-50 rounded-xl border border-neutral-100">
                  <Search className="size-4 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Search GrihaBandhu..."
                    className="bg-transparent text-xs w-full focus:outline-none font-sans text-[#111111]"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between px-3 py-2 bg-neutral-50 rounded-xl border border-neutral-100">
                <div className="flex items-center gap-2">
                  <Bell className="size-4 text-[#6B7280]" />
                  <span className="text-xs font-bold text-[#5F6368]">Notifications</span>
                </div>
                <span className="size-2 bg-[#555555] rounded-full" />
              </div>
            </div>

            <hr className="border-[#EAEAEA]" />

            {/* Links with Chevron */}
            <div className="flex flex-col gap-4">
              {navLinks.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="font-satoshi text-sm font-bold uppercase tracking-wider text-[#5F6368] hover:text-[#111111] transition-colors py-1 flex items-center justify-between"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{label}</span>
                  <ChevronDown className="size-4 -rotate-90 text-neutral-300" />
                </Link>
              ))}
            </div>

            <hr className="border-[#EAEAEA]" />

            {/* Action Buttons at Bottom */}
            <div className="flex flex-col gap-3">
              {isLoading ? (
                <span className="text-xs text-[#5F6368]/45 text-center font-mono">Loading...</span>
              ) : user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="font-satoshi text-xs font-bold uppercase tracking-wider text-center py-3.5 text-[#5F6368] hover:text-[#111111] border border-neutral-200 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-all"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="font-satoshi text-xs font-bold uppercase tracking-wider bg-[#111111] hover:bg-neutral-800 text-[#ffffff] text-center py-3.5 rounded-xl transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
                    style={{ color: '#ffffff' }}
                  >
                    <LogOut className="size-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="font-satoshi text-xs font-bold uppercase tracking-wider text-center py-3 text-[#5F6368] hover:text-[#111111] border border-neutral-200 rounded-xl bg-neutral-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="font-satoshi text-xs font-bold uppercase tracking-wider bg-[#111111] hover:bg-neutral-800 text-[#ffffff] text-center py-3.5 rounded-xl transition-all shadow-sm"
                    style={{ color: '#ffffff' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Start Building
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <div className="flex-1">
        {children}
      </div>

      {/* Technical minimal footer */}
      <footer className="bg-[#2E2E2E] text-[#D9D9D9] py-16 border-t border-white/10 font-satoshi">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="font-satoshi text-2xl font-black uppercase tracking-tight text-white mb-2">
                Grihabandhu<span className="text-[#D6A34A]">.</span>com
              </div>
              <div className="font-satoshi text-xs uppercase tracking-widest text-[#D6A34A] mb-4">"From Empty Land to Happy Home"</div>
              <p className="text-sm leading-relaxed text-[#D9D9D9]/70 mb-6 font-satoshi">
                India's first end-to-end home construction platform by Diarch Group. Connecting homeowners with architects, engineers, contractors, and finance — through one trusted digital interface with 24×7 live monitoring.
              </p>
              <div className="inline-flex items-center gap-2 rounded-none border border-[#D6A34A]/20 bg-[#D6A34A]/5 px-3 py-1.5 text-xs uppercase tracking-widest text-[#D6A34A]">
                <ShieldCheck className="size-4 text-[#D6A34A]" />
                RERA Registered · GRB-BIHAR-2026
              </div>
            </div>

            <div>
              <h4 className="font-satoshi font-black text-lg uppercase tracking-wider text-white mb-4">01. Platform</h4>
              <ul className="space-y-2 text-sm text-[#D9D9D9]/70">
                <li><Link href="/ai-planner" className="hover:text-[#D6A34A] transition-colors">AI home planner</Link></li>
                <li><Link href="/dashboard" className="hover:text-[#D6A34A] transition-colors">Customer dashboard</Link></li>
                <li><Link href="/designs" className="hover:text-[#D6A34A] transition-colors">Design and drawings</Link></li>
                <li><Link href="/materials" className="hover:text-[#D6A34A] transition-colors">Material selection</Link></li>
                <li><Link href="/payments" className="hover:text-[#D6A34A] transition-colors">Payments and EMI</Link></li>
                <li><Link href="/live-monitor" className="hover:text-[#D6A34A] transition-colors">Live site cameras</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-satoshi font-black text-lg uppercase tracking-wider text-white mb-4">02. Company</h4>
              <ul className="space-y-2 text-sm text-[#D9D9D9]/70">
                <li><Link href="/contact" className="hover:text-[#D6A34A] transition-colors">About Diarch Group</Link></li>
                <li><Link href="/#franchise" className="hover:text-[#D6A34A] transition-colors">Franchise network</Link></li>
                <li><Link href="/contact" className="hover:text-[#D6A34A] transition-colors">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-[#D6A34A] transition-colors">Diarch News</Link></li>
                <li><Link href="/#contact" className="hover:text-[#D6A34A] transition-colors">Contact us</Link></li>
                <li><Link href="/contact" className="hover:text-[#D6A34A] transition-colors">Press and media</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-satoshi font-black text-lg uppercase tracking-wider text-white mb-4">03. Legal & Follow</h4>
              <ul className="space-y-2 text-sm text-[#D9D9D9]/70 mb-5">
                <li><Link href="/contact" className="hover:text-[#D6A34A] transition-colors">Privacy policy</Link></li>
                <li><Link href="/contact" className="hover:text-[#D6A34A] transition-colors">Terms of service</Link></li>
                <li><Link href="/contact" className="hover:text-[#D6A34A] transition-colors">Refund policy</Link></li>
                <li><Link href="/contact" className="hover:text-[#D6A34A] transition-colors">RERA compliance</Link></li>
              </ul>
              <h5 className="font-satoshi font-bold text-xs text-white/50 mb-2 uppercase tracking-widest">Connect Network</h5>
              <div className="flex gap-2">
                {[
                  [Facebook, "Facebook"],
                  [Instagram, "Instagram"],
                  [Youtube, "YouTube"],
                  [Linkedin, "LinkedIn"],
                ].map(([Icon, label], index) => {
                  const IconComp = Icon as typeof Facebook;
                  return (
                    <button
                      key={index}
                      className="grid size-9 place-items-center rounded-none bg-white/5 border border-white/10 text-[#D9D9D9]/70 hover:bg-[#D6A34A] hover:text-[#111111] transition-colors"
                      type="button"
                      title={label as string}
                    >
                      <IconComp className="size-4.5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 justify-between text-xs text-[#D9D9D9]/40">
            <div>© 2026 Grihabandhu.com · A Diarch Group Platform · Patna, Bihar, India · All rights reserved.</div>
            <div>CIN: U70109BR2026PTC123456 · GST: 10AAACD1234F1Z5 · RERA: GRB-BIHAR-2026</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
