"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { 
  Check, 
  Download, 
  ArrowRight, 
  Boxes, 
  Search, 
  ArrowUpDown, 
  Leaf, 
  ShieldCheck, 
  Truck, 
  Eye, 
  AlertTriangle, 
  Sparkles,
  ChevronRight,
  Bookmark,
  X,
  Star,
  PaintRoller,
  Flame,
  Gauge
} from "lucide-react";
import Link from "next/link";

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

const initialBoqLines = [
  { label: "Structural Materials", val: 3840000, color: "bg-[#111111]", percentage: 40 },
  { label: "Flooring and tiling", val: 1440000, color: "bg-[#111111]", percentage: 15 },
  { label: "Sanitary and plumbing", val: 1150000, color: "bg-[#111111]", percentage: 12 },
  { label: "Electrical and wiring", val: 960000, color: "bg-[#111111]", percentage: 10 },
  { label: "Modular kitchen", val: 760000, color: "bg-[#111111]", percentage: 8 },
  { label: "Paint and finishes", val: 1330000, color: "bg-[#111111]", percentage: 15 },
];

const materialDetailsMap: Record<string, { 
  image: string; 
  brand: string; 
  rating: number; 
  delivery: string; 
  warranty: string; 
  eco: string; 
  badge?: string; 
}> = {
  "opc-53": { image: "/images/cement_bag.png", brand: "UltraTech Cement", rating: 5, delivery: "1-2 Days", warranty: "Lifetime structural", eco: "EcoScore A+", badge: "Premium Choice" },
  "tmt-fe550": { image: "/images/steel_rebar.png", brand: "Tata Tiscon Steel", rating: 5, delivery: "2 Days", warranty: "Lifetime structural", eco: "EcoScore A+", badge: "Recommended" },
  "river-sand": { image: "/images/river_sand.png", brand: "Silt-Free Sand", rating: 4, delivery: "2 Days", warranty: "Silt-tested Certified", eco: "EcoScore A" },
  "vitrified-tile": { image: "/images/vitrified_tile.png", brand: "Kajaria Ceramics", rating: 5, delivery: "3 Days", warranty: "10-Year glaze warranty", eco: "EcoScore A", badge: "Premium Choice" },
  "asian-royale": { image: "/images/paint_bucket.png", brand: "Asian Paints Royale", rating: 5, delivery: "Next Day", warranty: "7-Year stretch warranty", eco: "Low VOC Eco", badge: "Best Value" },
  "aac-block": { image: "/images/concrete_block.png", brand: "Lightweight Green Block", rating: 4, delivery: "2 Days", warranty: "Lifetime blocks", eco: "EcoScore A++", badge: "Eco Choice" },
};

