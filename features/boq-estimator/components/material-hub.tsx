"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Check, Download, ArrowRight, Boxes, MinusSquare, Grid, ShowerHead, PaintRoller, Toilet, Home } from "lucide-react";
import Link from "next/link";

const categories = ["all", "cement", "steel", "aggregate", "finish"] as const;

type MaterialRow = {
  id: string;
  name: string;
  category: string;
  unit: string;
  rateInr: number;
  selected: boolean;
  description: string;
};

async function loadMaterials(category: string): Promise<MaterialRow[]> {
  const response = await fetch(`/api/materials?category=${encodeURIComponent(category)}`);
  if (!response.ok) throw new Error("Unable to load material catalog");
  const payload = await response.json() as { materials: MaterialRow[] };
  return payload.materials;
}

const boqLines = [
  { label: "Civil and structural", val: "₹38.4L", color: "bg-[#0f6e56]" },
  { label: "Flooring and tiling", val: "₹8.2L", color: "bg-[#1d9e75]" },
  { label: "Sanitary and plumbing", val: "₹6.8L", color: "bg-[#5dcaa5]" },
  { label: "Electrical and wiring", val: "₹5.4L", color: "bg-[#3b82f6]" },
  { label: "Modular kitchen", val: "₹9.6L", color: "bg-[#f59e0b]" },
  { label: "Doors and windows (UPVC)", val: "₹7.8L", color: "bg-[#8b5cf6]" },
  { label: "Paint and finishes", val: "₹4.2L", color: "bg-[#ec4899]" },
  { label: "Interior design", val: "₹4.4L", color: "bg-[#d97706]" },
  { label: "Architect and PM fees", val: "₹5.4L", color: "bg-[#718096]" },
];

