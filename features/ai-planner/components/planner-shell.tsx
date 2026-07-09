"use client";

import { useMutation } from "@tanstack/react-query";
import { 
  Bot, 
  RefreshCw, 
  Send, 
  Sparkles, 
  Check, 
  Ruler, 
  Coins, 
  Compass, 
  X,
  Star,
  Activity,
  Plus
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Message = {
  id: string;
  sender: "user" | "bot";
  type: "text" | "rooms";
  text?: string;
  rooms?: Array<{ name: string; size: string }>;
  extraInfo?: string;
};

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error ?? "Request failed");
  }
  return response.json();
}

export function PlannerShell() {
  const [bhk, setBhk] = useState("3 BHK");
  const [kitchen, setKitchen] = useState("Modular - open");
  const [specials, setSpecials] = useState<string[]>(["Pooja room", "Home office", "Gym"]);
  const [features, setFeatures] = useState<string[]>(["Solar panels", "EV charging"]);
  const [vastu, setVastu] = useState("Yes - full Vastu");
  const [plotSize, setPlotSize] = useState("");
  const [budget, setBudget] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "bot",
      type: "text",
      text: "Hello! I'm your Grihabandhu AI planner. Select your preferences on the left and hit Generate AI home plan. I'll create a custom home concept for your plot.",
    },
  ]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [aiInsights, setAiInsights] = useState<{
    estimatedCost: string;
    builtUpArea: string;
    roomsDistribution: string;
    vastuScore: string;
  } | null>(null);

  const generateMutation = useMutation({
    mutationFn: () =>
      postJson<{
        sessionId: string;
        result: {
          summary: string;
          rooms: Array<{ name: string; size: string }>;
          extraInfo: string;
          estimatedCost: string;
          vastuScore: string;
          nextStep: string;
        };
      }>("/api/ai-planner/generate", { bhk, kitchen, specials, features, vastu, plotSize, budget }),
    onSuccess: ({ sessionId: nextSessionId, result }) => {
      setSessionId(nextSessionId);
      
      setAiInsights({
        estimatedCost: result.estimatedCost || "Calculated on demand",
        builtUpArea: plotSize ? `${Math.round(Number(plotSize) * 0.7)} sqft` : "1,800 sqft",
        roomsDistribution: `${bhk} + Kitchen + ${specials.length} Custom`,
        vastuScore: result.vastuScore || "95%",
      });

      setMessages((prev) => [
        ...prev,
        { id: `gen-summary-${Date.now()}`, sender: "bot", type: "text", text: result.summary },
        {
          id: `gen-rooms-${Date.now()}`,
          sender: "bot",
          type: "rooms",
          rooms: result.rooms,
          extraInfo: `${result.extraInfo} Estimated cost: ${result.estimatedCost}. Vastu score: ${result.vastuScore}. ${result.nextStep}`,
        },
      ]);
    },
    onError: (error) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `gen-error-${Date.now()}`,
          sender: "bot",
          type: "text",
          text: error instanceof Error ? error.message : "AI planner failed. Please try again.",
        },
      ]);
    },
  });

  const chatMutation = useMutation({
    mutationFn: (message: string) => postJson<{ sessionId: string; reply: string }>("/api/ai-planner/chat", { sessionId, message }),
    onSuccess: ({ sessionId: nextSessionId, reply }) => {
      setSessionId(nextSessionId);
      setMessages((prev) => [...prev, { id: `bot-reply-${Date.now()}`, sender: "bot", type: "text", text: reply }]);
    },
    onError: (error) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-error-${Date.now()}`,
          sender: "bot",
          type: "text",
          text: error instanceof Error ? error.message : "AI chat failed. Please try again.",
        },
      ]);
    },
  });

  const isThinking = generateMutation.isPending || chatMutation.isPending;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const toggleSpecial = (room: string) => {
    setSpecials((prev) => (prev.includes(room) ? prev.filter((r) => r !== room) : [...prev, room]));
  };

  const toggleFeature = (feat: string) => {
    setFeatures((prev) => (prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]));
  };

  const applyPreset = (preset: string) => {
    if (preset === "3BHK Family Layout") {
      setBhk("3 BHK");
      setKitchen("Modular - open");
      setSpecials(["Pooja room", "Study room"]);
      setFeatures(["Solar panels", "Rainwater harvesting"]);
      setVastu("Yes - full Vastu");
      setPlotSize("1500");
      setBudget("65,00,000");
    } else if (preset === "Modern Luxury Villa") {
      setBhk("4 BHK");
      setKitchen("Modular - open");
      setSpecials(["Home office", "Gym", "Home theatre"]);
      setFeatures(["Solar panels", "EV charging", "Smart home / IoT", "Swimming pool"]);
      setVastu("Yes - full Vastu");
      setPlotSize("2400");
      setBudget("1,20,00,000");
    } else if (preset === "Rental Optimized") {
      setBhk("5 BHK+");
      setKitchen("Traditional");
      setSpecials(["Guest room"]);
      setFeatures(["Smart home / IoT"]);
      setVastu("Partial - entrance");
      setPlotSize("2000");
      setBudget("85,00,000");
    } else if (preset === "Vastu Friendly") {
      setBhk("3 BHK");
      setKitchen("Semi-open");
      setSpecials(["Pooja room"]);
      setFeatures(["Solar panels"]);
      setVastu("Yes - full Vastu");
      setPlotSize("1800");
      setBudget("75,00,000");
    }
  };

  const progress = Math.round(((3 + (plotSize ? 1 : 0) + (budget ? 1 : 0)) / 5) * 100);

  const lifestyleItems = [
    { name: "Nature Lover", type: "feature", value: "Terrace garden", image: "/images/drone_view.png", filter: "saturate(1.8) contrast(1.2) hue-rotate(85deg)", overlay: "from-green-600/30 to-transparent" },
    { name: "Work From Home", type: "special", value: "Home office", image: "/images/walkthrough_preview.png", filter: "saturate(1.4) contrast(1.1) hue-rotate(200deg)", overlay: "from-blue-600/30 to-transparent" },
    { name: "Entertainment", type: "special", value: "Home theatre", image: "/images/villa_render.png", filter: "saturate(1.9) contrast(1.3) hue-rotate(260deg)", overlay: "from-fuchsia-600/30 to-transparent" },
    { name: "Minimalist", type: "feature", value: "Smart home / IoT", image: "/images/walkthrough_preview.png", filter: "saturate(1.5) contrast(1.1) hue-rotate(150deg)", overlay: "from-teal-600/30 to-transparent" },
    { name: "Luxury Living", type: "feature", value: "Swimming pool", image: "/images/villa_render.png", filter: "saturate(1.8) contrast(1.1) hue-rotate(35deg)", overlay: "from-yellow-600/30 to-transparent" }
  ];

  const handleToggleLifestyle = (item: typeof lifestyleItems[0]) => {
    if (item.type === "special") {
      toggleSpecial(item.value);
    } else {
      toggleFeature(item.value);
    }
  };

  const isLifestyleActive = (item: typeof lifestyleItems[0]) => {
    if (item.type === "special") {
      return specials.includes(item.value);
    }
    return features.includes(item.value);
  };

  const get3DIsometricPlan = () => {
    if (bhk === "2 BHK") {
      return {
        image: "/images/floor_plan.png",
        label: "2 BHK BLUEPRINT CONCEPT",
        filter: "hue-rotate(190deg) saturate(1.8) contrast(1.1)"
      };
    }
    if (bhk === "4 BHK") {
      return {
        image: "/images/walkthrough_preview.png",
        label: "4 BHK DUPLEX CONCEPT",
        filter: "hue-rotate(250deg) saturate(1.5) contrast(1.2)"
      };
    }
    if (bhk === "5 BHK+") {
      return {
        image: "/images/villa_render.png",
        label: "5 BHK ESTATE MODEL",
        filter: "hue-rotate(60deg) saturate(1.6) contrast(1.1)"
      };
    }
    return {
      image: "/images/floor_plan_3d.png",
      label: "3 BHK ISOMETRIC 3D CONCEPT",
      filter: "none"
    };
  };

  const currentIsometric = get3DIsometricPlan();

  return (
    <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] text-[#111111]">
      
      {/* LEFT PANEL: CONFIGURATION */}
      <div className="space-y-8">
        
        {/* 1. CONFIGURATION HERO WITH TRANSLUCENT OVERLAY CARD */}
        <div className="relative aspect-[21/9] w-full rounded-[24px] overflow-hidden group shadow-[0_8px_30px_rgba(0,0,0,0.02)] bg-[#FAFAF8] border border-[#E5E7EB]">
          <img 
            src="/images/villa_render.png" 
            alt="Villa Concept Render" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ filter: "saturate(1.2) contrast(1.05)" }}
          />
          <div className="absolute inset-0 bg-black/[0.08]" />

          {/* Translucent overlay card */}
          <div className="absolute top-4 left-5 bottom-4 w-72 bg-white/95 backdrop-blur-md rounded-[16px] p-5 border border-white/20 text-[#111111] flex flex-col justify-between z-10 shadow-lg">
            <div className="space-y-3.5">
              <div>
                <span className="text-[8px] font-mono font-bold text-[#D6A34A] uppercase tracking-widest block">Preferences Completeness</span>
                <div className="font-sans text-3xl font-extrabold text-[#111111] mt-1.5 leading-none">{progress}%</div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 w-full bg-[#E5E7EB] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#D6A34A] transition-all duration-500 ease-out" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Quick Presets inside hero */}
            <div className="space-y-1.5 pt-3 border-t border-[#E5E7EB]">
              <span className="text-[7px] font-mono font-bold text-[#6B7280] uppercase tracking-widest block">Quick Presets</span>
              <div className="grid grid-cols-2 gap-1">
                {[
                  { id: "3BHK Family Layout", label: "3BHK" },
                  { id: "Modern Luxury Villa", label: "Luxury" },
                  { id: "Rental Optimized", label: "Rental" },
                  { id: "Vastu Friendly", label: "Vastu" }
                ].map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => applyPreset(preset.id)}
                    className="font-inter text-[8px] font-bold border border-[#E5E7EB] bg-white text-[#111111] py-0.5 px-1.5 rounded-md hover:bg-[#FAFAF8] cursor-pointer text-left transition-all whitespace-nowrap flex items-center gap-0.5"
                  >
                    <span>⚡</span> {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. HOME CONFIGURATION CARD */}
        <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] space-y-6">
          <h3 className="font-sans text-base font-bold text-[#111111] flex items-center gap-2">
            🏡 <span>Home Configuration</span>
          </h3>

          {/* Bedroom visual cards */}
          <div>
            <label className="block font-inter text-xs font-bold text-[#111111] mb-3">How many bedrooms?</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { name: "2 BHK", image: "/images/drone_view.png", filter: "saturate(1.5) contrast(1.1) hue-rotate(180deg)", overlay: "from-blue-500/25 to-transparent", textClass: "text-blue-700" },
                { name: "3 BHK", image: "/images/walkthrough_preview.png", filter: "saturate(1.6) contrast(1.15) hue-rotate(80deg)", overlay: "from-emerald-500/25 to-transparent", textClass: "text-[#22C55E]" },
                { name: "4 BHK", image: "/images/villa_render.png", filter: "saturate(1.5) contrast(1.1) hue-rotate(240deg)", overlay: "from-purple-500/25 to-transparent", textClass: "text-purple-700" },
                { name: "5 BHK+", image: "/images/villa_render.png", filter: "saturate(1.8) contrast(1.05) hue-rotate(20deg)", overlay: "from-amber-500/25 to-transparent", textClass: "text-[#D6A34A]" }
              ].map((item) => {
                const active = bhk === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setBhk(item.name)}
                    className={`flex flex-col text-center rounded-xl overflow-hidden border transition-all cursor-pointer shadow-sm relative ${
                      active ? "border-[#D6A34A] bg-[#D6A34A]/5" : "border-[#E5E7EB] hover:border-[#D6A34A]/30"
                    }`}
                  >
                    <div className="aspect-[1.5] w-full overflow-hidden bg-[#FAFAF8] relative border-b border-[#E5E7EB]">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover" 
                        style={{ filter: item.filter }}
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${item.overlay} opacity-40`} />
                      {active && (
                        <span className="absolute top-1.5 right-1.5 size-4.5 bg-[#D6A34A] text-white border border-white rounded-full flex items-center justify-center text-[9px] font-bold">
                          ✓
                        </span>
                      )}
                    </div>
                    <div className={`py-2.5 font-inter text-[10px] font-bold ${active ? "text-[#111111]" : "text-[#6B7280]"}`}>
                      {item.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kitchen visual cards */}
          <div>
            <label className="block font-inter text-xs font-bold text-[#111111] mb-3">Kitchen preference</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "Modular - open", image: "/images/walkthrough_preview.png", filter: "saturate(1.7) contrast(1.1) hue-rotate(340deg)", overlay: "from-orange-500/25 to-transparent", textClass: "text-orange-700" },
                { name: "Traditional", image: "/images/construction_site.png", filter: "saturate(1.4) contrast(1.1) hue-rotate(310deg)", overlay: "from-red-500/25 to-transparent", textClass: "text-red-700" },
                { name: "Semi-open", image: "/images/walkthrough_preview.png", filter: "saturate(1.5) contrast(1.1) hue-rotate(120deg)", overlay: "from-teal-500/25 to-transparent", textClass: "text-[#22C55E]" }
              ].map((item) => {
                const active = kitchen === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setKitchen(item.name)}
                    className={`flex flex-col text-left rounded-xl overflow-hidden border transition-all cursor-pointer shadow-sm relative ${
                      active ? "border-[#D6A34A] bg-[#D6A34A]/5" : "border-[#E5E7EB] hover:border-[#D6A34A]/30"
                    }`}
                  >
                    <div className="aspect-[1.8] w-full overflow-hidden bg-[#FAFAF8] relative border-b border-[#E5E7EB]">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover" 
                        style={{ filter: item.filter }}
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${item.overlay} opacity-40`} />
                      {active && (
                        <span className="absolute top-1.5 right-1.5 size-4.5 bg-[#D6A34A] text-white border border-white rounded-full flex items-center justify-center text-[9px] font-bold">
                          ✓
                        </span>
                      )}
                    </div>
                    <div className={`p-2.5 font-inter text-[10px] font-bold ${active ? "text-[#111111]" : "text-[#6B7280]"}`}>
                      {item.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. LIFESTYLE CONFIGURATOR IMAGE CARDS */}
        <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] space-y-4">
          <h3 className="font-sans text-base font-bold text-[#111111] flex items-center gap-2">
            🌿 <span>Lifestyle Preferences</span>
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {lifestyleItems.map((item) => {
              const active = isLifestyleActive(item);
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleToggleLifestyle(item)}
                  className={`flex flex-col text-left rounded-xl overflow-hidden border transition-all cursor-pointer shadow-sm relative ${
                    active ? "border-[#D6A34A] bg-[#D6A34A]/5" : "border-[#E5E7EB] hover:border-[#D6A34A]/30"
                  }`}
                >
                  <div className="aspect-[1.2] w-full overflow-hidden bg-[#FAFAF8] relative border-b border-[#E5E7EB]">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover" 
                      style={{ filter: item.filter }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${item.overlay} opacity-40`} />
                    {active && (
                      <span className="absolute top-1.5 right-1.5 size-4.5 bg-[#D6A34A] text-white border border-white rounded-full flex items-center justify-center text-[9px] font-bold">
                        ✓
                      </span>
                    )}
                  </div>
                  <div className="p-2 font-inter text-[9px] font-extrabold text-[#6B7280] truncate">
                    {item.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. PLOT & VASTU INPUTS CARD */}
        <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] space-y-5">
          <h3 className="font-sans text-sm font-bold text-[#6B7280] uppercase tracking-widest font-mono">
            Plot Size, Budget & Vastu Compliance
          </h3>
          
          <div className="grid gap-4 sm:grid-cols-3 pt-2">
            <div>
              <label className="block font-inter text-[10px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">Plot SQFT</label>
              <input
                className="h-11 w-full rounded-[16px] border border-[#E5E7EB] bg-white px-3 font-mono text-xs text-[#111111] outline-none focus:border-[#D6A34A] font-bold transition-all shadow-sm"
                onChange={(e) => setPlotSize(e.target.value)}
                placeholder="e.g. 1800"
                type="number"
                value={plotSize}
              />
            </div>
            <div>
              <label className="block font-inter text-[10px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">Approx Budget</label>
              <input
                className="h-11 w-full rounded-[16px] border border-[#E5E7EB] bg-white px-3 font-mono text-xs text-[#111111] outline-none focus:border-[#D6A34A] font-bold transition-all shadow-sm"
                onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g. 75,00,000"
                type="text"
                value={budget}
              />
            </div>
            <div>
              <label className="block font-inter text-[10px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">Vastu Compliance</label>
              <select
                className="h-11 w-full rounded-[16px] border border-[#E5E7EB] bg-white px-3 font-inter text-xs text-[#111111] outline-none focus:border-[#D6A34A] font-bold transition-all shadow-sm"
                onChange={(e) => setVastu(e.target.value)}
                value={vastu}
              >
                <option value="Yes - full Vastu">100% Full Vastu</option>
                <option value="Partial - entrance">Partial Vastu</option>
                <option value="No">Non Compliant</option>
              </select>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT PANEL: COPILOT & SUGGESTIONS */}
      <div className="space-y-8">
        
        {/* AI DESIGN COPILOT CARD */}
        <aside className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] space-y-4 overflow-hidden relative">
          <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 relative z-10">
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg text-[#111111]">
                <Bot className="size-4.5" />
              </span>
              <div>
                <h4 className="text-xs font-bold leading-none text-[#111111]">AI Design Copilot</h4>
                <span className="text-[8px] text-[#6B7280] font-mono tracking-wider uppercase">READY</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20 rounded-full text-[9px] font-bold uppercase font-mono shadow-sm">
              ● ACTIVE
            </span>
          </div>

          {/* Intro Chat bubble */}
          <div className="bg-[#FAFAF8] rounded-[16px] p-4 border border-[#E5E7EB] text-xs text-[#6B7280] leading-relaxed font-inter relative z-10 shadow-sm">
            <p>Hello! I'm your Grihabandhu AI planner. Select your preferences on the left and hit Generate AI home plan. I'll create a custom home concept for your plot.</p>
            <span className="text-[8px] text-[#6B7280]/75 block mt-2 font-mono">10:33 AM</span>
          </div>

          {/* DYNAMIC 3D ISOMETRIC FLOOR PLAN CONCEPT BASED ON CONFIGURATION */}
          <div className="rounded-[16px] overflow-hidden border border-[#E5E7EB] relative bg-white aspect-[1.3] flex items-center justify-center relative z-10">
            <img 
              src={currentIsometric.image} 
              alt={currentIsometric.label} 
              className="w-full h-full object-cover transition-all duration-500" 
              style={{ filter: currentIsometric.filter }}
            />
            <div className="absolute top-3 left-3 bg-[#111111]/85 text-white text-[8.5px] font-mono px-2.5 py-0.5 rounded font-bold uppercase shadow-sm border border-white/10">
              {currentIsometric.label}
            </div>
          </div>

          {/* Primary CTA button */}
          <div className="space-y-2 relative z-10 pt-2">
            <button
              onClick={() => generateMutation.mutate()}
              disabled={isThinking}
              className="w-full flex items-center justify-center gap-2 rounded-[16px] bg-[#111111] hover:opacity-90 text-white h-12 text-xs font-bold font-inter uppercase tracking-wide cursor-pointer transition-all shadow-sm disabled:opacity-50 pt-0.5"
            >
              {generateMutation.isPending ? (
                <>
                  <RefreshCw className="size-4 animate-spin" /> Drafting Layout...
                </>
              ) : (
                <>
                  <Sparkles className="size-4 text-[#D6A34A]" /> Generate AI Home Plan
                </>
              )}
            </button>
            <div className="text-[8px] text-[#6B7280] text-center font-mono">
              Takes ~30 seconds
            </div>
          </div>

        </aside>

        {/* INSPIRATION CARD */}
        <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] space-y-3.5 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2 relative z-10">
            <h4 className="font-sans text-xs font-bold text-[#6B7280] uppercase tracking-widest font-mono flex items-center gap-1.5">
              💡 Design Inspiration
            </h4>
            <span className="text-[10px] text-[#D6A34A] font-bold hover:underline cursor-pointer">View All</span>
          </div>

          {/* Horizontal layout previews styled colorful */}
          <div className="grid grid-cols-3 gap-2 relative z-10">
            <img src="/images/walkthrough_preview.png" style={{ filter: "saturate(1.7) contrast(1.1) hue-rotate(80deg)" }} alt="Inspiration 1" className="w-full aspect-[1.4] object-cover rounded-lg border border-[#E5E7EB]" />
            <img src="/images/villa_render.png" style={{ filter: "saturate(1.5) contrast(1.1) hue-rotate(230deg)" }} alt="Inspiration 2" className="w-full aspect-[1.4] object-cover rounded-lg border border-[#E5E7EB]" />
            <img src="/images/walkthrough_preview.png" style={{ filter: "saturate(1.8) contrast(1.2) hue-rotate(150deg)" }} alt="Inspiration 3" className="w-full aspect-[1.4] object-cover rounded-lg border border-[#E5E7EB]" />
          </div>
          
          {/* Pagination indicators dots */}
          <div className="flex items-center justify-center gap-1.5 pt-1 relative z-10">
            <span className="size-1.5 rounded-full bg-[#D6A34A]" />
            <span className="size-1.5 rounded-full bg-neutral-200" />
            <span className="size-1.5 rounded-full bg-neutral-200" />
          </div>
        </div>

        {/* SMART SUGGESTIONS CARD */}
        <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] space-y-3 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
          <h4 className="font-sans text-xs font-bold text-[#6B7280] uppercase tracking-widest font-mono flex items-center gap-1.5 border-b border-[#E5E7EB] pb-2 relative z-10">
            🧠 Smart Suggestions
          </h4>

          <div className="space-y-2 font-inter text-xs text-[#6B7280] relative z-10 pt-2">
            {[
              { title: "Add an extra window in the living room", sub: "Improves natural light by 42%", badge: "+42% Light", color: "bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20" },
              { title: "Consider cross ventilation in kitchen", sub: "Enhances air circulation", badge: "Better Air Flow", color: "bg-blue-500/10 text-blue-800 border-blue-500/20" },
              { title: "East facing entrance is auspicious", sub: "Vastu friendly orientation", badge: "Vastu Benefit", color: "bg-[#D6A34A]/10 text-[#D6A34A] border-[#D6A34A]/20" }
            ].map((sug, i) => (
              <div key={i} className="p-3 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl flex items-center justify-between gap-3 shadow-inner">
                <div>
                  <strong className="text-[10px] font-bold text-[#111111] block leading-tight">{sug.title}</strong>
                  <span className="text-[9px] text-[#6B7280] block mt-0.5 leading-none">{sug.sub}</span>
                </div>
                <span className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 uppercase ${sug.color}`}>
                  {sug.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
