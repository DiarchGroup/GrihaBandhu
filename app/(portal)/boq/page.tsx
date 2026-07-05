import { BoqPanel } from "@/features/boq-estimator/components/boq-panel";

export default function BoqPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <span className="font-satoshi text-[9px] font-bold text-[#ffe17c] bg-[#171e19] px-2 py-0.5 rounded uppercase tracking-widest">
            PORTAL.INTERFACE.ESTIMATOR
          </span>
          <h1 className="mt-2 text-[48px] font-bold tracking-tight font-space leading-tight text-[#171e19]">BOQ Estimator</h1>
          <p className="mt-1.5 text-xs text-[#171e19]/60 font-inter font-normal">
            Live estimate based on current material selection
          </p>
        </div>
        <div className="text-left md:text-right font-mono text-[10px] text-[#171e19]/50 uppercase tracking-wider">
          Last updated: Today, 10:38 AM // Ref: GRB-2026-0412
        </div>
      </div>
      <BoqPanel />
    </div>
  );
}