export function MaterialHub() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const category = searchParams.get("category") ?? "all";
  
  const [toastText, setToastText] = useState<string | null>(null);

  const { data = [], isFetching } = useQuery({
    queryKey: ["materials", category],
    queryFn: () => loadMaterials(category),
  });

  const selectedStructural = data.filter((row) => row.selected && ["cement", "steel", "aggregate"].includes(row.category));
  const selectedFinishes = data.filter((row) => row.selected && row.category === "finish");

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  function setCategory(nextCategory: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", nextCategory);
    params.set("page", "1");
    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="space-y-6 text-[#1a1a1a]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#0f6e56] text-white px-5 py-4 rounded-lg shadow-xl border border-[#5dcaa5]/30">
          <Check className="size-4 shrink-0" />
          <span className="text-[13px] font-medium leading-relaxed">{toastText}</span>
        </div>
      )}

      {/* CATEGORY FILTER TABS */}
      <div className="flex flex-wrap gap-2 border-b border-[#f0f4f8] pb-4">
        {categories.map((item) => (
          <button
            key={item}
            className={`rounded-full border px-4 py-2 text-xs font-semibold capitalize cursor-pointer transition-all ${
              category === item
                ? "border-[#1d9e75] bg-[#e1f5ee] text-[#0f6e56]"
                : "border-border bg-white text-muted-foreground hover:border-[#5dcaa5] hover:text-[#0f6e56]"
            }`}
            onClick={() => setCategory(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>

      {/* TWO COLUMN GRID */}
      <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        
        {/* COLUMN 1: CATEGORY CARDS OR FILTERED ITEMS */}
        <div className="space-y-5">
          {category === "all" ? (
            <>
              {/* Structural materials */}
              <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                <div className="mb-4 border-b border-[#f0f4f8] pb-3 text-sm font-semibold">Structural materials</div>
                
                <div className="space-y-3.5">
                  {selectedStructural.slice(0, 2).map((material) => (
                    <div key={material.id} className="flex items-center gap-3 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0 text-sm">
                      <span className="grid size-9 place-items-center rounded-lg bg-[#f1f5f9] text-[#0f6e56]">
                        {material.category === "steel" ? <MinusSquare className="size-5" /> : <Boxes className="size-5" />}
                      </span>
                      <span className="flex-1">
                        <strong>{material.name}</strong>
                        <span className="block text-xs text-muted-foreground mt-0.5">₹{material.rateInr}/{material.unit} · {material.description}</span>
                      </span>
                      <span className="rounded-full bg-[#e1f5ee] px-2.5 py-0.5 text-xs font-semibold text-[#0f6e56]">Selected</span>
                    </div>
                  ))}

                  <div className="flex items-center gap-3 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0 text-sm">
                    <span className="grid size-9 place-items-center rounded-lg bg-[#f1f5f9] text-muted-foreground">
                      <Boxes className="size-5" />
                    </span>
                    <span className="flex-1">
                      <strong>Red clay bricks / AAC blocks</strong>
                      <span className="block text-xs text-muted-foreground mt-0.5">Choose grade — impacts cost</span>
                    </span>
                    <button
                      className="inline-flex items-center justify-center rounded-lg border border-border bg-white text-xs font-semibold text-[#1d9e75] px-3.5 h-8 hover:bg-[#e1f5ee] hover:border-[#1d9e75] border-solid"
                      onClick={() => showToast("Opening brick and block catalogue...")}
                      type="button"
                    >
                      Select
                    </button>
                  </div>
                </div>
              </div>

              {/* Flooring */}
              <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                <div className="mb-4 border-b border-[#f0f4f8] pb-3 text-sm font-semibold">Flooring</div>
                
                <div className="space-y-3.5">
                  {selectedFinishes.slice(0, 1).map((material) => (
                    <div key={material.id} className="flex items-center gap-3 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0 text-sm">
                      <span className="grid size-9 place-items-center rounded-lg bg-[#f1f5f9] text-[#1d4ed8]">
                        <Grid className="size-5" />
                      </span>
                      <span className="flex-1">
                        <strong>{material.name}</strong>
                        <span className="block text-xs text-muted-foreground mt-0.5">₹{material.rateInr}/{material.unit} · {material.description}</span>
                      </span>
                      <span className="rounded-full bg-[#e1f5ee] px-2.5 py-0.5 text-xs font-semibold text-[#0f6e56]">Selected</span>
                    </div>
                  ))}

                  <div className="flex items-center gap-3 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0 text-sm">
                    <span className="grid size-9 place-items-center rounded-lg bg-[#f1f5f9] text-muted-foreground">
                      <Grid className="size-5" />
                    </span>
                    <span className="flex-1">
                      <strong>Marble for bedrooms</strong>
                      <span className="block text-xs text-muted-foreground mt-0.5">Browse 40+ options</span>
                    </span>
                    <button
                      className="inline-flex items-center justify-center rounded-lg border border-border bg-white text-xs font-semibold text-[#1d9e75] px-3.5 h-8 hover:bg-[#e1f5ee] hover:border-[#1d9e75] border-solid"
                      onClick={() => showToast("Opening marble catalogue — 40+ options...")}
                      type="button"
                    >
                      Browse
                    </button>
                  </div>
                </div>
              </div>

              {/* Sanitary and bath */}
              <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                <div className="mb-4 border-b border-[#f0f4f8] pb-3 text-sm font-semibold">Sanitary and bath</div>
                
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0 text-sm">
                    <span className="grid size-9 place-items-center rounded-lg bg-[#f1f5f9] text-[#1d4ed8]">
                      <ShowerHead className="size-5" />
                    </span>
                    <span className="flex-1">
                      <strong>Jaguar fittings — Chrome series</strong>
                      <span className="block text-xs text-muted-foreground mt-0.5">₹4,200/fitting · Lifetime warranty</span>
                    </span>
                    <span className="rounded-full bg-[#e1f5ee] px-2.5 py-0.5 text-xs font-semibold text-[#0f6e56]">Selected</span>
                  </div>

                  <div className="flex items-center gap-3 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0 text-sm">
                    <span className="grid size-9 place-items-center rounded-lg bg-[#f1f5f9] text-[#1d9e75]">
                      <Toilet className="size-5" />
                    </span>
                    <span className="flex-1">
                      <strong>Hindware Classio sanitaryware</strong>
                      <span className="block text-xs text-muted-foreground mt-0.5">Full set — 5 bathrooms</span>
                    </span>
                    <span className="rounded-full bg-[#e1f5ee] px-2.5 py-0.5 text-xs font-semibold text-[#0f6e56]">Selected</span>
                  </div>
                </div>
              </div>

              {/* Paint */}
              <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                <div className="mb-4 border-b border-[#f0f4f8] pb-3 text-sm font-semibold">Paint</div>
                
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0 text-sm">
                    <span className="grid size-9 place-items-center rounded-lg bg-[#f1f5f9] text-[#d97706]">
                      <PaintRoller className="size-5" />
                    </span>
                    <span className="flex-1">
                      <strong>Asian Paints Royale — Interior</strong>
                      <span className="block text-xs text-muted-foreground mt-0.5">Silk finish · 10-year warranty</span>
                    </span>
                    <span className="rounded-full bg-[#e1f5ee] px-2.5 py-0.5 text-xs font-semibold text-[#0f6e56]">Selected</span>
                  </div>

                  <div className="flex items-center gap-3 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0 text-sm">
                    <span className="grid size-9 place-items-center rounded-lg bg-[#f1f5f9] text-[#d97706]">
                      <Home className="size-5" />
                    </span>
                    <span className="flex-1">
                      <strong>Asian Paints Apex — Exterior</strong>
                      <span className="block text-xs text-muted-foreground mt-0.5">Weather proof · 7-year warranty</span>
                    </span>
                    <span className="rounded-full bg-[#e1f5ee] px-2.5 py-0.5 text-xs font-semibold text-[#0f6e56]">Selected</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* FILTERED PRODUCTS VIEW */
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
              <div className="mb-4 border-b border-[#f0f4f8] pb-3 text-sm font-semibold capitalize">
                Filtered Catalog — {category}
              </div>
              <div className="space-y-3">
                {data.map((row) => (
                  <div key={row.id} className="flex items-center justify-between border-b border-[#f0f4f8] pb-3 last:border-b-0 last:pb-0 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-lg bg-[#e1f5ee] text-[#0f6e56]">
                        <Boxes className="size-5" />
                      </span>
                      <div>
                        <strong className="text-sm font-semibold">{row.name}</strong>
                        <span className="block text-xs text-muted-foreground mt-0.5">Unit: {row.unit}</span>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#e1f5ee] px-3.5 py-1 text-xs font-bold text-[#0f6e56]">
                      ₹{row.rateInr}
                    </span>
                  </div>
                ))}
                {isFetching && <p className="text-xs text-muted-foreground animate-pulse mt-2">Syncing material selections...</p>}
              </div>
            </div>
          )}
        </div>

        {/* COLUMN 2: LIVE BOQ CARD */}
        <aside className="rounded-2xl border border-border bg-surface p-5 shadow-sm h-fit">
          <div className="mb-4 flex items-center justify-between border-b border-[#f0f4f8] pb-3">
            <h2 className="text-sm font-semibold text-[#1a1a1a]">Live BOQ estimate</h2>
            <button 
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-white text-[11px] font-semibold text-[#4a5568] px-2.5 py-1.5 hover:bg-[#f7f8fa] border-solid"
              onClick={() => showToast("Downloading BOQ PDF...")}
              type="button"
            >
              <Download className="size-3" />
              Export
            </button>
          </div>

          <div className="space-y-2 text-xs">
            {boqLines.map((line) => (
              <div key={line.label} className="flex items-center justify-between py-1 border-b border-[#f0f4f8] last:border-b-0 pb-1.5 last:pb-0">
                <div className="flex items-center gap-2">
                  <span className={`size-2.5 rounded-sm ${line.color}`} />
                  <span className="text-[#4a5568]">{line.label}</span>
                </div>
                <strong className="text-right text-sm text-[#1a1a1a]">{line.val}</strong>
              </div>
            ))}

            <div className="pt-2 border-t border-[#f0f4f8] flex justify-between items-center text-[#718096]">
              <span>GST (18%)</span>
              <strong>₹14.4L</strong>
            </div>

            <div className="mt-4 rounded-xl bg-[#e1f5ee] p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-[#0f6e56] leading-none">Total project cost</div>
                <div className="text-[10px] text-[#718096] mt-1">Based on current material selection</div>
              </div>
              <div className="font-serif text-[28px] font-bold text-[#0f6e56] leading-none">₹94.8L</div>
            </div>
            
            <Link 
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1d9e75] hover:bg-[#0f6e56] text-white h-11 text-xs font-semibold transition-colors cursor-pointer border-none shadow-sm"
              href="/payments"
            >
              Proceed to payment schedule
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