export function MaterialHub() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const category = searchParams.get("category") ?? "all";
  
  const [toastText, setToastText] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [compareList, setCompareList] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [activeRecommendationTab, setActiveRecommendationTab] = useState<"value" | "premium" | "eco">("value");
  const [activeSpecMaterial, setActiveSpecMaterial] = useState<MaterialRow | null>(null);

  // Selection configurations
  const [cementBrand, setCementBrand] = useState<"ultratech" | "acc" | "shree">("ultratech");
  const [flooringChoice, setFlooringChoice] = useState<"kajaria" | "somany" | "marble">("kajaria");
  const [plumbingBrand, setPlumbingBrand] = useState<"jaquar" | "imported">("imported");

  const [selectedMaterialIds, setSelectedMaterialIds] = useState<string[]>([
    "opc-53",
    "tmt-fe550",
    "river-sand",
    "vitrified-tile",
    "asian-royale"
  ]);

  const { data = [], isFetching } = useQuery({
    queryKey: ["materials", category],
    queryFn: () => loadMaterials(category),
  });

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  const handleApplySuggestion = (type: "cement" | "flooring" | "plumbing") => {
    if (type === "cement") {
      setCementBrand("acc");
      if (!selectedMaterialIds.includes("opc-53")) {
        setSelectedMaterialIds([...selectedMaterialIds, "opc-53"]);
      }
      showToast("Configured ACC Gold Cement (Saved ₹1.2L)");
    }
    if (type === "flooring") {
      setFlooringChoice("somany");
      if (!selectedMaterialIds.includes("vitrified-tile")) {
        setSelectedMaterialIds([...selectedMaterialIds, "vitrified-tile"]);
      }
      showToast("Configured Somany Vitrified Tiles (Saved ₹80,000)");
    }
    if (type === "plumbing") {
      setPlumbingBrand("jaquar");
      showToast("Configured Jaquar Chrome Fittings (Saved ₹1.4L)");
    }
  };

  const toggleSelection = (id: string) => {
    if (selectedMaterialIds.includes(id)) {
      setSelectedMaterialIds(selectedMaterialIds.filter(x => x !== id));
      showToast("Removed material from BOQ configuration.");
    } else {
      setSelectedMaterialIds([...selectedMaterialIds, id]);
      showToast("Added material to BOQ configuration.");
    }
  };

  const calculatedBOQ = useMemo(() => {
    let total = 9000000; // Base non-material structural + labor cost: 90L

    if (selectedMaterialIds.includes("opc-53")) {
      let cementRate = 420;
      if (cementBrand === "acc") cementRate = 380;
      if (cementBrand === "shree") cementRate = 360;
      total += 120 * cementRate;
    }

    if (selectedMaterialIds.includes("tmt-fe550")) {
      total += 2600 * 63;
    }

    if (selectedMaterialIds.includes("river-sand")) {
      total += 750 * 54;
    }

    if (selectedMaterialIds.includes("vitrified-tile")) {
      let tileRate = 86;
      if (flooringChoice === "somany") tileRate = 72;
      if (flooringChoice === "marble") tileRate = 180;
      total += 1650 * tileRate;
    }

    if (selectedMaterialIds.includes("aac-block")) {
      total += 1000 * 72;
    }

    if (selectedMaterialIds.includes("asian-royale")) {
      total += 200 * 440;
    }

    if (plumbingBrand === "imported") {
      total += 140000;
    }

    return total;
  }, [selectedMaterialIds, cementBrand, flooringChoice, plumbingBrand]);

  const targetBudget = 9000000; 
  const budgetDifference = calculatedBOQ - targetBudget;
  const isOverBudget = budgetDifference > 0;
  const budgetPercentageDiff = ((Math.abs(budgetDifference) / targetBudget) * 100).toFixed(1);

  const categories = ["all", "cement", "steel", "aggregate", "finish"] as const;

  const categoryEmojis: Record<string, string> = {
    all: "🏢 All Categories",
    cement: "🧱 Structural Cement",
    steel: "🏗️ TMT Rebars & Steel",
    aggregate: "🪨 River Sand & Stone",
    finish: "🎨 Premium Finishes"
  };

  function setCategory(nextCategory: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", nextCategory);
    params.set("page", "1");
    router.replace(`${pathname}?${params.toString()}`);
  }

  const toggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter(item => item !== id));
    } else {
      if (compareList.length >= 3) {
        showToast("Maximum of 3 materials can be compared simultaneously.");
        return;
      }
      setCompareList([...compareList, id]);
    }
  };

  // Dynamic hero image preview based on selection context
  const getHeroPreviewImage = () => {
    if (category === "finish" || flooringChoice === "marble") {
      return "/images/walkthrough_preview.png"; // Interior selection
    }
    if (category === "cement" || category === "steel") {
      return "/images/construction_site.png"; // Structural selection
    }
    return "/images/villa_render.png"; // Default exterior elevation selection
  };

  const getHeroPreviewLabel = () => {
    if (category === "finish" || flooringChoice === "marble") {
      return "INTERIOR WALKTHROUGH PREVIEW // VILLA LIVING ROOM";
    }
    if (category === "cement" || category === "steel") {
      return "CONSTRUCTION FRAME INSPECTION // COLUMNS & BEAMS";
    }
    return "ARCHITECTURAL BLUEPRINT ELEVATION // VILLA EXTERIOR";
  };

  return (
    <div className="space-y-8 font-sans text-[#111111] pb-12 animate-fadeIn">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-6 right-6 z-[9999] flex max-w-[360px] items-center gap-3 bg-white text-[#111111] px-5 py-4 rounded-[16px] border border-[#E5E7EB] shadow-[0_20px_40px_rgba(0,0,0,0.08)] animate-fadeIn">
          <span className="grid size-6 place-items-center rounded-full bg-[#22C55E]/10 text-[#22C55E]">
            <Check className="size-3.5" />
          </span>
          <span className="font-inter text-sm font-semibold">{toastText}</span>
        </div>
      )}

      {/* 1. VISUAL CUSTOMIZER HERO */}
      <div className="bg-white border border-[#E5E7EB] rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.02)] relative overflow-hidden grid lg:grid-cols-[1.15fr_0.85fr] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)]">
        <div className="p-8 lg:p-10 flex flex-col justify-between space-y-6 z-10 relative">
          <div>
            <div className="flex flex-wrap gap-2.5">
              <span className="bg-[#D6A34A]/10 border border-[#D6A34A]/20 px-3 py-1 rounded-full text-[9px] font-bold tracking-wider text-[#D6A34A] uppercase font-mono">🏠 3 BHK Villa Configurator</span>
              <span className="bg-[#FAFAF8] border border-[#E5E7EB] px-3 py-1 rounded-full text-[9px] font-bold tracking-wider text-[#6B7280] uppercase font-mono">📐 2400 sqft</span>
              <span className="bg-[#FAFAF8] border border-[#E5E7EB] px-3 py-1 rounded-full text-[9px] font-bold tracking-wider text-[#6B7280] uppercase font-mono">📍 Patna Site</span>
            </div>
            <h1 className="mt-4 text-[32px] font-extrabold tracking-[-0.03em] text-[#111111] leading-none font-sans">
              Material Selection Studio
            </h1>
            <p className="mt-2 text-sm text-[#6B7280] font-inter">
              Tailor your home finishes and structural details. The BOQ estimate updates dynamically below, reflecting certified quality, durability metrics, and supplier warranties.
            </p>
          </div>

          {/* Quick Metrics bar */}
          <div className="grid grid-cols-2 gap-4 border-t border-b border-[#E5E7EB] py-4 text-xs">
            <div>
              <span className="text-[#6B7280] block text-[9px] font-bold uppercase tracking-wider">Current BOQ Cost</span>
              <strong className="text-[#D6A34A] block mt-1 font-mono text-xl font-bold">₹{(calculatedBOQ / 100000).toFixed(1)}L</strong>
            </div>
            <div>
              <span className="text-[#6B7280] block text-[9px] font-bold uppercase tracking-wider">Configured Materials</span>
              <strong className="text-[#111111] block mt-1 font-mono text-xl font-bold">{selectedMaterialIds.length} items</strong>
            </div>
          </div>

          {/* Search Suggestion and Command Actions */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#6B7280]" />
              <input
                type="text"
                placeholder="Search cement, steel, tiles, finishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-[16px] border border-[#E5E7EB] bg-white text-xs font-inter outline-none focus:border-[#D6A34A] transition-all placeholder-[#6B7280] shadow-sm"
              />
            </div>

            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => {
                  if (compareList.length < 2) {
                    showToast("Choose at least 2 materials from catalog to compare.");
                    return;
                  }
                  setShowCompareModal(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-[16px] border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] px-4 h-11 whitespace-nowrap hover:bg-neutral-50 cursor-pointer shadow-sm transition-all"
              >
                <ArrowUpDown className="size-3.5 text-[#6B7280]" /> Compare ({compareList.length})
              </button>
              <button
                onClick={() => showToast("Configuration saved to client file.")}
                className="inline-flex items-center gap-1.5 rounded-[16px] border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] px-4 h-11 whitespace-nowrap hover:bg-neutral-50 cursor-pointer shadow-sm transition-all"
              >
                <Bookmark className="size-3.5 text-[#6B7280]" /> Save Specs
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic visual preview screen */}
        <div className="relative h-64 lg:h-auto overflow-hidden group min-h-[250px]">
          <img 
            src={getHeroPreviewImage()} 
            alt="Dynamic Home Preview Rendering" 
            className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 pointer-events-none" />
          
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 text-[8px] font-mono font-extrabold uppercase tracking-widest text-[#D6A34A] shadow-sm z-10">
            {getHeroPreviewLabel().split(" // ")[0]}
          </div>

          <div className="absolute bottom-5 left-5 text-white z-10 font-inter">
            <span className="text-[9px] font-mono font-bold text-white bg-[#D6A34A] border border-white/10 px-2 py-0.5 rounded-full uppercase">Property Preview</span>
            <h4 className="text-sm font-bold leading-tight mt-1.5 uppercase tracking-wide">
              {getHeroPreviewLabel().split(" // ")[1]}
            </h4>
          </div>
        </div>
      </div>

      {/* 2. CHIP CATEGORIES WITH ILLUSTRATION ICONS */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            type="button"
            className={`rounded-xl border px-4 py-2.5 font-inter text-[11px] font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
              category === item
                ? "border-[#D6A34A] bg-[#D6A34A]/10 text-[#D6A34A] shadow-sm font-semibold"
                : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D6A34A] hover:text-[#D6A34A]"
            }`}
          >
            <span>{categoryEmojis[item] || "📦"}</span>
          </button>
        ))}
      </div>

      {/* THREE SECTION GRID LAYOUT */}
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        
        {/* COLUMN 1: ECOMMERCE PRODUCT CARDS */}
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {data.filter(row => row.name.toLowerCase().includes(searchQuery.toLowerCase())).map((row) => {
              const isSelected = selectedMaterialIds.includes(row.id);
              const isComparing = compareList.includes(row.id);
              const detail = materialDetailsMap[row.id] || { 
                image: "/images/cement_bag.png", 
                brand: "Certified Brand", 
                rating: 4, 
                delivery: "2 Days", 
                warranty: "Standard structural", 
                eco: "Eco B" 
              };

              return (
                <div 
                  key={row.id}
                  className={`bg-white border rounded-[20px] p-5 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${
                    isSelected 
                      ? "border-[#D6A34A] bg-[#D6A34A]/5 shadow-md scale-[1.01]" 
                      : "border-[#E5E7EB] hover:border-[#D6A34A]/40 hover:shadow-md"
                  }`}
                >
                  {/* Premium floating choice label */}
                  {detail.badge && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm bg-[#D6A34A] text-white">
                        {detail.badge}
                      </span>
                    </div>
                  )}

                  <div>
                    {/* Ecommerce product image block */}
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-[#FAFAF8] border border-[#E5E7EB] mb-4 flex items-center justify-center">
                      <img 
                        src={detail.image} 
                        alt={row.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-black/[0.02]" />
                      
                      {/* Brand overlay sticker */}
                      <span className="absolute bottom-2 left-2 bg-black/75 backdrop-blur-md text-white text-[8px] font-mono px-2 py-0.5 rounded uppercase font-semibold">
                        {detail.brand}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[8px] font-mono text-[#6B7280] uppercase tracking-widest font-bold">Category: {row.category}</span>
                      {/* Rating stars */}
                      <div className="flex items-center gap-0.5 text-[#D6A34A]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`size-2.5 ${i < detail.rating ? "fill-[#D6A34A] text-[#D6A34A]" : "text-neutral-200"}`} 
                          />
                        ))}
                      </div>
                    </div>

                    <h4 className="font-sans text-base font-bold text-[#111111] tracking-tight leading-snug mt-1.5 group-hover:text-[#D6A34A] transition-colors">
                      {row.name}
                    </h4>

                    {/* eCommerce details grid */}
                    <div className="mt-3.5 space-y-2 font-inter text-xs text-[#6B7280] border-t border-[#E5E7EB] pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[#6B7280]">Unit Price Rate</span>
                        <strong className="font-mono text-sm text-[#111111] font-bold">₹{row.rateInr} / {row.unit}</strong>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#6B7280]">Supplied Logistics</span>
                        <span className="flex items-center gap-1 text-[#111111] font-semibold">
                          <Truck className="size-3 text-[#22C55E]" /> {detail.delivery}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#6B7280]">RERA Warranty</span>
                        <span className="text-[10px] font-bold text-[#111111]">{detail.warranty}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#6B7280]">Eco-Sustainability</span>
                        <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-[#22C55E] bg-[#22C55E]/10 px-2 py-0.5 rounded font-mono">
                          <Leaf className="size-2.5 text-[#22C55E]" /> {detail.eco}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* eCommerce Actions footer */}
                  <div className="mt-5 pt-3 border-t border-[#E5E7EB] flex gap-2">
                    <button
                      onClick={() => {
                        toggleSelection(row.id);
                        if (row.category === "cement") setCementBrand(row.id.split("-")[1] as any);
                      }}
                      className={`flex-grow h-9 text-[10px] font-bold font-inter rounded-xl transition-all cursor-pointer uppercase tracking-wide shadow-sm border ${
                        isSelected 
                          ? "bg-[#111111] text-white border-transparent hover:opacity-90" 
                          : "border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-neutral-50"
                      }`}
                    >
                      {isSelected ? "Selected ✓" : "Select"}
                    </button>
                    <button
                      onClick={() => toggleCompare(row.id)}
                      className={`grid size-9 place-items-center rounded-xl border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-neutral-50 cursor-pointer transition-all ${
                        isComparing ? "border-[#D6A34A] bg-[#D6A34A]/10 text-[#D6A34A]" : ""
                      }`}
                      title="Add to Compare Matrix"
                    >
                      <ArrowUpDown className={`size-3.5 ${isComparing ? "text-[#D6A34A]" : ""}`} />
                    </button>
                    <button
                      onClick={() => setActiveSpecMaterial(row)}
                      className="grid size-9 place-items-center rounded-xl border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-neutral-50 cursor-pointer transition-all"
                      title="Technical Specifications"
                    >
                      <Eye className="size-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3. AI RECOMMENDATION ENGINE */}
          <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] space-y-4 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)]">
            <div className="border-b border-[#E5E7EB] pb-4 space-y-3">
              <div>
                <h3 className="font-sans text-base font-bold text-[#111111]">AI Configurator Recommendations</h3>
                <p className="text-xs text-[#6B7280] font-inter mt-0.5 leading-relaxed">Optimizing carbon footprint, RERA certifications, and procurement logistics.</p>
              </div>
              <div className="inline-flex items-center gap-1 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl p-1">
                {[
                  { id: "value", label: "Best Value" },
                  { id: "premium", label: "Premium Choice" },
                  { id: "eco", label: "Eco Friendly" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveRecommendationTab(tab.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold font-inter cursor-pointer transition-all whitespace-nowrap ${
                      activeRecommendationTab === tab.id 
                        ? "bg-[#111111] text-white shadow-sm" 
                        : "text-[#6B7280] hover:text-[#111111]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {activeRecommendationTab === "value" && (
              <div className="space-y-3 animate-fadeIn">
                <div className="bg-[#D6A34A]/5 border border-[#D6A34A]/15 rounded-[16px] p-4 flex items-center justify-between gap-4 text-xs font-inter">
                  <div className="flex gap-3">
                    <span className="grid size-9 place-items-center bg-[#D6A34A]/15 border border-[#D6A34A]/20 rounded-xl text-lg shrink-0">💡</span>
                    <div>
                      <div className="font-bold text-[#111111]">Switch to ACC Gold Cement</div>
                      <div className="text-[10px] text-[#6B7280] mt-0.5">Saves ₹1.2L on total cost with identical structural load scores.</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleApplySuggestion("cement")}
                    className="px-3.5 py-1.5 bg-[#111111] text-white font-bold rounded-lg hover:opacity-90 cursor-pointer text-[10px] uppercase shadow-sm shrink-0"
                  >
                    Apply Upgrade
                  </button>
                </div>

                <div className="bg-[#D6A34A]/5 border border-[#D6A34A]/15 rounded-[16px] p-4 flex items-center justify-between gap-4 text-xs font-inter">
                  <div className="flex gap-3">
                    <span className="grid size-9 place-items-center bg-[#D6A34A]/15 border border-[#D6A34A]/20 rounded-xl text-lg shrink-0">💡</span>
                    <div>
                      <div className="font-bold text-[#111111]">Switch to Jaquar Bath Fittings</div>
                      <div className="text-[10px] text-[#6B7280] mt-0.5">Saves ₹1.4L compared to premium imported taps with matching lifetime warranty.</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleApplySuggestion("plumbing")}
                    className="px-3.5 py-1.5 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 cursor-pointer text-[10px] uppercase shadow-sm shrink-0"
                  >
                    Apply Upgrade
                  </button>
                </div>
              </div>
            )}

            {activeRecommendationTab === "premium" && (
              <div className="space-y-3 animate-fadeIn text-xs font-inter text-[#6B7280]">
                <div className="p-4 bg-[#FAFAF8] rounded-[16px] border border-[#E5E7EB] flex gap-2.5">
                  <Sparkles className="size-5 text-[#D6A34A] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#111111] uppercase text-[10px] tracking-wide">Double Charged Tile Upgrade</h4>
                    <p className="text-[10px] text-[#6B7280] mt-0.5 leading-relaxed">
                      Configure premium double charged Kajaria vitrified tiles to minimize moisture absorption in kitchen zones.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeRecommendationTab === "eco" && (
              <div className="space-y-3 animate-fadeIn text-xs font-inter text-[#6B7280]">
                <div className="p-4 bg-[#22C55E]/5 rounded-[16px] border border-[#22C55E]/15 flex gap-2.5">
                  <Leaf className="size-5 text-[#22C55E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#111111] uppercase text-[10px] tracking-wide">Lightweight Masonry blocks</h4>
                    <p className="text-[10px] text-[#6B7280] mt-0.5 leading-relaxed">
                      Using AAC lightweight blocks instead of red clay bricks decreases building weight by 30% and carbon emissions by 40%.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* COLUMN 2: LIVE BOQ INTELLIGENCE PANEL */}
        <div className="space-y-6">
          
          <aside className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] lg:sticky lg:top-20 space-y-5 relative transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)]">
            <div className="mb-4 flex items-center justify-between border-b border-[#E5E7EB] pb-3 text-[#111111]">
              <div>
                <h2 className="font-sans text-base font-bold tracking-tight leading-tight">Live BOQ Estimates</h2>
                <p className="text-[10px] text-[#6B7280] font-inter mt-0.5">Real-time cost indices projection.</p>
              </div>
              
              <button 
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white text-[10px] font-bold font-inter text-[#111111] px-3 py-1.5 hover:bg-neutral-50 cursor-pointer shadow-sm"
                onClick={() => showToast("Exporting BOQ Spreadsheets...")}
                type="button"
              >
                <Download className="size-3.5 text-[#6B7280]" /> Export
              </button>
            </div>

            {/* Budget status meter */}
            <div className={`p-4 rounded-xl border flex items-center justify-between gap-3 text-xs font-inter ${
              isOverBudget 
                ? "bg-red-500/[0.03] border-red-500/15 text-red-950" 
                : "bg-emerald-500/[0.03] border-emerald-500/15 text-emerald-950"
            }`}>
              <div className="flex gap-2.5">
                <AlertTriangle className={`size-5 shrink-0 mt-0.5 ${isOverBudget ? "text-red-600" : "text-emerald-600"}`} />
                <div>
                  <div className="font-bold">
                    {isOverBudget ? `Over budget by ${budgetPercentageDiff}%` : "Within budget guidelines"}
                  </div>
                  <div className="text-[9px] text-gray-400 mt-0.5">
                    Target: <strong className="font-mono text-gray-700">₹90.0L</strong> · Current Estimate: <strong className="font-mono text-gray-700">₹{(calculatedBOQ / 100000).toFixed(1)}L</strong>
                  </div>
                </div>
              </div>
              <span className={`font-mono text-xs font-bold shrink-0 ${isOverBudget ? "text-red-600" : "text-emerald-600"}`}>
                {isOverBudget ? `+₹${(budgetDifference / 100000).toFixed(1)}L` : `-₹${(Math.abs(budgetDifference) / 100000).toFixed(1)}L`}
              </span>
            </div>

            {/* Budget category contributions progress bars */}
            <div className="space-y-4">
              <span className="text-[9px] font-bold text-[#6B7280] uppercase tracking-widest font-mono block">Budget Allocation Share</span>
              {initialBoqLines.map((line) => {
                const proportion = line.label === "Structural Materials" && cementBrand !== "ultratech" 
                  ? line.val - (cementBrand === "acc" ? 120000 : 160000)
                  : line.val;
                return (
                  <div key={line.label} className="space-y-1.5 text-xs text-[#6B7280] font-inter">
                    <div className="flex justify-between items-center">
                      <span>{line.label}</span>
                      <strong className="font-mono text-[#111111] font-bold">₹{(proportion / 100000).toFixed(1)}L ({line.percentage}%)</strong>
                    </div>
                    <div className="h-1.5 w-full bg-[#FAFAF8] rounded-full overflow-hidden border border-[#E5E7EB]">
                      <div className={`h-full ${line.color}`} style={{ width: `${line.percentage}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#E5E7EB] flex justify-between items-center text-[#6B7280] text-xs font-mono">
              <span>GST TAX (18%)</span>
              <strong className="font-medium text-[#111111]">₹{((calculatedBOQ * 0.18) / 100000).toFixed(1)}L</strong>
            </div>

            {/* Net Cost card display */}
            <div className="rounded-[16px] border border-[#D6A34A] bg-[#D6A34A]/5 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-[#111111] font-sans uppercase">Projected Net Cost</div>
                <div className="text-[10px] text-[#6B7280] mt-0.5 font-inter">Verified supplier logistics included</div>
              </div>
              <div className="font-mono text-2xl font-extrabold text-[#111111] tracking-tight">
                ₹{(calculatedBOQ / 100000).toFixed(1)}L
              </div>
            </div>
            
            <Link 
              className="flex w-full items-center justify-center gap-2 rounded-[16px] bg-[#111111] text-white h-12 text-xs font-inter font-bold tracking-wider hover:opacity-90 transition-all cursor-pointer shadow-sm"
              href="/payments"
            >
              <span>PROCEED TO PAYMENT DETAILS</span>
              <ArrowRight className="size-4" />
            </Link>
          </aside>

        </div>

      </section>

      {/* 4. DETAIL IMAGE-BASED COMPARISON MODAL */}
      {showCompareModal && (
        <div className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-[20px] max-w-4xl w-full p-6 shadow-2xl space-y-6 border border-[#E5E7EB] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3.5">
              <div>
                <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-wide">Material Specification Comparison</h3>
                <p className="text-[10px] text-[#6B7280] font-mono mt-0.5">Analysing side-by-side product quality, rates, and carbon offsets.</p>
              </div>
              <button 
                onClick={() => setShowCompareModal(false)}
                className="size-8 rounded-lg border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] hover:text-[#111111] bg-white hover:bg-neutral-50 cursor-pointer transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Spec grid compare columns */}
            <div className="grid grid-cols-3 gap-4 text-xs font-inter">
              {[
                { name: "UltraTech OPC 53", id: "opc-53", strength: "Ultra High (53 Grade)", block: "cement" },
                { name: "ACC Gold", id: "opc-53", strength: "High (53 Grade)", block: "cement" },
                { name: "Shree Cement", id: "opc-53", strength: "Standard (53 Grade)", block: "cement" }
              ].map((item, idx) => {
                const detail = materialDetailsMap[item.id];
                return (
                  <div key={idx} className="border border-[#E5E7EB] rounded-[16px] p-4 space-y-4 bg-[#FAFAF8]">
                    <div className="aspect-[1.5] rounded-xl overflow-hidden bg-white border border-[#E5E7EB] relative">
                      <img src={detail.image} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute top-2 left-2 bg-black/75 text-white text-[8px] font-mono px-2 py-0.5 rounded font-bold uppercase">{item.name}</span>
                    </div>

                    <div className="space-y-2 text-[11px] font-inter">
                      <div className="flex justify-between border-b border-[#E5E7EB] pb-1.5">
                        <span className="text-[#6B7280]">Price Rate</span>
                        <strong className="text-[#111111] font-mono">₹{idx === 0 ? 420 : idx === 1 ? 380 : 360} / bag</strong>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-1.5">
                        <span className="text-gray-400">Compressive Load</span>
                        <span className="text-gray-700 font-semibold">{item.strength}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-1.5">
                        <span className="text-gray-400">Warranty Coverage</span>
                        <span className="text-gray-700">{idx === 0 ? "Lifetime" : idx === 1 ? "20 Years" : "15 Years"}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-1.5">
                        <span className="text-gray-400">Green Eco Offset</span>
                        <span className="text-emerald-700 font-bold">{idx === 0 ? "A+ Score" : idx === 1 ? "A Score" : "B Score"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Logistics ETA</span>
                        <span className="text-gray-700">{idx === 0 ? "2 Days" : idx === 1 ? "1 Day" : "2 Days"}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#D6A34A]/5 border border-[#D6A34A]/15 rounded-[16px] p-4 text-center text-xs font-inter text-[#111111]">
              💡 <strong>RERA Architect Guidance:</strong> Both UltraTech and ACC meet the structural safety thresholds for Ranchi RCC frame foundations. Selecting ACC Gold optimizes cement allocation by saving ₹1.2L total.
            </div>
          </div>
        </div>
      )}

      {/* 5. SPEC DETAILS SHEET MODAL */}
      {activeSpecMaterial && (
        <div className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-[20px] max-w-lg w-full p-6 shadow-2xl border border-[#E5E7EB] text-[#111111] space-y-5">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <h3 className="font-sans text-base font-bold">Technical Specifications</h3>
                <p className="text-[10px] text-[#6B7280] font-mono mt-0.5">Model details: {activeSpecMaterial.name}</p>
              </div>
              <button 
                onClick={() => setActiveSpecMaterial(null)}
                className="size-8 rounded-lg border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] hover:text-[#111111] bg-white hover:bg-neutral-50 cursor-pointer transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Spec Content */}
            <div className="grid grid-cols-[0.4fr_0.6fr] gap-4">
              <div className="aspect-[1/1.3] rounded-xl overflow-hidden bg-[#FAFAF8] border border-[#E5E7EB]">
                <img 
                  src={(materialDetailsMap[activeSpecMaterial.id] || { image: "/images/cement_bag.png" }).image} 
                  alt={activeSpecMaterial.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              
              <div className="space-y-2.5 font-inter text-xs">
                <div className="flex justify-between items-center bg-[#FAFAF8] p-2.5 rounded-xl border border-[#E5E7EB]">
                  <span className="font-semibold text-[#6B7280]">Class Type</span>
                  <span className="capitalize text-[#111111] font-bold">{activeSpecMaterial.category} Category</span>
                </div>
                <div className="flex justify-between items-center bg-[#FAFAF8] p-2.5 rounded-xl border border-[#E5E7EB]">
                  <span className="font-semibold text-[#6B7280]">Supplied Pack</span>
                  <span className="font-mono text-[#111111] font-bold">1 {activeSpecMaterial.unit}</span>
                </div>
                <div className="flex justify-between items-center bg-[#FAFAF8] p-2.5 rounded-xl border border-[#E5E7EB]">
                  <span className="font-semibold text-[#6B7280]">Certification Standards</span>
                  <span className="font-bold text-[#22C55E]">IS 12269 BIS Certified</span>
                </div>
                <div className="bg-[#FAFAF8] p-3 rounded-xl border border-[#E5E7EB] space-y-1">
                  <span className="font-semibold text-[#6B7280] block">Quality Description</span>
                  <p className="text-[11px] text-[#6B7280] leading-relaxed font-normal">
                    {activeSpecMaterial.description || "Fully verified raw material batch sourced directly from local distributor yards, certified for load-bearing RCC structures."}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                showToast(`Sourcing request sent for ${activeSpecMaterial.name}`);
                setActiveSpecMaterial(null);
              }}
              className="w-full h-11 bg-[#111111] hover:opacity-90 text-white font-inter text-xs font-bold rounded-[16px] transition-all cursor-pointer uppercase shadow-sm"
            >
              Request Sourcing Quote
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
