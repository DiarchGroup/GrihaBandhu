import { Suspense } from "react";
import { CameraMatrix } from "@/features/live-monitor/components/camera-matrix";
import { Bell, CloudSun, Calendar, ShieldCheck } from "lucide-react";

export default function LiveMonitorPage() {
  return (
    <div className="space-y-6 text-[#1A3C2B]">
      
      {/* HEADER COMMAND BAR */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#3A3A38]/10 pb-6">
        <div>
          <span className="font-satoshi text-[9px] font-bold text-[#ffe17c] bg-[#171e19] px-2.5 py-0.5 rounded uppercase tracking-widest">
            LIVE SITE MONITORING
          </span>
          <h1 className="mt-2 text-[48px] font-bold tracking-tight font-space leading-none text-[#171e19]">Live Monitor</h1>
          <p className="mt-2 text-sm text-[#171e19]/60 font-inter font-normal">
            Real-time site surveillance and activity tracking.
          </p>
        </div>

        {/* METADATA CORNER widgets */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase text-[#3A3A38]/80 font-bold">
          <div className="flex items-center gap-1.5 bg-[#171e19]/5 border border-[#3A3A38]/10 px-3 py-2 rounded-xl">
            <Calendar className="size-3.5 text-[#1A3C2B]" />
            <span>02 Jul 2026</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[#171e19]/5 border border-[#3A3A38]/10 px-3 py-2 rounded-xl">
            <CloudSun className="size-3.5 text-[#1A3C2B]" />
            <span>28°C · Ranchi</span>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 rounded-xl text-emerald-800">
            <ShieldCheck className="size-3.5 text-emerald-600 shrink-0" />
            <span>Operational</span>
          </div>
          <div className="relative grid size-9 place-items-center rounded-xl bg-white border border-[#3A3A38]/10 hover:bg-[#1A3C2B]/5 cursor-pointer transition-colors shadow-sm">
            <Bell className="size-4 text-[#1A3C2B]" />
            <span className="absolute top-1 right-1 size-2 bg-red-500 rounded-full animate-pulse border border-white" />
          </div>
        </div>
      </div>

      <Suspense fallback={<div className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted-foreground">Loading live camera matrix...</div>}>
        <CameraMatrix />
      </Suspense>
    </div>
  );
}
