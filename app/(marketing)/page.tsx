"use client";

import { useState } from "react";
import { 
  Check, 
  X, 
  Star, 
  Camera, 
  Code, 
  User, 
  Lock, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  CheckCircle,
  Eye
} from "lucide-react";
import Link from "next/link";

export default function MarketingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Stateful interactive mockup controls
  const [activeTab, setActiveTab] = useState<"planner" | "monitor" | "escrow" | "directory">("planner");
  const [mockLayoutGrid, setMockLayoutGrid] = useState("CENTER");
  const [mockActiveCam, setMockActiveCam] = useState("CAMERA 1");
  const [mockNightVision, setMockNightVision] = useState("AUTO");
  const [mockAutoRelease, setMockAutoRelease] = useState(true);
  const [mockPrimaryContact, setMockPrimaryContact] = useState("AMIT KUMAR");

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      setSubmitted(false);
    } else {
      setSubmitted(true);
      setErrorMsg("");
      // Clear input after a short delay
      setTimeout(() => {
        setEmail("");
      }, 2000);
    }
  };

  const steps = [
    {
      num: "01",
      title: "AI DESIGN STUDIO",
      desc: "Configure your budget, plot dimensions, and spatial preferences. Our system instantly compiles architect-grade 2D layouts and Vastu-compliant structures."
    },
    {
      num: "02",
      title: "ESCROWED MILESTONES",
      desc: "Lock construction capital in secure digital escrow. Funding is released automatically only when our field engineers verify physical site progress."
    },
    {
      num: "03",
      title: "STREAMED SITE DELIVERY",
      desc: "Watch your dream home rise. Monitor raw material checks, soil testing logs, and daily progress via dual-camera HD live feeds."
    }
  ];

  return (
    <main className="bg-[#ffffff] text-[#171e19] overflow-x-hidden pt-20">
      
      {/* HERO SECTION WITH WAITLIST CAPTURE */}
      <section id="hero" className="w-full min-h-[85vh] flex flex-col items-center justify-center text-center px-4 md:px-8 relative border-b border-[#171e19]/10 py-20 overflow-hidden">
        
        {/* Hero Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none brightness-[0.98]"
          style={{ backgroundImage: "url('/images/villa_render.png')" }}
        />
        
        {/* Modern premium glassmorphism overlay for text readability */}
        <div className="absolute inset-0 bg-white/85 backdrop-blur-[2.5px] pointer-events-none" />

        {/* Graph Paper Background Style */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#171e1906_1px,transparent_1px),linear-gradient(to_bottom,#171e1906_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
        
        <div className="w-full max-w-4xl flex flex-col items-center z-10">
          <span className="font-satoshi text-xs font-bold text-[#ffe17c] bg-[#171e19] px-3.5 py-1 rounded-full uppercase tracking-widest mb-6 animate-pulse">
            THE NEW SYSTEM IS READY
          </span>
          
          <h1 className="font-anton text-6xl md:text-8xl uppercase tracking-tight text-[#171e19] leading-none mb-6">
            BUILD YOUR HOME.<br/>
            WITHOUT THE ANARCHY.
          </h1>
          
          <p className="font-satoshi text-base md:text-xl text-[#171e19]/80 max-w-2xl mb-10 font-medium">
            AI designs, secure milestone escrows, and direct site camera feeds. Grihabandhu unifies your entire construction journey into a single premium interface.
          </p>

          {/* Waitlist Box */}
          <div className="w-full max-w-md bg-white border-2 border-[#171e19] p-6 shadow-[4px_4px_0px_#171e19] hover:shadow-[6px_6px_0px_#171e19] transition-all rounded-xl">
            <form onSubmit={handleWaitlistSubmit} className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow border-2 border-[#171e19] px-4 py-3 rounded-lg font-satoshi text-sm focus:outline-none focus:bg-[#ffe17c]/5 font-semibold placeholder:text-[#171e19]/30"
              />
              <button 
                type="submit" 
                className="bg-[#ffe17c] text-[#171e19] font-anton border-2 border-[#171e19] px-6 py-3 rounded-lg uppercase tracking-wider text-sm hover:bg-[#171e19] hover:text-white transition-colors duration-200 cursor-pointer"
              >
                JOIN WAITLIST
              </button>
            </form>
            
            {/* Interactive Feedback */}
            {submitted && (
              <p className="font-anton text-sm uppercase text-[#171e19] mt-4 tracking-wider bg-[#ffe17c]/20 py-2 px-4 rounded border border-[#ffe17c]">
                ✔ YOU'RE ON THE LIST. PREPARE FOR SEAMLESS CONSTRUCTION.
              </p>
            )}
            {errorMsg && (
              <p className="font-satoshi text-sm font-semibold text-red-600 mt-4">
                ⚠ {errorMsg}
              </p>
            )}
          </div>

          {/* Abstract UI Mockup */}
          <div className="w-full max-w-5xl mt-16 border border-[#171e19]/10 rounded-xl overflow-hidden bg-white shadow-2xl card-transition hover:translate-y-[-4px] text-left">
            
            {/* Browser Header Bar */}
            <div className="bg-[#f8f9fa] border-b border-[#171e19]/10 px-6 py-4 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="size-3.5 rounded-full bg-[#ff5f56]" />
                <span className="size-3.5 rounded-full bg-[#ffbd2e]" />
                <span className="size-3.5 rounded-full bg-[#27c93f]" />
              </div>
              <div className="font-satoshi text-xs font-bold uppercase tracking-wider text-[#171e19]/40 select-none">
                grihabandhu-core-planner-v1.4.2
              </div>
              <div className="w-10 h-3.5" />
            </div>

            {/* Browser Body Workspace Grid */}
            <div className="grid grid-cols-12 h-[450px]">
              
              {/* Sidebar */}
              <div className="col-span-3 bg-[#f8f9fa] border-r border-[#171e19]/10 p-4 hidden md:flex flex-col gap-3 font-satoshi text-xs font-semibold text-[#171e19]/80">
                <button
                  type="button"
                  onClick={() => setActiveTab("planner")}
                  className={`w-full text-left px-3 py-2 flex items-center gap-2 rounded transition-colors cursor-pointer ${
                    activeTab === "planner" ? "bg-[#ffe17c]/20 border border-[#ffe17c] text-[#171e19]" : "hover:bg-[#171e19]/5 border border-transparent text-[#171e19]/60"
                  }`}
                >
                  <Layers className="size-4" /> AI Planner
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("monitor")}
                  className={`w-full text-left px-3 py-2 flex items-center gap-2 rounded transition-colors cursor-pointer ${
                    activeTab === "monitor" ? "bg-[#ffe17c]/20 border border-[#ffe17c] text-[#171e19]" : "hover:bg-[#171e19]/5 border border-transparent text-[#171e19]/60"
                  }`}
                >
                  <Camera className="size-4" /> Live Site Monitor
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("escrow")}
                  className={`w-full text-left px-3 py-2 flex items-center gap-2 rounded transition-colors cursor-pointer ${
                    activeTab === "escrow" ? "bg-[#ffe17c]/20 border border-[#ffe17c] text-[#171e19]" : "hover:bg-[#171e19]/5 border border-transparent text-[#171e19]/60"
                  }`}
                >
                  <Code className="size-4" /> Escrow Contracts
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("directory")}
                  className={`w-full text-left px-3 py-2 flex items-center gap-2 rounded transition-colors cursor-pointer ${
                    activeTab === "directory" ? "bg-[#ffe17c]/20 border border-[#ffe17c] text-[#171e19]" : "hover:bg-[#171e19]/5 border border-transparent text-[#171e19]/60"
                  }`}
                >
                  <User className="size-4" /> Team Directory
                </button>
                
                <div className="mt-auto border-t border-[#171e19]/10 pt-4">
                  <div className="text-[10px] text-[#171e19]/40 uppercase tracking-wider mb-2">SYSTEM CLOUD STATE</div>
                  <div className="flex items-center gap-1.5 text-emerald-600 font-mono text-[10px]">
                    <span className="size-2 bg-emerald-500 rounded-full animate-pulse" />
                    SECURE_STREAM_CONNECTED
                  </div>
                </div>
              </div>

              {/* Main Canvas Area */}
              <div className="col-span-12 md:col-span-6 bg-[#f1f3f5] p-8 flex items-center justify-center relative overflow-hidden">
                {/* Canvas grid helper */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#b7c6c215_1px,transparent_1px),linear-gradient(to_bottom,#b7c6c215_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
                
                {activeTab === "planner" && (
                  <>
                    {/* Centered Software Card */}
                    <div className={`bg-white p-6 rounded-lg shadow-xl border border-[#171e19]/5 max-w-sm w-full relative z-10 transition-all duration-300 transform scale-100 flex flex-col ${
                      mockLayoutGrid === "LEFT" ? "mr-auto" : mockLayoutGrid === "RIGHT" ? "ml-auto" : "mx-auto"
                    }`}>
                      <div className="flex justify-between items-start mb-4">
                        <span className="font-anton text-xs tracking-wider bg-[#ffe17c] text-[#171e19] px-2 py-0.5 rounded">
                          PATNA_VILLA
                        </span>
                        <span className="text-[10px] font-mono text-[#171e19]/40">GRB-9021-V</span>
                      </div>
                      
                      <div className="h-6 w-3/4 bg-[#171e19] rounded mb-3" />
                      <div className="h-4 w-1/2 bg-[#ffe17c]/50 rounded mb-4" />
                      
                      <div className="space-y-2 mt-6">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>Soil Testing</span>
                          <span className="text-emerald-600">PASSED</span>
                        </div>
                        <div className="h-2 w-full bg-[#f1f3f5] rounded-full overflow-hidden">
                          <div className="h-full w-full bg-emerald-500" />
                        </div>

                        <div className="flex justify-between text-xs font-semibold mt-3">
                          <span>Foundation Plinth</span>
                          <span className="text-[#ffe17c] font-bold">IN_PROGRESS</span>
                        </div>
                        <div className="h-2 w-full bg-[#f1f3f5] rounded-full overflow-hidden">
                          <div className="h-full w-[45%] bg-[#171e19]" />
                        </div>
                      </div>
                    </div>

                    {/* Floating cursor icon with label */}
                    <div className="absolute top-[35%] left-[55%] flex items-center gap-2 pointer-events-none select-none z-20 animate-bounce">
                      <svg className="size-6 text-[#171e19] fill-[#171e19]" viewBox="0 0 24 24">
                        <path d="M4 2v18l5-5h8l-13-13z" />
                      </svg>
                      <span className="bg-[#171e19] text-white text-[10px] font-bold px-2 py-1 rounded shadow-md font-satoshi uppercase tracking-wider">
                        RANJAN_O (PM)
                      </span>
                    </div>
                  </>
                )}

                {activeTab === "monitor" && (
                  <>
                    {/* Live Stream Viewfinder Mockup */}
                    <div className="bg-[#101311] border-2 border-[#ffe17c] rounded-lg shadow-xl max-w-sm w-full h-[300px] relative z-10 flex flex-col justify-between p-4 overflow-hidden text-white font-mono">
                      {/* Grid lines inside monitor */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0c_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0c_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
                      
                      {/* Viewfinder corners */}
                      <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-[#ffe17c]" />
                      <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-[#ffe17c]" />
                      <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-[#ffe17c]" />
                      <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-[#ffe17c]" />

                      {/* Header row */}
                      <div className="flex justify-between items-center relative z-20">
                        <div className="flex items-center gap-1.5 text-xs text-red-500 font-bold">
                          <span className="size-2 bg-red-600 rounded-full animate-ping" />
                          <span>REC</span>
                        </div>
                        <span className="text-[9px] bg-white/10 px-2 py-0.5 rounded text-[#ffe17c] font-bold uppercase tracking-wider">
                          {mockActiveCam}
                        </span>
                      </div>

                      {/* Center Crosshair */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-8 flex items-center justify-center pointer-events-none z-10">
                        <div className="w-4 h-0.5 bg-[#ffe17c]/50" />
                        <div className="h-4 w-0.5 bg-[#ffe17c]/50 absolute" />
                        <div className="size-2 rounded-full border border-[#ffe17c]/50 absolute" />
                      </div>

                      {/* Schematic building overlay */}
                      <div className="w-2/3 h-1/2 border border-dashed border-[#ffe17c]/20 absolute top-1/4 left-[16.6%] flex flex-col justify-end p-2 z-0 mx-auto opacity-70">
                        <div className="h-6 w-full border-t border-[#ffe17c]/30 flex justify-around">
                          <div className="w-3 h-4 border-l border-r border-[#ffe17c]/20" />
                          <div className="w-3 h-4 border-l border-r border-[#ffe17c]/20" />
                        </div>
                        <div className="text-[7px] text-center text-[#ffe17c]/40 font-mono">FACADE SCHEMATIC // OVERLAY</div>
                      </div>

                      {/* Footer Row */}
                      <div className="flex justify-between items-end relative z-20 text-[8px] tracking-wider text-white/60">
                        <div className="flex flex-col">
                          <span>1080P // 30 FPS</span>
                          <span className="text-[#ffe17c] font-bold">NIGHT_VISION: {mockNightVision}</span>
                        </div>
                        <div className="text-right">
                          <span>2 VIEWERS</span>
                          <br />
                          <span>02-JUL-26</span>
                        </div>
                      </div>
                    </div>

                    {/* Floating cursor */}
                    <div className="absolute top-[28%] left-[24%] flex items-center gap-2 pointer-events-none select-none z-20 animate-bounce">
                      <svg className="size-6 text-white fill-white" viewBox="0 0 24 24">
                        <path d="M4 2v18l5-5h8l-13-13z" />
                      </svg>
                      <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md font-satoshi uppercase tracking-wider">
                        SURESH_R (ENG)
                      </span>
                    </div>
                  </>
                )}

                {activeTab === "escrow" && (
                  <>
                    {/* Escrow Contract Card */}
                    <div className="bg-white p-6 rounded-lg shadow-xl border border-[#171e19]/5 max-w-sm w-full relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className="font-anton text-xs tracking-wider bg-[#171e19] text-white px-2 py-0.5 rounded">
                          ESCROW_WALLET
                        </span>
                        <span className="inline-flex items-center gap-1 text-[8px] bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded font-bold">
                          <Lock className="size-2" /> SECURED
                        </span>
                      </div>

                      <div className="text-center bg-[#f8f9fa] py-3 rounded border border-[#171e19]/5 mb-4">
                        <div className="text-[9px] text-[#171e19]/50 font-bold uppercase">Total Project Escrow Balance</div>
                        <div className="font-anton text-2xl text-[#171e19] mt-0.5">₹1,20,00,000</div>
                      </div>

                      <div className="space-y-2.5 font-satoshi">
                        <div className="flex items-center justify-between text-[10px] border-b border-[#f1f3f5] pb-1.5">
                          <span className="font-bold text-[#171e19]">1. Booking Amount</span>
                          <span className="font-semibold text-emerald-600 bg-emerald-100/60 px-1.5 py-0.5 rounded">Released (₹5L)</span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] border-b border-[#f1f3f5] pb-1.5">
                          <span className="font-bold text-[#171e19]">2. Foundation Plinth</span>
                          <span className="font-semibold text-amber-600 bg-amber-100/60 px-1.5 py-0.5 rounded flex items-center gap-1">
                            <Lock className="size-2.5" /> Funded (₹12L)
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-bold text-[#171e19]/40">3. GF Slab Casting</span>
                          <span className="font-semibold text-[#171e19]/30 bg-[#f1f3f5] px-1.5 py-0.5 rounded">Pending</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#171e19]/10 flex justify-between items-center text-[8px]">
                        <span className="text-[#171e19]/50 font-bold uppercase">Milestone Auto-Release</span>
                        <span className={`px-2 py-0.5 rounded font-bold ${
                          mockAutoRelease ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                        }`}>
                          {mockAutoRelease ? "ENABLED" : "DISABLED"}
                        </span>
                      </div>
                    </div>

                    {/* Floating cursor */}
                    <div className="absolute bottom-[28%] left-[62%] flex items-center gap-2 pointer-events-none select-none z-20 animate-bounce">
                      <svg className="size-6 text-[#171e19] fill-[#171e19]" viewBox="0 0 24 24">
                        <path d="M4 2v18l5-5h8l-13-13z" />
                      </svg>
                      <span className="bg-[#ffe17c] text-[#171e19] text-[10px] font-bold px-2 py-1 rounded shadow-md border border-[#171e19] font-satoshi uppercase tracking-wider">
                        AMIT_K (PM)
                      </span>
                    </div>
                  </>
                )}

                {activeTab === "directory" && (
                  <>
                    {/* Team Directory Card */}
                    <div className="bg-white p-5 rounded-lg shadow-xl border border-[#171e19]/5 max-w-sm w-full relative z-10">
                      <div className="flex justify-between items-center mb-4 border-b border-[#171e19]/10 pb-2">
                        <span className="font-anton text-xs tracking-wider text-[#171e19]">
                          PROJECT_TEAM
                        </span>
                        <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded uppercase">
                          4 Members Active
                        </span>
                      </div>

                      <div className="space-y-3 font-satoshi">
                        {[
                          { initials: "RO", name: "Ranjan Ojha", role: "Client / Owner", status: "ONLINE", color: "emerald", key: "RANJAN" },
                          { initials: "AK", name: "Amit Kumar", role: "Project Manager", status: "ON SITE", color: "amber", key: "AMIT KUMAR" },
                          { initials: "SR", name: "Suresh Rao", role: "Site Engineer", status: "ON SITE", color: "amber", key: "SURESH RAO" },
                          { initials: "PM", name: "Priya Mehta", role: "Lead Architect", status: "ONLINE", color: "emerald", key: "PRIYA MEHTA" }
                        ].map((member) => (
                          <div 
                            key={member.name} 
                            className={`flex items-center gap-3 p-1.5 rounded transition-colors ${
                              mockPrimaryContact === member.key ? "bg-[#ffe17c]/20 border border-[#ffe17c]/40" : "border border-transparent"
                            }`}
                          >
                            <span className="grid size-7 place-items-center rounded bg-[#ffe17c] text-xs font-bold text-[#171e19]">
                              {member.initials}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="text-[11px] font-bold text-[#171e19] truncate">{member.name}</div>
                              <div className="text-[8px] text-[#171e19]/50 uppercase font-semibold">{member.role}</div>
                            </div>
                            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                              member.color === "emerald" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                            }`}>
                              {member.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Floating cursor */}
                    <div className="absolute top-[48%] left-[70%] flex items-center gap-2 pointer-events-none select-none z-20 animate-bounce">
                      <svg className="size-6 text-[#171e19] fill-[#171e19]" viewBox="0 0 24 24">
                        <path d="M4 2v18l5-5h8l-13-13z" />
                      </svg>
                      <span className="bg-[#171e19] text-white text-[10px] font-bold px-2 py-1 rounded shadow-md font-satoshi uppercase tracking-wider">
                        PRIYA_M (ARCH)
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Properties Panel */}
              <div className="col-span-3 bg-[#f8f9fa] border-l border-[#171e19]/10 p-6 hidden md:flex flex-col gap-6 font-satoshi">
                
                {activeTab === "planner" && (
                  <>
                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">Display Font</label>
                      <div className="font-anton text-xl border border-[#171e19]/10 bg-white p-2.5 rounded uppercase tracking-wider select-none">
                        Anton Display
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">Layout Grid</label>
                      <div className="flex gap-1.5">
                        {["LEFT", "CENTER", "RIGHT"].map((align) => (
                          <button 
                            key={align} 
                            type="button"
                            onClick={() => setMockLayoutGrid(align)}
                            className={`flex-1 border text-[9px] font-bold py-1.5 rounded transition-colors cursor-pointer ${
                              align === mockLayoutGrid ? "bg-[#171e19] text-white border-[#171e19]" : "border-[#171e19]/10 bg-white hover:bg-[#171e19]/5 text-[#171e19]"
                            }`}
                          >
                            {align}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">Accent Hex Color</label>
                      <div className="flex items-center gap-3">
                        <span className="size-8 rounded border border-[#171e19]/15 bg-[#ffe17c] shrink-0" />
                        <span className="font-mono text-sm font-bold text-[#171e19]/80">#FFE17C</span>
                      </div>
                    </div>

                    <div className="mt-auto border-t border-[#171e19]/10 pt-4 text-center">
                      <Link 
                        href="/dashboard" 
                        className="inline-flex items-center gap-1.5 font-anton text-xs bg-[#ffe17c] text-[#171e19] border border-[#171e19] py-2.5 px-4 rounded-md w-full justify-center hover:bg-[#171e19] hover:text-white transition-colors"
                      >
                        DEPLOY SYSTEM <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </>
                )}

                {activeTab === "monitor" && (
                  <>
                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">Selected Camera</label>
                      <div className="flex flex-col gap-1.5">
                        {["CAMERA 1", "CAMERA 2", "CAMERA 3"].map((cam) => (
                          <button 
                            key={cam} 
                            type="button"
                            onClick={() => setMockActiveCam(cam)}
                            className={`border text-[9px] font-bold py-2 rounded transition-colors text-left px-3 cursor-pointer ${
                              cam === mockActiveCam ? "bg-[#171e19] text-white border-[#171e19]" : "border-[#171e19]/10 bg-white hover:bg-[#171e19]/5 text-[#171e19]"
                            }`}
                          >
                            {cam}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">Night Vision Mode</label>
                      <div className="flex gap-1">
                        {["AUTO", "ON", "OFF"].map((nv) => (
                          <button 
                            key={nv} 
                            type="button"
                            onClick={() => setMockNightVision(nv)}
                            className={`flex-1 border text-[9px] font-bold py-1.5 rounded transition-colors cursor-pointer ${
                              nv === mockNightVision ? "bg-[#171e19] text-white border-[#171e19]" : "border-[#171e19]/10 bg-white hover:bg-[#171e19]/5 text-[#171e19]"
                            }`}
                          >
                            {nv}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto border-t border-[#171e19]/10 pt-4 text-center">
                      <Link 
                        href="/live-monitor" 
                        className="inline-flex items-center gap-1.5 font-anton text-xs bg-[#ffe17c] text-[#171e19] border border-[#171e19] py-2.5 px-4 rounded-md w-full justify-center hover:bg-[#171e19] hover:text-white transition-colors"
                      >
                        OPEN FULL SCREEN HD <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </>
                )}

                {activeTab === "escrow" && (
                  <>
                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">Escrow Wallet Agent</label>
                      <div className="font-anton text-base border border-[#171e19]/10 bg-white p-2.5 rounded uppercase tracking-wider select-none">
                        ICICI Bank Corp
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">Milestone Auto-Release</label>
                      <div className="flex gap-1.5">
                        {[
                          { label: "ENABLED", value: true },
                          { label: "DISABLED", value: false }
                        ].map((item) => (
                          <button 
                            key={item.label} 
                            type="button"
                            onClick={() => setMockAutoRelease(item.value)}
                            className={`flex-1 border text-[9px] font-bold py-2 rounded transition-colors cursor-pointer ${
                              item.value === mockAutoRelease ? "bg-emerald-600 text-white border-emerald-600 font-bold" : "border-[#171e19]/10 bg-white hover:bg-[#171e19]/5 text-[#171e19]"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">RERA Compliance Key</label>
                      <div className="font-mono text-[9px] text-[#171e19]/60 bg-white border border-[#171e19]/10 p-2 rounded truncate">
                        GRB-BIHAR-2026-REG-9021
                      </div>
                    </div>

                    <div className="mt-auto border-t border-[#171e19]/10 pt-4 text-center">
                      <Link 
                        href="/payments" 
                        className="inline-flex items-center gap-1.5 font-anton text-xs bg-[#ffe17c] text-[#171e19] border border-[#171e19] py-2.5 px-4 rounded-md w-full justify-center hover:bg-[#171e19] hover:text-white transition-colors"
                      >
                        MANAGE PROJECT CAPITAL <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </>
                )}

                {activeTab === "directory" && (
                  <>
                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">Primary Contact</label>
                      <div className="flex flex-col gap-1.5">
                        {["AMIT KUMAR", "SURESH RAO", "PRIYA MEHTA"].map((contact) => (
                          <button 
                            key={contact} 
                            type="button"
                            onClick={() => setMockPrimaryContact(contact)}
                            className={`border text-[9px] font-bold py-2 rounded transition-colors text-left px-3 cursor-pointer ${
                              contact === mockPrimaryContact ? "bg-[#171e19] text-white border-[#171e19]" : "border-[#171e19]/10 bg-white hover:bg-[#171e19]/5 text-[#171e19]"
                            }`}
                          >
                            {contact} (PM/ENG/ARCH)
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#171e19]/40 uppercase tracking-widest mb-2">Directory Scope</label>
                      <div className="text-[10px] font-semibold text-[#171e19]/60 select-none leading-relaxed">
                        All project contractors, safety leads, and legal consults are verified on dashboard.
                      </div>
                    </div>

                    <div className="mt-auto border-t border-[#171e19]/10 pt-4 text-center">
                      <Link 
                        href="/dashboard" 
                        className="inline-flex items-center gap-1.5 font-anton text-xs bg-[#ffe17c] text-[#171e19] border border-[#171e19] py-2.5 px-4 rounded-md w-full justify-center hover:bg-[#171e19] hover:text-white transition-colors"
                      >
                        DIAL TEAM DIRECTORY <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </>
                )}

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PROBLEM-SOLUTION CONTRAST SECTION */}
      <section id="contrast" className="w-full flex flex-col lg:flex-row border-b border-[#171e19]/10">
        
        {/* The Old Way (Problem) */}
        <div className="flex-1 bg-[#171e19] text-[#b7c6c2] py-12 px-6 md:px-12 flex flex-col items-start justify-start">
          <span className="font-anton text-sm tracking-widest text-[#ffe17c] bg-[#ffe17c]/10 px-2.5 py-0.5 mb-4">
            THE ANARCHY
          </span>
          <h2 className="font-anton text-3xl md:text-5xl uppercase text-white leading-none mb-6">
            THE OLD WAY.
          </h2>
          
          <ul className="space-y-5 w-full max-w-lg font-satoshi">
            <li className="flex items-start gap-3">
              <span className="grid size-6 place-items-center bg-[#ffe17c]/10 text-red-500 rounded-full shrink-0 mt-0.5">
                <X className="size-3.5 text-red-500" />
              </span>
              <div>
                <h4 className="font-bold text-white text-base">Hidden Vendor Kickbacks</h4>
                <p className="text-xs text-[#b7c6c2]/75 mt-0.5 leading-relaxed">
                  Contractors markup structural materials by 15-25% without passing wholesale rates directly to you.
                </p>
                {/* Visual comparative block */}
                <div className="mt-2 flex items-center gap-2.5 bg-white/5 border border-white/5 p-2 rounded-lg max-w-sm">
                  <img src="/images/cement_bag.png" alt="Cement bag markup" className="size-10 object-cover rounded border border-white/10 shrink-0 brightness-[0.8] saturate-[0.8]" />
                  <div>
                    <span className="text-[8px] font-mono uppercase text-red-400 font-bold tracking-wider">CONTRACTOR PRICE</span>
                    <div className="font-mono text-xs text-red-400 font-bold mt-0.5 line-through">₹450 / bag</div>
                    <span className="text-[7.5px] text-white/50 block">Includes 25% contractor middleman markup</span>
                  </div>
                </div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="grid size-6 place-items-center bg-[#ffe17c]/10 text-red-500 rounded-full shrink-0 mt-0.5">
                <X className="size-3.5 text-red-500" />
              </span>
              <div>
                <h4 className="font-bold text-white text-base">Ghost Milestones & Lies</h4>
                <p className="text-xs text-[#b7c6c2]/75 mt-0.5 leading-relaxed">
                  Demands for payment based on "estimated completion" without physical confirmation or engineering audits.
                </p>
                {/* Visual comparative block */}
                <div className="mt-2 flex items-center gap-2.5 bg-white/5 border border-white/5 p-2 rounded-lg max-w-sm">
                  <img src="/images/floor_plan.png" alt="Ghost milestones" className="size-10 object-cover rounded border border-white/10 shrink-0 brightness-[0.7] contrast-[1.2]" />
                  <div>
                    <span className="text-[8px] font-mono uppercase text-red-400 font-bold tracking-wider">UNVERIFIED MILESTONE</span>
                    <div className="font-mono text-[10px] text-red-400 font-bold mt-0.5">❌ Foundation Plinth Certified</div>
                    <span className="text-[7.5px] text-white/50 block font-medium">No physical evidence or engineering audit upload</span>
                  </div>
                </div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="grid size-6 place-items-center bg-[#ffe17c]/10 text-red-500 rounded-full shrink-0 mt-0.5">
                <X className="size-3.5 text-red-500" />
              </span>
              <div>
                <h4 className="font-bold text-white text-base">Zero Real-Time Visibility</h4>
                <p className="text-xs text-[#b7c6c2]/75 mt-0.5 leading-relaxed">
                  No camera tracking, forcing you to travel in traffic to verify if labor is active or brickwork is completed.
                </p>
                {/* Visual comparative block */}
                <div className="mt-2 flex items-center gap-2.5 bg-white/5 border border-white/5 p-2 rounded-lg max-w-sm">
                  <div className="size-10 rounded border border-white/10 bg-black/40 flex items-center justify-center shrink-0 text-white/40 font-mono text-[7px] tracking-wider relative overflow-hidden">
                    SIGNAL LOST
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.1),rgba(0,0,0,0.1)_1px,transparent_1px,transparent_2px)] pointer-events-none" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono uppercase text-red-400 font-bold tracking-wider">MONITORING SYSTEM</span>
                    <div className="font-mono text-[10px] text-white/70 font-bold mt-0.5">No Site Camera Tracking</div>
                    <span className="text-[7.5px] text-white/50 block">Client must travel to site in traffic to inspect progress</span>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>

        {/* The Flux Way (Solution) */}
        <div className="flex-1 bg-[#272727] text-white py-12 px-6 md:px-12 flex flex-col items-start justify-start border-t-8 lg:border-t-0 lg:border-l-8 border-[#ffe17c] relative">
          <span className="font-anton text-sm tracking-widest text-[#ffe17c] bg-[#ffe17c]/10 px-2.5 py-0.5 mb-4">
            THE PROTOCOL
          </span>
          <h2 className="font-anton text-3xl md:text-5xl uppercase text-[#ffe17c] leading-none mb-6">
            THE FLUX WAY.
          </h2>

          <ul className="space-y-5 w-full max-w-lg font-satoshi">
            <li className="flex items-start gap-3">
              <span className="grid size-6 place-items-center bg-[#ffe17c]/10 text-[#ffe17c] rounded-full shrink-0 mt-0.5">
                <Check className="size-3.5" />
              </span>
              <div>
                <h4 className="font-bold text-white text-base">Direct Material Auditing</h4>
                <p className="text-xs text-white/75 mt-0.5 leading-relaxed">
                  Raw steel, aggregate, and cement are cataloged and passed at direct factory wholesale rates with zero markup.
                </p>
                {/* Visual comparative block */}
                <div className="mt-2 flex items-center gap-2.5 bg-white/5 border border-white/5 p-2 rounded-lg max-w-sm">
                  <img src="/images/cement_bag.png" alt="Direct wholesale" className="size-10 object-cover rounded border border-white/10 shrink-0" style={{ filter: "saturate(1.4) contrast(1.1) hue-rotate(85deg)" }} />
                  <div>
                    <span className="text-[8px] font-mono uppercase text-teal-400 font-bold tracking-wider">FACTORY DIRECT</span>
                    <div className="font-mono text-xs text-teal-400 font-bold mt-0.5">₹310 / bag</div>
                    <span className="text-[7.5px] text-white/50 block">Passed directly to you at wholesale cost with zero markups</span>
                  </div>
                </div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="grid size-6 place-items-center bg-[#ffe17c]/10 text-[#ffe17c] rounded-full shrink-0 mt-0.5">
                <Check className="size-3.5" />
              </span>
              <div>
                <h4 className="font-bold text-white text-base">Escrow Locked Milestones</h4>
                <p className="text-xs text-white/75 mt-0.5 leading-relaxed">
                  Your funds are secured digitally. Payment triggers automatically only when field engineers verify progress logs.
                </p>
                {/* Visual comparative block */}
                <div className="mt-2 flex items-center gap-2.5 bg-white/5 border border-white/5 p-2 rounded-lg max-w-sm">
                  <img src="/images/floor_plan_3d.png" alt="Escrow locked" className="size-10 object-cover rounded border border-white/10 shrink-0" />
                  <div>
                    <span className="text-[8px] font-mono uppercase text-teal-400 font-bold tracking-wider">ESCROW SECURED</span>
                    <div className="font-mono text-[10px] text-teal-400 font-bold mt-0.5">🔒 ₹12,00,000 Plinth Funded</div>
                    <span className="text-[7.5px] text-white/50 block font-medium">Funds released auto-trigger on engineer certification log</span>
                  </div>
                </div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="grid size-6 place-items-center bg-[#ffe17c]/10 text-[#ffe17c] rounded-full shrink-0 mt-0.5">
                <Check className="size-3.5" />
              </span>
              <div>
                <h4 className="font-bold text-white text-base">24/7 Live Stream Audit</h4>
                <p className="text-xs text-white/75 mt-0.5 leading-relaxed">
                  Continuous dual camera feeds at your site. Run time-lapses and track active work hours from anywhere globally.
                </p>
                {/* Visual comparative block */}
                <div className="mt-2 flex items-center gap-2.5 bg-white/5 border border-white/5 p-2 rounded-lg max-w-sm">
                  <img src="/images/construction_site.png" alt="Live monitor stream" className="size-10 object-cover rounded border border-white/10 shrink-0" />
                  <div>
                    <span className="text-[8px] font-mono uppercase text-teal-400 font-bold tracking-wider">LIVE HD CAMERA 01</span>
                    <div className="font-mono text-[10px] text-teal-400 font-bold mt-0.5">🟢 Column Casting Work Active</div>
                    <span className="text-[7.5px] text-white/50 block">Dual streams with automated daily time-lapse generation</span>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>

      </section>

      {/* BENTO FEATURE GRID */}
      <section id="features" className="py-24 px-6 bg-white border-b border-[#171e19]/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-anton text-5xl md:text-6xl uppercase text-[#171e19] select-none">
              ENGINEERED FOR ABSOLUTE CONTROL
            </h2>
            <p className="font-satoshi text-base text-[#171e19]/60 mt-4 leading-relaxed font-semibold">
              Skip contractor phone-tag. Run your entire house build like a modern tech operation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px] font-satoshi">
            
            {/* Feature 1 - Spans 2 cols */}
            <div className="md:col-span-2 bg-[#f8f9fa] border border-[#171e19]/10 p-8 rounded-xl flex flex-col justify-between overflow-hidden relative group card-transition hover:shadow-lg">
              <div>
                <h3 className="font-anton text-3xl uppercase text-[#171e19] mb-3">
                  Live Stream Auditing
                </h3>
                <p className="text-sm text-[#171e19]/70 max-w-md leading-relaxed font-medium">
                  We install heavy-duty, weather-resistant cameras on site. View high-definition feeds, check daily logs, and capture automated construction time-lapses.
                </p>
              </div>

              {/* Abstract UI representation */}
              <div className="absolute right-6 bottom-6 w-72 h-44 bg-[#171e19] rounded-lg border border-[#ffe17c]/20 overflow-hidden shadow-lg flex flex-col justify-between select-none relative">
                <img src="/images/construction_site.png" alt="Live stream feed" className="absolute inset-0 w-full h-full object-cover brightness-[0.4] saturate-[0.8]" />
                <div className="p-3 absolute inset-0 flex flex-col justify-between z-10 font-mono text-[9px]">
                  <div className="flex justify-between items-center text-white/50">
                    <span className="flex items-center gap-1 text-[#ffe17c] font-bold">
                      <span className="size-2 bg-[#ffe17c] rounded-full animate-pulse" />
                      CAM_02 // PLINTH_STAGE
                    </span>
                    <span className="flex items-center gap-1 font-bold"><Eye className="size-3" /> 1080P</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded overflow-hidden">
                    <div className="h-full w-2/3 bg-[#ffe17c] animate-[pulse_1.5s_infinite]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 - Spans 1 col */}
            <div className="bg-[#171e19] text-white p-8 rounded-xl flex flex-col justify-between overflow-hidden relative group card-transition hover:shadow-lg border border-[#b7c6c2]/10">
              <div>
                <h3 className="font-anton text-3xl uppercase text-white mb-3">
                  AI Design Studio
                </h3>
                <p className="text-sm text-[#b7c6c2]/70 leading-relaxed font-medium">
                  Tailor house shapes, size options, and Vastu criteria. AI configures optimized designs and compiles bills of quantity in seconds.
                </p>
              </div>

              {/* Floating 3D concept card */}
              <div className="absolute right-4 bottom-4 w-44 aspect-[1.3] rounded-lg overflow-hidden border border-white/10 shadow-lg select-none group-hover:scale-105 transition-transform duration-500">
                <img src="/images/floor_plan_3d.png" alt="AI design concept" className="w-full h-full object-cover" />
                <div className="absolute bottom-1.5 left-2 bg-[#171e19]/90 text-[7px] text-[#ffe17c] font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                  3D PLAN GENERATED
                </div>
              </div>

              {/* Abstract avatar stack */}
              <div className="flex items-center gap-[-8px] mt-6 select-none relative z-10">
                {[
                  { name: "VASTU", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" },
                  { name: "ENGINEER", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" },
                  { name: "ARCHITECT", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" }
                ].map((agent, i) => (
                  <div key={i} className="relative group/avatar" style={{ marginLeft: i > 0 ? "-12px" : "0" }}>
                    <img 
                      src={agent.img} 
                      alt={agent.name} 
                      className="size-12 rounded-full border-2 border-[#171e19] object-cover filter-none" 
                    />
                    <div className="absolute bottom-[-24px] left-1/2 -translate-x-1/2 hidden group-hover/avatar:block bg-[#ffe17c] text-[#171e19] text-[8px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap z-20 font-mono">
                      {agent.name}
                    </div>
                  </div>
                ))}
                <div className="size-12 rounded-full bg-[#ffe17c] border-2 border-[#171e19] flex items-center justify-center font-anton text-xs text-[#171e19] shadow-sm ml-[-12px]">
                  +AI
                </div>
              </div>
            </div>

            {/* Feature 3 - Spans 1 col */}
            <div className="bg-[#f8f9fa] border border-[#171e19]/10 p-8 rounded-xl flex flex-col justify-between overflow-hidden relative group card-transition hover:shadow-lg">
              <div>
                <h3 className="font-anton text-3xl uppercase text-[#171e19] mb-3">
                  Escrow Protections
                </h3>
                <p className="text-sm text-[#171e19]/70 leading-relaxed font-medium">
                  We lock construction capital. Release allocations to suppliers only when concrete tests pass and work milestones are verified.
                </p>
              </div>

              {/* Abstract escrow status logs */}
              <div className="w-full mt-4 bg-[#171e19] rounded-lg border border-[#ffe17c]/20 overflow-hidden font-mono text-[9px] text-[#b7c6c2] select-none relative h-28 flex flex-col justify-between shadow-lg">
                <img src="/images/floor_plan.png" alt="Escrow blueprint" className="absolute inset-0 w-full h-full object-cover brightness-[0.25] saturate-[0.5]" />
                <div className="p-3.5 absolute inset-0 flex flex-col justify-between z-10">
                  <div className="border-b border-[#b7c6c2]/10 pb-2 mb-2 flex justify-between text-[#ffe17c] font-bold">
                    <span>TX: ESCROW_ACTIVE</span>
                    <span>VERIFIED</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-semibold"><span>PLINTH FOUNDATION</span> <span>₹3,80,000</span></div>
                    <div className="flex justify-between text-emerald-400 font-bold"><span>Released on audit</span> <span>24-JUN</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 4 - Spans 2 cols */}
            <div className="md:col-span-2 bg-[#171e19] text-white border border-[#b7c6c2]/10 p-8 rounded-xl flex flex-col justify-between overflow-hidden relative group card-transition hover:shadow-lg">
              <div>
                <h3 className="font-anton text-3xl uppercase text-white mb-3">
                  Supply Logistics Engine
                </h3>
                <p className="text-sm text-[#b7c6c2]/70 max-w-md leading-relaxed font-medium">
                  Integrates directly with tier-1 steel mills and cement manufacturers. Bypass local retailer markup margins and guarantee quality testing for structural materials.
                </p>
              </div>

              {/* Grid of logistics materials renders on the right */}
              <div className="absolute right-8 bottom-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5 select-none pointer-events-none group-hover:scale-[1.03] transition-transform duration-500 z-10">
                {[
                  { name: "TMT STEEL", img: "/images/steel_rebar.png" },
                  { name: "CEMENT", img: "/images/cement_bag.png" },
                  { name: "RIVER SAND", img: "/images/river_sand.png" },
                  { name: "AAC BLOCKS", img: "/images/concrete_block.png" },
                  { name: "TILE SLABS", img: "/images/vitrified_tile.png" },
                  { name: "PAINTS", img: "/images/paint_bucket.png" }
                ].map((mat) => (
                  <div key={mat.name} className="w-[100px] h-[72px] rounded-xl overflow-hidden border border-white/10 bg-[#272727] relative shadow-lg">
                    <img src={mat.img} alt={mat.name} className="w-full h-full object-cover" />
                    <div className="absolute bottom-1 left-1.5 bg-[#171e19]/95 text-[6.5px] text-teal-400 px-1.5 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
                      {mat.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-28 px-6 bg-white border-b border-[#171e19]/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          
          {/* Sticky left column */}
          <div className="lg:w-1/3 flex flex-col items-start">
            <div className="lg:sticky lg:top-28">
              <span className="font-anton text-lg tracking-widest text-[#171e19] bg-[#ffe17c] px-3 py-1 mb-6 inline-block uppercase">
                Step-by-step
              </span>
              <h2 className="font-anton text-6xl uppercase text-[#171e19] leading-none select-none">
                THE ROAD TO SEAMLESS BUILDING.
              </h2>
              <p className="font-satoshi text-base text-[#171e19]/60 mt-4 leading-relaxed font-semibold">
                An absolute checklist structured to keep your construction completely on schedule.
              </p>
            </div>
          </div>

          {/* Right column vertical stack */}
          <div className="lg:w-2/3 flex flex-col gap-12">
            {steps.map((step) => (
              <div 
                key={step.num} 
                className="group relative flex flex-col sm:flex-row items-start gap-6 border-b border-[#171e19]/10 pb-10 last:border-0"
              >
                {/* Numeric indicator with hover transitions */}
                <div className="font-anton text-[90px] leading-none text-[#ffe17c]/20 group-hover:text-[#ffe17c] transition-colors duration-300 select-none mr-4">
                  {step.num}
                </div>
                
                <div className="flex-1 mt-3">
                  <h3 className="font-anton text-2xl uppercase tracking-wider text-[#171e19] mb-2">
                    {step.title}
                  </h3>
                  <p className="font-satoshi text-base text-[#171e19]/70 leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TESTIMONIAL HIGH-CONTRAST CARDS */}
      <section id="testimonials" className="bg-[#f8f9fa] py-28 border-b border-[#171e19]/10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="font-anton text-5xl md:text-6xl uppercase text-[#171e19]">
              REAL REVIEWS FROM REAL HOMES
            </h2>
            <p className="font-satoshi text-base text-[#171e19]/60 mt-4 font-semibold">
              Read how homeowners took control of their construction budgets.
            </p>
          </div>

          {/* Card grid with center offset */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4 pb-12 font-satoshi">
            
            {/* Card 1 - Light */}
            <div className="bg-white border border-[#171e19]/10 p-8 rounded-xl flex flex-col justify-between card-transition hover:-translate-y-1 shadow-sm">
              <div>
                <div className="flex gap-1 mb-6 text-[#ffe17c]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-5 fill-current" />
                  ))}
                </div>
                <p className="font-medium text-lg text-[#171e19] leading-relaxed italic mb-8">
                  "I was building my parents' house from Dubai. The live monitor feed gave me complete peace of mind. I could see the concrete pours in real-time."
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-[#171e19]/10 pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80" 
                  alt="Amit Sharma" 
                  className="size-12 rounded-full object-cover filter grayscale border border-[#171e19]/10" 
                />
                <div>
                  <h5 className="font-anton text-sm tracking-wider uppercase text-[#171e19]">
                    AMIT SHARMA
                  </h5>
                  <p className="text-xs text-[#171e19]/50 font-bold uppercase tracking-wider">
                    DUBAI / PATNA HOMEOWNER
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 - Dark (Offset Center Card) */}
            <div className="bg-[#171e19] text-white p-8 rounded-xl flex flex-col justify-between card-transition translate-y-4 hover:translate-y-2 shadow-xl border border-[#ffe17c]/10">
              <div>
                <div className="flex gap-1 mb-6 text-[#ffe17c]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-5 fill-current" />
                  ))}
                </div>
                <p className="font-medium text-lg text-white/95 leading-relaxed italic mb-8">
                  "No contractor lies, and zero kickback markups. The escrow release system aligns builder incentives perfectly. Easily the best con-tech service out there."
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" 
                  alt="Neha Singh" 
                  className="size-12 rounded-full object-cover filter grayscale border border-white/10" 
                />
                <div>
                  <h5 className="font-anton text-sm tracking-wider uppercase text-[#ffe17c]">
                    NEHA SINGH
                  </h5>
                  <p className="text-xs text-white/50 font-bold uppercase tracking-wider">
                    RANCHI DEV VILLA
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 - Light */}
            <div className="bg-white border border-[#171e19]/10 p-8 rounded-xl flex flex-col justify-between card-transition hover:-translate-y-1 shadow-sm">
              <div>
                <div className="flex gap-1 mb-6 text-[#ffe17c]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-5 fill-current" />
                  ))}
                </div>
                <p className="font-medium text-lg text-[#171e19] leading-relaxed italic mb-8">
                  "The AI Planner saved us weeks of back-and-forth. The structural blueprints generated were certified by a town architect and completed on schedule."
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-[#171e19]/10 pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80" 
                  alt="Rajesh Verma" 
                  className="size-12 rounded-full object-cover filter grayscale border border-[#171e19]/10" 
                />
                <div>
                  <h5 className="font-anton text-sm tracking-wider uppercase text-[#171e19]">
                    RAJESH VERMA
                  </h5>
                  <p className="text-xs text-[#171e19]/50 font-bold uppercase tracking-wider">
                    PATNA VILLA ARCHITECT
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section id="waitlist" className="relative bg-[#ffe17c] py-32 px-6 overflow-hidden flex flex-col items-center justify-center border-b border-[#171e19]/10">
        
        {/* Massive background text overlays */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute top-[10%] left-[-5%] font-anton text-[160px] md:text-[240px] text-[#171e19]/5 leading-none uppercase tracking-normal">
            BUILD
          </div>
          <div className="absolute bottom-[10%] right-[-5%] font-anton text-[160px] md:text-[240px] text-[#171e19]/5 leading-none uppercase tracking-normal">
            FUTURE
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl flex flex-col items-center text-center">
          
          <h2 className="font-anton text-5xl md:text-[85px] leading-[0.9] text-[#171e19] uppercase tracking-normal select-none max-w-3xl">
            READY TO DESIGN YOUR FUTURE HOME?
          </h2>
          
          <p className="font-satoshi text-lg md:text-2xl text-[#171e19]/80 max-w-2xl mt-6 leading-relaxed font-semibold">
            Secure your spot in our upcoming batch. Escrow milestone management, verified steel logistics, and live camera feeds start here.
          </p>

          {/* Big hover scale form in bg-charcoal */}
          <div className="w-full max-w-xl mt-12 bg-[#171e19] p-3 rounded-2xl shadow-2xl hover:scale-[1.03] transition-transform duration-300 text-left">
            <form onSubmit={handleWaitlistSubmit} className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-6 py-4 bg-[#272727] text-white border border-[#b7c6c2]/20 rounded-xl focus:outline-none focus:border-[#ffe17c] font-satoshi font-semibold placeholder:text-[#b7c6c2]/40" 
              />
              <button 
                type="submit" 
                className="font-anton text-lg bg-[#ffe17c] text-[#171e19] px-8 py-4 border border-[#ffe17c] rounded-xl hover:bg-white hover:text-[#171e19] transition-colors duration-200 uppercase tracking-normal"
              >
                GET STARTED
              </button>
            </form>
          </div>

          {/* Interactive Feedback */}
          {submitted && (
            <p className="font-anton text-sm uppercase text-white mt-6 tracking-wider bg-[#171e19] py-2.5 px-6 rounded-lg border border-[#171e19]">
              ✔ YOU'RE ON THE LIST. PREPARE FOR SEAMLESS CONSTRUCTION.
            </p>
          )}
          {errorMsg && (
            <p className="font-satoshi text-sm font-semibold text-red-700 mt-6">
              ⚠ {errorMsg}
            </p>
          )}

        </div>
      </section>

    </main>
  );
}
