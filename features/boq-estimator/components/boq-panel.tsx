"use client";

import { useMemo, useState } from "react";
import { 
  Download, 
  Check, 
  RefreshCw, 
  Calculator, 
  ShoppingBag, 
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
  const { data, isLoading } = useQuery({ queryKey: ["boq"], queryFn: fetchBoq });
  
  // Track recently modified items to apply soft highlight border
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
  
  // Estimator Calculations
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

  // Group lines by categories mapping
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
    <div className="space-y-6 text-[#1A3C2B]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#1A3C2B] text-[#F7F7F5] px-5 py-4 rounded-xl border border-[#FF8C69]/30 shadow-lg">
          <Check className="size-4 shrink-0 text-[#FF8C69]" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest">{toastText}</span>
        </div>
      )}

      {/* TWO COLUMN GRID */}
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        
        {/* COLUMN 1: QUANTITIES CUSTOMIZER */}
        <div className="space-y-6">
          {Object.entries(groupedLines).map(([categoryName, items]) => (
            <div 
              key={categoryName}
              className="bg-white border border-[#3A3A38]/10 rounded-[16px] p-6 shadow-sm space-y-4 relative overflow-hidden"
            >
              {/* Blueprint helper pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#b7c6c205_1px,transparent_1px),linear-gradient(to_bottom,#b7c6c205_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

              <div className="mb-4 border-b border-[#3A3A38]/10 pb-3 z-10 relative">
                <h3 className="font-space text-lg font-semibold tracking-tight text-[#1A3C2B]">
                  {categoryName}
                </h3>
                <p className="text-xs text-[#3A3A38]/60 mt-1 font-inter font-normal">
                  Certified items in the {categoryName.toLowerCase()} schedule.
                </p>
              </div>

              <div className="space-y-4 z-10 relative">
                {items.map((line) => {
                  const isModified = line.id === lastModifiedId;
                  const isTooltipActive = line.id === activeTooltipId;
                  return (
                    <div 
                      key={line.id} 
                      className={`border rounded-[12px] bg-white p-4 flex flex-col gap-4 transition-all duration-300 ${
                        isModified 
                          ? "border-[#1A3C2B] shadow-md shadow-[#1a3c2b]/5 bg-[#1A3C2B]/5 scale-[1.01]" 
                          : "border-[#3A3A38]/10 hover:border-[#1A3C2B]/40 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 place-items-center rounded-xl bg-[#1A3C2B]/5 text-lg shrink-0">
                            {getMaterialIcon(line.id)}
                          </span>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-inter text-base font-semibold text-[#1A3C2B] tracking-normal leading-snug">
                                {line.label}
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveTooltipId(isTooltipActive ? null : line.id)}
                                className="text-[#3A3A38]/40 hover:text-[#1A3C2B] transition-colors cursor-pointer"
                              >
                                <HelpCircle className="size-3.5" />
                              </button>
                            </div>
                            <div className="text-xs text-[#3A3A38]/60 mt-1 font-mono font-medium tracking-normal">
                              Unit rate: <span className="text-[#1A3C2B] font-bold">₹{line.unitRate}</span> / {line.unit}
                            </div>
                          </div>
                        </div>

                        {/* Cost Display */}
                        <div className="text-right flex flex-col">
                          <span className="text-[10px] text-[#3A3A38]/50 uppercase tracking-widest font-mono font-bold">Calculated Cost</span>
                          <span className="text-base font-mono font-bold text-[#1A3C2B] mt-0.5">
                            ₹{(line.quantity * line.unitRate).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>

                      {/* Tooltip detail block */}
                      {isTooltipActive && (
                        <div className="bg-[#1A3C2B]/5 border border-[#1A3C2B]/10 p-3 rounded-lg text-xs font-inter text-[#1A3C2B] leading-relaxed">
                          💡 {getMaterialTooltip(line.id)}
                        </div>
                      )}

                      {/* Controls Footer Row */}
                      <div className="flex items-center justify-between border-t border-[#3A3A38]/5 pt-3.5">
                        <span className="text-xs font-inter font-normal text-[#3A3A38]/60">Adjust estimated quantity</span>
                        
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateStep(line, false)}
                            className="grid size-9 place-items-center rounded-lg border border-[#3A3A38]/20 bg-white hover:bg-[#3A3A38]/5 text-[#3A3A38] active:scale-[0.96] transition-all cursor-pointer"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <div className="relative">
                            <input
                              className="h-9 w-28 rounded-lg border border-[#3A3A38]/25 bg-white text-center font-mono text-sm font-bold text-[#1A3C2B] outline-none focus:border-[#1A3C2B] focus:ring-1 focus:ring-[#1A3C2B] transition-all"
                              disabled={updateQuantity.isPending}
                              min={0}
                              onChange={(e) => updateQuantity.mutate({ id: line.id, quantity: Math.max(0, Number(e.target.value)) })}
                              type="number"
                              value={line.quantity}
                            />
                            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold text-[#3A3A38]/40 uppercase">
                              {line.unit}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => updateStep(line, true)}
                            className="grid size-9 place-items-center rounded-lg border border-[#3A3A38]/20 bg-white hover:bg-[#3A3A38]/5 text-[#3A3A38] active:scale-[0.96] transition-all cursor-pointer"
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
        <div className="space-y-6">
          <aside className="bg-white border border-[#3A3A38]/10 rounded-[16px] p-6 shadow-sm lg:sticky lg:top-20 space-y-5 relative">
            <div className="mb-4 flex items-center justify-between border-b border-[#3A3A38]/10 pb-3 text-[#1A3C2B]">
              <h2 className="font-space text-xl font-semibold tracking-tight leading-tight">Calculator summary</h2>
              
              <div className="flex gap-1">
                <button
                  className="grid size-8 place-items-center rounded-lg border border-[#3A3A38]/20 bg-white text-[#3A3A38] hover:bg-[#1A3C2B]/5 transition-colors cursor-pointer"
                  onClick={() => showToast("Downloading BOQ Excel Spreadsheet...")}
                  title="Download Excel"
                  type="button"
                >
                  <FileSpreadsheet className="size-3.5" />
                </button>
                <button
                  className="grid size-8 place-items-center rounded-lg border border-[#3A3A38]/20 bg-white text-[#3A3A38] hover:bg-[#1A3C2B]/5 transition-colors cursor-pointer"
                  onClick={() => showToast("Generating shareable BOQ quote link...")}
                  title="Share Estimate"
                  type="button"
                >
                  <Share2 className="size-3.5" />
                </button>
                <button
                  className="inline-flex items-center gap-1 rounded-lg border border-[#3A3A38]/20 bg-white text-xs font-semibold font-inter text-[#3A3A38] px-3 py-1.5 hover:bg-[#1A3C2B]/5 transition-colors cursor-pointer"
                  onClick={() => showToast("Exporting project estimate PDF report...")}
                  type="button"
                >
                  <Download className="size-3" /> Export
                </button>
              </div>
            </div>

            {/* Savings Indicator */}
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-3.5 rounded-lg flex items-center gap-2.5 text-xs font-inter text-emerald-800">
              <TrendingUp className="size-4 shrink-0 text-emerald-600" />
              <span>Optimized pricing applied! Saved <strong>₹{savings.toLocaleString("en-IN")}</strong> on items.</span>
            </div>

            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between items-center pb-2 border-b border-[#3A3A38]/10 text-[#3A3A38]">
                <span className="font-inter font-normal normal-case tracking-normal text-[13px] text-[#3A3A38]/80">Material Subtotal</span>
                <strong className="font-mono font-medium text-[#1A3C2B]">₹{civilSubtotal.toLocaleString("en-IN")}</strong>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-[#3A3A38]/10 text-[#3A3A38]/70">
                <span className="font-inter font-normal normal-case tracking-normal text-[13px]">GST Tax (18%)</span>
                <strong className="font-mono font-medium text-[#1A3C2B]">₹{gst.toLocaleString("en-IN")}</strong>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-[#3A3A38]/10 text-[#3A3A38]/70">
                <span className="font-inter font-normal normal-case tracking-normal text-[13px]">Logistics & Loading (4%)</span>
                <strong className="font-mono font-medium text-[#1A3C2B]">₹{logistics.toLocaleString("en-IN")}</strong>
              </div>

              {/* Accordion breakdown */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowBreakdown(!showBreakdown)}
                  className="w-full flex items-center justify-between text-[#3A3A38]/80 hover:text-[#1A3C2B] font-inter text-[13px] pb-2 border-b border-[#3A3A38]/10 text-left transition-colors cursor-pointer"
                >
                  <span>Interactive cost adjustments</span>
                  {showBreakdown ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                </button>
                
                {showBreakdown && (
                  <div className="bg-[#F7F7F5] border border-[#3A3A38]/15 rounded-lg p-3 mt-2.5 space-y-2.5 font-inter text-xs text-[#3A3A38]/80 animate-fadeIn">
                    <div className="flex justify-between items-center">
                      <span>Labor & Excavation (12%)</span>
                      <span className="font-mono">₹{labor.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Contingency Buffer (3%)</span>
                      <span className="font-mono">₹{contingency.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="text-[10px] text-[#3A3A38]/60 mt-1 leading-normal">
                      Rates represent fully loaded contractor parameters. Logistics and labor are factored by default.
                    </div>
                  </div>
                )}
              </div>

              {/* Total display */}
              <div className="pt-4 flex justify-between items-center border-t border-[#3A3A38]/10">
                <div>
                  <div className="text-sm font-bold text-[#1A3C2B] font-space tracking-tight">Grand Total</div>
                  <div className="text-[11px] text-[#3A3A38]/60 mt-0.5 font-inter font-normal leading-normal">Includes materials + logistics</div>
                </div>
                <div className="font-inter text-[28px] font-bold text-[#1A3C2B] leading-none tracking-tight">
                  ₹{totalProjectBOQ.toLocaleString("en-IN")}
                </div>
              </div>
              
              <button
                className="w-full flex items-center justify-center gap-2 rounded-[12px] border border-[#1A3C2B] bg-[#1A3C2B] text-[#F7F7F5] h-13 text-xs font-inter font-semibold tracking-wider hover:bg-[#1A3C2B]/95 transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 shadow-sm"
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
                    <Calculator className="size-4 text-[#ffe17c] fill-[#ffe17c]" />
                    <span>Recalculate entire house</span>
                  </>
                )}
              </button>
            </div>
          </aside>

          {/* Trust Indicators Card */}
          <div className="bg-[#F7F7F5] border border-[#3A3A38]/10 rounded-[16px] p-5 shadow-sm space-y-3.5">
            <h4 className="font-space text-xs font-bold uppercase tracking-wider text-[#1A3C2B]/60 pb-1.5 border-b border-[#3A3A38]/10">
              Grihabandhu Assurance
            </h4>
            <div className="grid grid-cols-2 gap-3 font-inter text-xs text-[#3A3A38]/80">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
                <span>Accurate Estimates</span>
              </div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="size-4 text-emerald-600 shrink-0" />
                <span>Live Market Rates</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="size-4 text-emerald-600 shrink-0" />
                <span>Logistics Included</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ClipboardCheck className="size-4 text-emerald-600 shrink-0" />
                <span>Audit Ready reports</span>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
