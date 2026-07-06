"use client";

import { useMemo, useState } from "react";
import { Download, Edit2, Check, RefreshCw, Calculator, ShoppingBag } from "lucide-react";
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
  const updateQuantity = useMutation({
    mutationFn: patchBoq,
    onSuccess: (nextBoq) => queryClient.setQueryData(["boq"], nextBoq),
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
  const grandTotal = useMemo(() => data?.totals.grandTotal ?? civilSubtotal + gst, [civilSubtotal, data?.totals.grandTotal, gst]);

  return (
    <div className="space-y-5 text-[#1a1a1a] sm:space-y-6">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#0f6e56] text-white px-5 py-4 rounded-lg shadow-xl border border-[#5dcaa5]/30">
          <Check className="size-4 shrink-0" />
          <span className="text-[13px] font-medium leading-relaxed">{toastText}</span>
        </div>
      )}

      {/* TWO COLUMN GRID */}
      <section className="grid gap-4 sm:gap-5 lg:grid-cols-[1.1fr_0.9fr]">

        {/* COLUMN 1: QUANTITIES CUSTOMIZER */}
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
          <div className="mb-4 border-b border-[#f0f4f8] pb-3">
            <h2 className="text-sm font-semibold">Granular materials checklist</h2>
            <p className="text-xs text-muted-foreground mt-1">
              {isLoading ? "Loading saved BOQ quantities..." : "Fine-tune estimated quantities to recalculate raw material costs."}
            </p>
          </div>

          <div className="space-y-4">
            {lines.map((line) => (
              <div key={line.id} className="flex flex-col gap-3 rounded-xl border border-border bg-[#f7f8fa] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e1f5ee] text-[#0f6e56]">
                    <ShoppingBag className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{line.label}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">Unit rate: ₹{line.unitRate} · GST extra</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:justify-end">
                  <div className="flex flex-col text-right shrink-0">
                    <span className="text-xs text-muted-foreground">Adjust quantity</span>
                    <span className="text-xs font-semibold mt-0.5">Total: ₹{(line.quantity * line.unitRate).toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    className="h-10 w-24 rounded-lg border border-[#e2e8f0] bg-white px-3 text-sm font-medium text-[#1a1a1a] outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                    disabled={updateQuantity.isPending}
                    min={0}
                    onChange={(e) => updateQuantity.mutate({ id: line.id, quantity: Math.max(0, Number(e.target.value)) })}
                    type="number"
                    value={line.quantity}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COLUMN 2: COST ESTIMATE SHEET */}
        <aside className="h-fit space-y-4 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center justify-between border-b border-[#f0f4f8] pb-3">
            <h2 className="text-sm font-semibold">Calculator summary</h2>
            <button
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-white text-[11px] font-semibold text-[#4a5568] px-2.5 py-1.5 hover:bg-[#f7f8fa] border-solid"
              onClick={() => showToast("Downloading BOQ Calculator PDF...")}
              type="button"
            >
              <Download className="size-3" />
              Export
            </button>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f4f8]">
              <span className="text-[#4a5568]">Material subtotal</span>
              <strong className="text-sm font-semibold text-[#1a1a1a]">₹{civilSubtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="flex justify-between items-center pb-2 border-b border-[#f0f4f8] text-muted-foreground">
              <span>GST (18%)</span>
              <strong className="text-sm">₹{gst.toLocaleString("en-IN")}</strong>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#0f6e56] leading-none">Grand Total</div>
                <div className="mt-1.5 text-[10px] text-[#718096]">Includes raw materials + logistics</div>
              </div>
              <div className="shrink-0 font-serif text-[22px] font-bold text-[#0f6e56] leading-none sm:text-[26px]">
                ₹{grandTotal.toLocaleString("en-IN")}
              </div>
            </div>
            
            <button
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#1d9e75] hover:bg-[#0f6e56] text-white h-11 text-xs font-semibold transition-colors cursor-pointer border-none shadow-sm"
              onClick={() => showToast("Calculating full house BOQ estimates (structural + finishings)...")}
              type="button"
            >
              <Calculator className="size-3.5" />
              Recalculate entire house
            </button>
          </div>
        </aside>
      </section>
    </div>
  );
}
