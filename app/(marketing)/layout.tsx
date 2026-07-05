"use client";

import Link from "next/link";
import { ReactNode, useState } from "react";
import { Menu, Facebook, Instagram, Youtube, Linkedin, ShieldCheck, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

const navLinks = [
  ["Features", "/#features"],
  ["Compare", "/#contrast"],
  ["How It Works", "/#how-it-works"],
  ["Reviews", "/#testimonials"],
  ["Franchise", "/franchise"],
  ["Contact", "/contact"],
];

export default function MarketingLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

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
    <div className="min-h-screen bg-[#ffffff] flex flex-col font-satoshi text-[#171e19]">
      {/* Brutalist Navigation Header */}
      <header className="fixed inset-x-0 top-0 z-50 h-20 border-b border-[#171e19]/10 bg-white/90 backdrop-blur-md flex items-center">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6">
          {/* Logo on Left */}
          <Link href="/" className="font-anton text-3xl uppercase tracking-normal text-[#171e19] select-none">
            GRIHABANDHU<span className="text-[#ffe17c]">.</span>
          </Link>

          {/* Center Nav Links */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map(([label, href]) => (
              <Link 
                key={label} 
                className="font-satoshi text-sm font-medium text-[#171e19]/70 hover:text-[#171e19] transition-colors"
                href={href}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden items-center gap-6 lg:flex">
            {isLoading ? (
              <span className="text-xs text-[#171e19]/45 font-mono">Checking session...</span>
            ) : user ? (
              <div className="flex items-center gap-6">
                <span className="text-xs font-semibold text-[#171e19]/70 font-mono">
                  Hi, {user.name.split(" ")[0]}
                </span>
                <Link 
                  href="/dashboard" 
                  className="font-satoshi text-sm font-medium text-[#171e19]/80 hover:text-[#171e19] transition-colors"
                >
                  Dashboard
                </Link>
                <button 
                  onClick={handleLogout}
                  className="font-satoshi text-sm font-medium bg-[#171e19] text-[#ffffff] px-6 py-2.5 rounded-full hover:bg-[#ffe17c] hover:text-[#171e19] transition-colors duration-300 cursor-pointer"
                  style={{ color: '#ffffff' }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link 
                  href="/login" 
                  className="font-satoshi text-sm font-medium text-[#171e19]/80 hover:text-[#171e19] transition-colors"
                >
                  Login
                </Link>
                <Link 
                  href="/signup" 
                  className="font-satoshi text-sm font-medium bg-[#171e19] text-[#ffffff] px-6 py-2.5 rounded-full hover:bg-[#ffe17c] hover:text-[#171e19] transition-colors duration-300"
                  style={{ color: '#ffffff' }}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="grid size-10 place-items-center border border-[#171e19]/10 bg-transparent text-[#171e19] hover:bg-[#171e19]/5 transition-colors lg:hidden rounded-md" 
            type="button" 
            aria-label="Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="absolute top-20 inset-x-0 border-b border-[#171e19]/10 bg-white px-6 py-6 flex flex-col gap-4 shadow-lg lg:hidden">
            {navLinks.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="font-satoshi text-base font-semibold text-[#171e19]/80 hover:text-[#171e19]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <hr className="border-[#171e19]/10 my-2" />
            <div className="flex flex-col gap-3">
              {isLoading ? (
                <span className="text-xs text-[#171e19]/45 text-center font-mono">Checking session...</span>
              ) : user ? (
                <>
                  <div className="text-xs font-semibold text-[#171e19]/70 text-center font-mono">
                    Hi, {user.name}
                  </div>
                  <Link
                    href="/dashboard"
                    className="font-satoshi text-base font-semibold text-[#171e19]/80 text-center py-2 hover:text-[#171e19]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="font-satoshi text-base font-semibold bg-[#171e19] text-[#ffffff] text-center py-3 rounded-full hover:bg-[#ffe17c] hover:text-[#171e19] transition-colors cursor-pointer"
                    style={{ color: '#ffffff' }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="font-satoshi text-base font-semibold text-[#171e19]/80 text-center py-2 hover:text-[#171e19]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="font-satoshi text-base font-semibold bg-[#171e19] text-[#ffffff] text-center py-3 rounded-full hover:bg-[#ffe17c] hover:text-[#171e19] transition-colors"
                    style={{ color: '#ffffff' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Get Started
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
      <footer className="bg-[#171e19] text-[#b7c6c2] py-16 border-t border-[#b7c6c2]/10 font-satoshi">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="font-anton text-2xl font-bold uppercase tracking-tight text-white mb-2">
                Grihabandhu<span className="text-[#ffe17c]">.</span>com
              </div>
              <div className="font-satoshi text-xs uppercase tracking-widest text-[#ffe17c] mb-4">"From Empty Land to Happy Home"</div>
              <p className="text-sm leading-relaxed text-[#b7c6c2]/70 mb-6 font-satoshi">
                India's first end-to-end home construction platform by Diarch Group. Connecting homeowners with architects, engineers, contractors, and finance — through one trusted digital interface with 24×7 live monitoring.
              </p>
              <div className="inline-flex items-center gap-2 rounded-none border border-[#ffe17c]/20 bg-[#ffe17c]/5 px-3 py-1.5 text-xs uppercase tracking-widest text-[#ffe17c]">
                <ShieldCheck className="size-4 text-[#ffe17c]" />
                RERA Registered · GRB-BIHAR-2026
              </div>
            </div>

            <div>
              <h4 className="font-anton text-lg uppercase tracking-wider text-white mb-4">01. Platform</h4>
              <ul className="space-y-2 text-sm text-[#b7c6c2]/70">
                <li><Link href="/ai-planner" className="hover:text-white transition-colors">AI home planner</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Customer dashboard</Link></li>
                <li><Link href="/designs" className="hover:text-white transition-colors">Design and drawings</Link></li>
                <li><Link href="/materials" className="hover:text-white transition-colors">Material selection</Link></li>
                <li><Link href="/payments" className="hover:text-white transition-colors">Payments and EMI</Link></li>
                <li><Link href="/live-monitor" className="hover:text-white transition-colors">Live site cameras</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-anton text-lg uppercase tracking-wider text-white mb-4">02. Company</h4>
              <ul className="space-y-2 text-sm text-[#b7c6c2]/70">
                <li><Link href="/contact" className="hover:text-white transition-colors">About Diarch Group</Link></li>
                <li><Link href="/franchise" className="hover:text-white transition-colors">Franchise network</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Diarch News</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact us</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Press and media</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-anton text-lg uppercase tracking-wider text-white mb-4">03. Legal & Follow</h4>
              <ul className="space-y-2 text-sm text-[#b7c6c2]/70 mb-5">
                <li><Link href="/contact" className="hover:text-white transition-colors">Privacy policy</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Terms of service</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Refund policy</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">RERA compliance</Link></li>
              </ul>
              <h5 className="font-anton text-xs font-semibold text-white/50 mb-2 uppercase tracking-widest">Connect Network</h5>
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
                      className="grid size-9 place-items-center rounded-none bg-white/5 border border-white/10 text-[#b7c6c2]/70 hover:bg-[#ffe17c] hover:text-[#171e19] transition-colors"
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

          <div className="mt-12 pt-6 border-t border-[#b7c6c2]/10 flex flex-wrap gap-x-6 gap-y-2 justify-between text-xs text-[#b7c6c2]/40">
            <div>© 2026 Grihabandhu.com · A Diarch Group Platform · Patna, Bihar, India · All rights reserved.</div>
            <div>CIN: U70109BR2026PTC123456 · GST: 10AAACD1234F1Z5 · RERA: GRB-BIHAR-2026</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
