import { Suspense } from "react";
import { CameraMatrix } from "@/features/live-monitor/components/camera-matrix";
import { CloudSun, Calendar, ShieldCheck } from "lucide-react";

export default function LiveMonitorPage() {
  return (
    <div className="space-y-8 font-sans pb-12 text-[#111111] animate-fadeIn">
      {/* HEADER COMMAND BAR */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#E5E7EB] pb-6">
        <div>
          <span className="font-mono text-[9px] font-bold text-[#D6A34A] bg-[#D6A34A]/10 px-2.5 py-0.5 rounded-full border border-[#D6A34A]/20 uppercase tracking-widest">
            LIVE SITE SURVEILLANCE
          </span>
          <h1 className="mt-2 text-[48px] font-extrabold tracking-[-0.04em] text-[#111111] leading-none">Live Monitor</h1>
          <p className="mt-2 text-base text-[#6B7280]">
            Real-time site telemetry, surveillance streams, and progress tracking.
          </p>
        </div>

        {/* METADATA CORNER widgets */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase text-[#6B7280] font-bold">
          <div className="flex items-center gap-1.5 bg-[#FAFAF8] border border-[#E5E7EB] px-3.5 py-2.5 rounded-[16px] shadow-sm">
            <Calendar className="size-3.5 text-[#D6A34A]" />
            <span>02 Jul 2026</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[#FAFAF8] border border-[#E5E7EB] px-3.5 py-2.5 rounded-[16px] shadow-sm">
            <CloudSun className="size-3.5 text-[#D6A34A]" />
            <span>28°C · Ranchi</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[#22C55E]/10 border border-[#22C55E]/20 px-3.5 py-2.5 rounded-[16px] text-[#22C55E] shadow-sm">
            <ShieldCheck className="size-3.5 text-[#22C55E] shrink-0" />
            <span>Operational</span>
          </div>
        </div>
      </div>

      <Suspense fallback={
        <div className="flex h-[40vh] items-center justify-center text-xs uppercase tracking-widest text-[#6B7280]">
          <span>Syncing surveillance feeds...</span>
        </div>
      }>
        <CameraMatrix />
      </Suspense>
    </div>
  );
}
