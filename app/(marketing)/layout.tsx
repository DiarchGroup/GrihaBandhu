"use client";

import Link from "next/link";
import { ReactNode, useState } from "react";
import { Bell, ChevronDown, Home, Menu, Facebook, Instagram, Youtube, Linkedin, ShieldCheck, X } from "lucide-react";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-[#e8edf2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-[10px] bg-[#0f6e56] text-white">
              <Home className="size-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-[17px] font-semibold text-[#0f6e56]">Grihabandhu</span>
              <span className="block text-[10px] text-[#718096]">.com · Diarch Group</span>
            </span>
          </Link>

          <nav className="hidden flex-1 items-center gap-1 px-8 text-[13.5px] font-medium text-[#4a5568] xl:flex">
            <Link className="rounded-lg px-2.5 py-2 hover:bg-[#e1f5ee] hover:text-[#0f6e56]" href="/">
              Home
            </Link>
            <Link className="rounded-lg px-2.5 py-2 hover:bg-[#e1f5ee] hover:text-[#0f6e56]" href="/dashboard">
              Dashboard
            </Link>
            <Link className="rounded-lg px-2.5 py-2 hover:bg-[#e1f5ee] hover:text-[#0f6e56]" href="/designs">
              Designs
            </Link>
            <Link className="rounded-lg px-2.5 py-2 hover:bg-[#e1f5ee] hover:text-[#0f6e56]" href="/materials">
              Materials
            </Link>
            <Link className="rounded-lg px-2.5 py-2 hover:bg-[#e1f5ee] hover:text-[#0f6e56]" href="/payments">
              Payments
            </Link>
            <Link className="rounded-lg px-2.5 py-2 hover:bg-[#e1f5ee] hover:text-[#0f6e56]" href="/live-monitor">
              Live monitor
            </Link>
            <Link className="rounded-lg px-2.5 py-2 hover:bg-[#e1f5ee] hover:text-[#0f6e56]" href="/ai-planner">
              AI planner
            </Link>
            <Link className="rounded-lg px-2.5 py-2 hover:bg-[#e1f5ee] hover:text-[#0f6e56]" href="/franchise">
              Franchise
            </Link>
            <Link className="rounded-lg px-2.5 py-2 hover:bg-[#e1f5ee] hover:text-[#0f6e56]" href="/contact">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button className="relative grid size-9 place-items-center rounded-lg border border-[#e2e8f0] bg-white text-[#4a5568]" type="button" aria-label="Notifications">
              <Bell className="size-4" />
              <span className="absolute right-[7px] top-[7px] size-2 rounded-full border-2 border-white bg-[#e53e3e]" />
            </button>
            <Link className="hidden items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white py-1.5 pl-2 pr-3 text-sm font-medium text-[#1a1a1a] md:flex" href="/dashboard">
              <span className="grid size-7 place-items-center rounded-full bg-[#0f6e56] text-[11px] font-semibold text-white">RO</span>
              <span className="truncate max-w-[90px]">Ranjan Ojha</span>
              <ChevronDown className="size-3 text-[#718096]" />
            </Link>
            <button 
              className="grid size-9 place-items-center rounded-lg border border-[#e2e8f0] bg-white text-[#4a5568] xl:hidden" 
              type="button" 
              aria-label="Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#e8edf2] bg-white px-6 py-4 flex flex-col gap-2 xl:hidden">
            {[
              ["Home", "/"],
              ["Dashboard", "/dashboard"],
              ["Designs", "/designs"],
              ["Materials", "/materials"],
              ["Payments", "/payments"],
              ["Live monitor", "/live-monitor"],
              ["AI planner", "/ai-planner"],
              ["Franchise", "/franchise"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#4a5568] hover:bg-[#e1f5ee] hover:text-[#0f6e56]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <div className="flex-1">
        {children}
      </div>

      <footer className="bg-[#0d1b2a] text-white py-12 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-lg font-bold text-white mb-2">Grihabandhu.com</div>
              <div className="text-xs italic text-[#9fe1cb] mb-4">"From Empty Land to Happy Home — Everything in One Place."</div>
              <p className="text-xs leading-5 text-[#7a9eba] mb-4">
                India's first end-to-end home construction platform by Diarch Group. Connecting homeowners with architects, engineers, contractors, and finance — through one trusted digital interface with 24×7 live monitoring.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#5caa5a]/30 bg-[#0f6e56]/30 px-3.5 py-1 text-[11px] font-medium text-[#5dcaa5]">
                <ShieldCheck className="size-3.5" />
                RERA Registered · GRB-BIHAR-2026
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5dcaa5] mb-4">Platform</h4>
              <ul className="space-y-2 text-xs text-[#7a9eba]">
                <li><Link href="/ai-planner" className="hover:text-[#5dcaa5]">AI home planner</Link></li>
                <li><Link href="/dashboard" className="hover:text-[#5dcaa5]">Customer dashboard</Link></li>
                <li><Link href="/designs" className="hover:text-[#5dcaa5]">Design and drawings</Link></li>
                <li><Link href="/materials" className="hover:text-[#5dcaa5]">Material selection</Link></li>
                <li><Link href="/payments" className="hover:text-[#5dcaa5]">Payments and EMI</Link></li>
                <li><Link href="/live-monitor" className="hover:text-[#5dcaa5]">Live site cameras</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5dcaa5] mb-4">Company</h4>
              <ul className="space-y-2 text-xs text-[#7a9eba]">
                <li><Link href="/contact" className="hover:text-[#5dcaa5]">About Diarch Group</Link></li>
                <li><Link href="/franchise" className="hover:text-[#5dcaa5]">Franchise network</Link></li>
                <li><Link href="/contact" className="hover:text-[#5dcaa5]">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-[#5dcaa5]">Diarch News</Link></li>
                <li><Link href="/contact" className="hover:text-[#5dcaa5]">Contact us</Link></li>
                <li><Link href="/contact" className="hover:text-[#5dcaa5]">Press and media</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5dcaa5] mb-4">Legal & Follow</h4>
              <ul className="space-y-2 text-xs text-[#7a9eba] mb-5">
                <li><Link href="/contact" className="hover:text-[#5dcaa5]">Privacy policy</Link></li>
                <li><Link href="/contact" className="hover:text-[#5dcaa5]">Terms of service</Link></li>
                <li><Link href="/contact" className="hover:text-[#5dcaa5]">Refund policy</Link></li>
                <li><Link href="/contact" className="hover:text-[#5dcaa5]">RERA compliance</Link></li>
              </ul>
              <h5 className="text-[11px] font-semibold text-[#5dcaa5] mb-2 uppercase tracking-wide">Follow us</h5>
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
                      className="grid size-8 place-items-center rounded-lg bg-white/5 border border-white/10 text-[#7a9eba] hover:bg-[#1d9e75] hover:text-white transition-colors"
                      type="button"
                      title={label as string}
                    >
                      <IconComp className="size-4" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-x-6 gap-y-2 justify-between text-xs text-[#5a7a9a]">
            <div>© 2026 Grihabandhu.com · A Diarch Group Platform · Patna, Bihar, India · All rights reserved.</div>
            <div>CIN: U70109BR2026PTC123456 · GST: 10AAACD1234F1Z5 · RERA: GRB-BIHAR-2026</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
