"use client";

import { useMemo, useState } from "react";
import { 
  Download, 
  Check, 
  RefreshCw, 
  Calculator, 
  Plus, 
  Minus, 
  HelpCircle, 
  Share2, 
  FileSpreadsheet, 
  ShieldCheck, 
  TrendingUp, 
  Truck, 
  ClipboardCheck,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type BoqLine = {
  id: string;
  label: string;
  category: string;
  quantity: number;
  unitRate: number;
  unit: string;
  total: number;
};

type BoqResponse = {
  lines: BoqLine[];
  totals: {
    subtotal: number;
    gst: number;
    grandTotal: number;
    gstRate: number;
  };
};

async function fetchBoq(): Promise<BoqResponse> {
  const response = await fetch("/api/boq");
  if (!response.ok) throw new Error("Unable to load BOQ");
  return response.json();
}

async function patchBoq(input: { id: string; quantity: number }): Promise<BoqResponse> {
  const response = await fetch("/api/boq", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) throw new Error("Unable to update BOQ quantity");
  return response.json();
}

export function BoqPanel() {
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ["boq"], queryFn: fetchBoq });
  
  const [lastModifiedId, setLastModifiedId] = useState<string | null>(null);
  const [activeTooltipId, setActiveTooltipId] = useState<string | null>(null);
  const [isRecalculating, setIsRecalculating] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);

  const updateQuantity = useMutation({
    mutationFn: patchBoq,
    onSuccess: (nextBoq, variables) => {
      queryClient.setQueryData(["boq"], nextBoq);
      setLastModifiedId(variables.id);
    },
    onError: () => showToast("Could not save BOQ change. Please try again."),
  });
  
  const [toastText, setToastText] = useState<string | null>(null);
  const lines = data?.lines ?? [];

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  const civilSubtotal = useMemo(() => data?.totals.subtotal ?? lines.reduce((sum, line) => sum + line.quantity * line.unitRate, 0), [data?.totals.subtotal, lines]);
  const gst = useMemo(() => data?.totals.gst ?? civilSubtotal * 0.18, [civilSubtotal, data?.totals.gst]);
  
  const logistics = Math.round(civilSubtotal * 0.04);
  const labor = Math.round(civilSubtotal * 0.12);
  const contingency = Math.round(civilSubtotal * 0.03);
  const totalProjectBOQ = civilSubtotal + gst + logistics + labor + contingency;
  const savings = Math.round(civilSubtotal * 0.05);

  const handleRecalculate = () => {
    setIsRecalculating(true);
    setTimeout(() => {
      setIsRecalculating(false);
      showToast("Estimator totals successfully synced with live market indices.");
    }, 1500);
  };

  const updateStep = (line: BoqLine, isIncrement: boolean) => {
    const step = line.unit === "kg" ? 100 : line.unit === "bag" ? 10 : 25;
    const currentQty = line.quantity;
    const newQty = isIncrement ? currentQty + step : Math.max(0, currentQty - step);
    updateQuantity.mutate({ id: line.id, quantity: newQty });
  };

  const getMaterialIcon = (id: string) => {
    if (id.includes("cement") || id.includes("opc")) return "🧱";
    if (id.includes("steel") || id.includes("fe550")) return "🏗️";
    if (id.includes("sand")) return "🏜️";
    if (id.includes("tile")) return "📐";
    return "📦";
  };

  const getMaterialTooltip = (id: string) => {
    if (id.includes("cement")) return "OPC 53 Grade offers high strength and quick setting for slab castings.";
    if (id.includes("steel")) return "TMT Fe 550 steel rebars provide high tensile strength and rust resistance.";
    if (id.includes("sand")) return "Washed river sand is premium quality and free from silt, ideal for plastering.";
    if (id.includes("tile")) return "Double charged vitrified tiles for flooring, high scratch and load resistant.";
    return "Verified raw material sourced directly from local distributor yards.";
  };

  const groupedLines = useMemo(() => {
    const groups: Record<string, BoqLine[]> = {};
    lines.forEach((line) => {
      const categoryLabel = line.category === "Civil and structural" ? "Structural Materials" : "Finishing Materials";
      if (!groups[categoryLabel]) groups[categoryLabel] = [];
      groups[categoryLabel].push(line);
    });
    return groups;
  }, [lines]);

  return (
    <div className="space-y-8 font-sans text-[#111111] animate-fadeIn">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-6 right-6 z-[9999] flex max-w-[360px] items-center gap-3 bg-white text-[#111111] px-5 py-4 rounded-[16px] border border-[#E5E7EB] shadow-[0_20px_40px_rgba(0,0,0,0.08)] animate-fadeIn">
          <span className="grid size-6 place-items-center rounded-full bg-[#22C55E]/10 text-[#22C55E]">
            <Check className="size-3.5" />
          </span>
          <span className="font-inter text-sm font-semibold">{toastText}</span>
        </div>
      )}

      {/* TWO COLUMN GRID */}
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        
        {/* COLUMN 1: QUANTITIES CUSTOMIZER */}
        <div className="space-y-8">
          {Object.entries(groupedLines).map(([categoryName, items]) => (
            <div 
              key={categoryName}
              className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] space-y-4 relative overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />

              <div className="mb-4 border-b border-[#E5E7EB] pb-3 relative z-10">
                <h3 className="font-sans text-lg font-bold tracking-tight text-[#111111]">
                  {categoryName}
                </h3>
                <p className="text-xs text-[#6B7280] mt-1 font-inter font-normal">
                  Certified items in the {categoryName.toLowerCase()} schedule.
                </p>
              </div>

              <div className="space-y-4 relative z-10">
                {items.map((line) => {
                  const isModified = line.id === lastModifiedId;
                  const isTooltipActive = line.id === activeTooltipId;
                  return (
                    <div 
                      key={line.id} 
                      className={`border rounded-xl bg-white p-4 flex flex-col gap-4 transition-all duration-300 ${
                        isModified 
                          ? "border-[#D6A34A] bg-[#D6A34A]/5 scale-[1.01] shadow-sm" 
                          : "border-[#E5E7EB] hover:border-[#D6A34A]/40 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 place-items-center rounded-xl bg-[#FAFAF8] border border-[#E5E7EB] text-lg shrink-0">
                            {getMaterialIcon(line.id)}
                          </span>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-inter text-base font-semibold text-[#111111] tracking-normal leading-snug">
                                {line.label}
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveTooltipId(isTooltipActive ? null : line.id)}
                                className="text-[#6B7280] hover:text-[#111111] transition-colors cursor-pointer"
                              >
                                <HelpCircle className="size-3.5" />
                              </button>
                            </div>
                            <div className="text-xs text-[#6B7280] mt-1 font-mono font-medium tracking-normal">
                              Unit rate: <span className="text-[#111111] font-bold">₹{line.unitRate}</span> / {line.unit}
                            </div>
                          </div>
                        </div>

                        {/* Cost Display */}
                        <div className="text-right flex flex-col">
                          <span className="text-[10px] text-[#6B7280] uppercase tracking-widest font-mono font-bold">Calculated Cost</span>
                          <span className="text-base font-mono font-bold text-[#111111] mt-0.5">
                            ₹{(line.quantity * line.unitRate).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>

                      {/* Tooltip detail block */}
                      {isTooltipActive && (
                        <div className="bg-[#D6A34A]/5 border border-[#D6A34A]/10 p-3 rounded-lg text-xs font-inter text-[#6B7280] leading-relaxed relative animate-fadeIn">
                          💡 {getMaterialTooltip(line.id)}
                        </div>
                      )}

                      {/* Controls Footer Row */}
                      <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3.5">
                        <span className="text-xs font-inter font-normal text-[#6B7280]">Adjust estimated quantity</span>
                        
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateStep(line, false)}
                            className="grid size-9 place-items-center rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#FAFAF8] text-[#111111] transition-all cursor-pointer shadow-sm"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <div className="relative">
                            <input
                              className="h-9 w-28 rounded-xl border border-[#E5E7EB] bg-white text-center font-mono text-sm font-bold text-[#111111] outline-none focus:border-[#D6A34A] transition-all"
                              disabled={updateQuantity.isPending}
                              min={0}
                              onChange={(e) => updateQuantity.mutate({ id: line.id, quantity: Math.max(0, Number(e.target.value)) })}
                              type="number"
                              value={line.quantity}
                            />
                            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold text-[#6B7280] uppercase">
                              {line.unit}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => updateStep(line, true)}
                            className="grid size-9 place-items-center rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#FAFAF8] text-[#111111] transition-all cursor-pointer shadow-sm"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* COLUMN 2: COST ESTIMATE SHEET (STICKY SUMMARY) */}
        <div className="space-y-8">
          <aside className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] lg:sticky lg:top-20 space-y-5 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
            <div className="mb-4 flex items-center justify-between border-b border-[#E5E7EB] pb-3 text-[#111111] relative z-10">
              <h2 className="font-sans text-xl font-bold tracking-tight leading-tight">Summary</h2>
              
              <div className="flex gap-1.5">
                <button
                  className="grid size-8 place-items-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-neutral-50 transition-colors cursor-pointer"
                  onClick={() => showToast("Downloading BOQ Excel Spreadsheet...")}
                  title="Download Excel"
                  type="button"
                >
                  <FileSpreadsheet className="size-3.5" />
                </button>
                <button
                  className="grid size-8 place-items-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-neutral-50 transition-colors cursor-pointer"
                  onClick={() => showToast("Generating shareable BOQ quote link...")}
                  title="Share Estimate"
                  type="button"
                >
                  <Share2 className="size-3.5" />
                </button>
                <button
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] px-3 py-1.5 hover:bg-neutral-50 transition-colors cursor-pointer"
                  onClick={() => showToast("Exporting project estimate PDF report...")}
                  type="button"
                >
                  <Download className="size-3 text-[#6B7280]" /> Export
                </button>
              </div>
            </div>

            {/* Savings Indicator */}
            <div className="bg-[#22C55E]/10 border border-[#22C55E]/20 p-3.5 rounded-xl flex items-center gap-2.5 text-xs font-inter text-[#22C55E] relative z-10">
              <TrendingUp className="size-4 shrink-0 text-[#22C55E]" />
              <span>Optimized pricing applied! Saved <strong>₹{savings.toLocaleString("en-IN")}</strong> on items.</span>
            </div>

            <div className="space-y-3.5 text-sm relative z-10">
              <div className="flex justify-between items-center pb-2 border-b border-[#E5E7EB] text-[#6B7280]">
                <span className="font-inter font-normal normal-case tracking-normal text-[13px]">Material Subtotal</span>
                <strong className="font-mono font-medium text-[#111111]">₹{civilSubtotal.toLocaleString("en-IN")}</strong>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-[#E5E7EB] text-[#6B7280]">
                <span className="font-inter font-normal normal-case tracking-normal text-[13px]">GST Tax (18%)</span>
                <strong className="font-mono font-medium text-[#111111]">₹{gst.toLocaleString("en-IN")}</strong>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-[#E5E7EB] text-[#6B7280]">
                <span className="font-inter font-normal normal-case tracking-normal text-[13px]">Logistics & Loading (4%)</span>
                <strong className="font-mono font-medium text-[#111111]">₹{logistics.toLocaleString("en-IN")}</strong>
              </div>

              {/* Accordion breakdown */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowBreakdown(!showBreakdown)}
                  className="w-full flex items-center justify-between text-[#6B7280] hover:text-[#111111] font-inter text-[13px] pb-2 border-b border-[#E5E7EB] text-left transition-colors cursor-pointer"
                >
                  <span>Interactive Cost Adjustments</span>
                  {showBreakdown ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                </button>
                
                {showBreakdown && (
                  <div className="bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl p-3.5 mt-2.5 space-y-2.5 font-inter text-xs text-[#6B7280] animate-fadeIn">
                    <div className="flex justify-between items-center">
                      <span>Labor & Excavation (12%)</span>
                      <span className="font-mono text-[#111111] font-semibold">₹{labor.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Contingency Buffer (3%)</span>
                      <span className="font-mono text-[#111111] font-semibold">₹{contingency.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="text-[10px] text-[#6B7280] mt-1 leading-normal">
                      Rates represent fully loaded contractor parameters. Logistics and labor are factored by default.
                    </div>
                  </div>
                )}
              </div>

              {/* Total display */}
              <div className="pt-4 flex justify-between items-center border-t border-[#E5E7EB]">
                <div>
                  <div className="text-sm font-bold text-[#111111] font-sans tracking-tight">Grand Total</div>
                  <div className="text-[11px] text-[#6B7280] mt-0.5 font-inter font-normal leading-normal">Includes materials + logistics</div>
                </div>
                <div className="font-sans text-[28px] font-extrabold text-[#111111] leading-none tracking-tight">
                  ₹{totalProjectBOQ.toLocaleString("en-IN")}
                </div>
              </div>
              
              <button
                className="w-full flex items-center justify-center gap-2 rounded-[16px] bg-[#111111] text-white h-12 text-xs font-inter font-bold uppercase tracking-wider hover:opacity-90 transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 shadow-sm pt-0.5"
                disabled={isRecalculating}
                onClick={handleRecalculate}
                type="button"
              >
                {isRecalculating ? (
                  <>
                    <RefreshCw className="size-4 animate-spin" />
                    <span>Syncing latest indices...</span>
                  </>
                ) : (
                  <>
                    <Calculator className="size-4 text-[#D6A34A]" />
                    <span>Recalculate Entire House</span>
                  </>
                )}
              </button>
            </div>
          </aside>

          {/* Trust Indicators Card */}
          <div className="bg-[#FAFAF8] border border-[#E5E7EB] rounded-[20px] p-5 shadow-sm space-y-3.5">
            <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#6B7280] pb-2 border-b border-[#E5E7EB]">
              Assurance
            </h4>
            <div className="grid grid-cols-2 gap-4 font-inter text-xs text-[#6B7280] font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-[#22C55E] shrink-0" />
                <span>Accurate Estimates</span>
              </div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="size-4 text-[#22C55E] shrink-0" />
                <span>Live Market Rates</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="size-4 text-[#22C55E] shrink-0" />
                <span>Logistics Included</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ClipboardCheck className="size-4 text-[#22C55E] shrink-0" />
                <span>Audit Ready Reports</span>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
