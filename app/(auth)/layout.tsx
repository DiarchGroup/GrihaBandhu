import { ReactNode } from "react";
import { Home } from "lucide-react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#F7F7F5] font-satoshi antialiased text-[#111111]">
      {/* Left Column: Premium Brand Showcase */}
      <div className="relative hidden w-1/2 flex-col justify-between bg-[#111111] p-12 text-[#D9D9D9] lg:flex overflow-hidden border-r border-white/5">
        {/* Soft decorative ambient glow */}
        <div className="absolute -top-40 -left-40 size-96 rounded-full bg-[#D6A34A]/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] size-96 rounded-full bg-[#D6A34A]/5 blur-3xl pointer-events-none" />
        
        {/* Architectural mesh overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* Brand Header */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="grid size-10 place-items-center rounded-xl bg-[#D6A34A] text-[#111111] shadow-lg">
            <Home className="size-5" />
          </div>
          <div>
            <h1 className="font-satoshi font-black text-lg uppercase tracking-tight text-white leading-tight">
              Grihabandhu<span className="text-[#D6A34A]">.</span>
            </h1>
            <p className="font-mono text-[8px] text-[#D6A34A] uppercase tracking-widest font-bold">
              CONSTRUCTION OPERATING SYSTEM
            </p>
          </div>
        </div>

        {/* Dynamic Telemetry / Selling Points */}
        <div className="my-auto space-y-8 relative z-10 max-w-md">
          <div className="space-y-3">
            <span className="font-satoshi text-[10px] font-bold uppercase tracking-widest text-[#D6A34A] bg-[#D6A34A]/10 px-3 py-1 rounded-full border border-[#D6A34A]/15">
              Premium Builder Access
            </span>
            <h2 className="text-[36px] font-black tracking-tight leading-tight text-white">
              Watch your dream home build itself.
            </h2>
            <p className="text-sm leading-relaxed text-white/50 font-medium">
              India's first completely transparent home construction ecosystem. Zero surprises, 100% engineering compliance.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-8 font-satoshi">
            <div className="space-y-1">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider">Live Sourcing</h4>
              <p className="text-[11px] text-white/40">Real-time camera access & drone audits 24x7</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider">Locked BOQ</h4>
              <p className="text-[11px] text-white/40">Zero rate escalations after contract signing</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider">AI Generation</h4>
              <p className="text-[11px] text-white/40">Turn room preferences into 3D concept plans</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider">Milestone Verification</h4>
              <p className="text-[11px] text-white/40">Pay only after physical engineer audit</p>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between text-[10px] font-mono text-white/30 uppercase tracking-widest relative z-10">
          <span>By Diarch Group</span>
          <span>© 2026 Grihabandhu</span>
        </div>
      </div>

      {/* Right Column: Dynamic Form Space */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-12 xl:px-24 bg-white">
        <div className="mx-auto w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
