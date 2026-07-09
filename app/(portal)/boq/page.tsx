import { BoqPanel } from "@/features/boq-estimator/components/boq-panel";

export default function BoqPage() {
  return (
    <div className="space-y-8 font-sans pb-12 text-[#111111] animate-fadeIn">
      {/* HEADER COMMAND BAR */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#E5E7EB] pb-6">
        <div>
          <span className="font-mono text-[9px] font-bold text-[#D6A34A] bg-[#D6A34A]/10 px-2.5 py-0.5 rounded-full border border-[#D6A34A]/20 uppercase tracking-widest">
            PORTAL INTERFACE ESTIMATOR
          </span>
          <h1 className="mt-2 text-[48px] font-extrabold tracking-[-0.04em] text-[#111111] leading-none">BOQ Estimator</h1>
          <p className="mt-2 text-base text-[#6B7280]">
            Live estimates, custom allocations, and project tax reports based on active parameters.
          </p>
        </div>
        <div className="font-mono text-[10px] text-[#6B7280] uppercase tracking-wider font-bold">
          Last updated: Today // Ref: GRB-2026-0412
        </div>
      </div>
      <BoqPanel />
    </div>
  );
}
