import { PlannerShell } from "@/features/ai-planner/components/planner-shell";
import { Sparkles, Activity } from "lucide-react";

export default function AiPlannerPage() {
  return (
    <div className="space-y-8 font-sans pb-12 text-[#111111] animate-fadeIn">
      {/* Visual Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#E5E7EB] pb-6">
        <div>
          <span className="font-mono text-[9px] font-bold text-[#D6A34A] bg-[#D6A34A]/10 px-2.5 py-0.5 rounded-full border border-[#D6A34A]/20 uppercase tracking-widest">
            PORTAL INTERFACE PLANNER
          </span>
          <h1 className="mt-2 text-[48px] font-extrabold tracking-[-0.04em] text-[#111111] leading-none">
            AI Planner
          </h1>
          <p className="mt-2 text-base text-[#6B7280]">
            Convert your lifestyle preferences into a detailed buildable home concept.
          </p>
        </div>

        {/* Top-Right Badge Actions */}
        <div className="flex items-center gap-2.5 self-start lg:self-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#E5E7EB] bg-white text-[#111111] rounded-[16px] text-[10px] font-bold uppercase font-mono shadow-sm">
            <Activity className="size-3.5 text-[#D6A34A]" /> Progress
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#22C55E]/20 bg-[#22C55E]/10 text-[#22C55E] rounded-[16px] text-[10px] font-bold uppercase font-mono shadow-sm">
            <span className="size-1.5 bg-[#22C55E] rounded-full animate-pulse" /> Active
          </span>
        </div>
      </div>

      <PlannerShell />
    </div>
  );
}
