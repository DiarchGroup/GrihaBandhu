import { PlannerShell } from "@/features/ai-planner/components/planner-shell";
import { Sparkles, Activity } from "lucide-react";

export default function AiPlannerPage() {
  return (
    <div className="space-y-6">
      {/* Visual Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-5">
        <div>
          <span className="bg-teal-50 border border-teal-100 px-3 py-1 rounded-full text-[9px] font-bold tracking-wider text-teal-700 uppercase font-mono">
            PORTAL.INTERFACE.PLANNER
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight font-space leading-tight text-gray-900 flex items-center gap-2">
            <Sparkles className="size-6 text-amber-500 fill-amber-500" /> AI Planner
          </h1>
          <p className="mt-1.5 text-xs text-gray-400 font-inter font-normal">
            Lifestyle preferences into a buildable home concept.
          </p>
        </div>

        {/* Top-Right Badge Actions */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-200 bg-white text-gray-700 rounded-xl text-[10px] font-bold uppercase font-inter shadow-sm">
            <Activity className="size-3.5 text-teal-600" /> Form Progress
          </span>
          <span className="inline-flex items-center gap-1.5 px-4 py-2 border border-emerald-100 bg-emerald-50 text-emerald-700 rounded-xl text-[10px] font-bold uppercase font-inter shadow-sm">
            <span className="size-1.5 bg-emerald-500 rounded-full animate-ping" /> Active
          </span>
        </div>
      </div>

      <PlannerShell />
    </div>
  );
}
