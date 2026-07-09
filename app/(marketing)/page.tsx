"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  Check,
  X,
  Star,
  Camera,
  User,
  Lock,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Eye,
  Mail,
  Phone,
  MapPin,
  Globe,
  MessageSquare,
  Send,
  Shield,
  Landmark,
  BarChart3,
  BadgeIndianRupee,
  Truck
} from "lucide-react";
import Link from "next/link";

const cities = [
  { name: "Patna", status: "live", label: "Taken" },
  { name: "Ranchi", status: "live", label: "Taken" },
  { name: "Dhanbad", status: "live", label: "Taken" },
  { name: "Lucknow", status: "new", label: "Activating" },
  { name: "Bhopal", status: "new", label: "Activating" },
  { name: "Varanasi", status: "open", label: "Available", desc: "Varanasi franchise: Market ₹18,000 Cr/yr · 0 organised competition · High PMAY demand · ₹50L+ revenue potential in Year 1" },
  { name: "Agra", status: "open", label: "Available", desc: "Agra franchise: Market ₹14,000 Cr/yr · Heritage + industrial belt · Yamuna corridor growth" },
  { name: "Raipur", status: "open", label: "Available", desc: "Raipur franchise: Market ₹12,000 Cr/yr · Mining belt urbanisation · Industrial worker housing demand" },
  { name: "Prayagraj", status: "open", label: "Available", desc: "Prayagraj franchise: Market ₹16,000 Cr/yr · Smart city · High government employee base" },
  { name: "Guwahati", status: "open", label: "Available", desc: "Guwahati franchise: Market ₹10,000 Cr/yr · Northeast hub · Zero organised competition" },
  { name: "Jodhpur", status: "open", label: "Available", desc: "Jodhpur franchise: Market ₹12,000 Cr/yr · Premium Rajasthan market · NRI and tourism-linked demand" },
  { name: "Bhubaneswar", status: "open", label: "Available", desc: "Bhubaneswar franchise: Market ₹14,000 Cr/yr · Smart city · IT hub growth" },
];

export default function MarketingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [toastText, setToastText] = useState<string | null>(null);

  // Forms state
  const [contactData, setContactData] = useState({ name: "", phone: "", email: "", city: "", helpType: "Start a new home project", message: "" });
  const [franchiseData, setFranchiseData] = useState({ name: "", phone: "", city: "" });

  // Mutations
  const contactMutation = useMutation({
    mutationFn: async (payload: typeof contactData) => {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to send message");
      return res.json() as Promise<{ id: string }>;
    },
    onSuccess: ({ id }) => {
      showToast(`Message sent! Reference ${id}. We'll respond within 4 hours.`);
      setContactData({ name: "", phone: "", email: "", city: "", helpType: "Start a new home project", message: "" });
    },
    onError: () => showToast("Could not send your message. Please try again."),
  });

  const franchiseMutation = useMutation({
    mutationFn: async (payload: typeof franchiseData) => {
      const res = await fetch("/api/franchise/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to submit franchise");
      return res.json() as Promise<{ id: string }>;
    },
    onSuccess: ({ id }) => {
      showToast(`Application submitted! ID: ${id}. We'll contact you in 24 hours.`);
      setFranchiseData({ name: "", phone: "", city: "" });
    },
    onError: () => showToast("Could not submit application. Please try again."),
  });

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      setSubmitted(false);
    } else {
      setSubmitted(true);
      setErrorMsg("");
      showToast("Successfully joined waitlist!");
      setTimeout(() => {
        setEmail("");
      }, 2000);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactData.name || !contactData.phone) {
      showToast("Please enter your name and mobile number.");
      return;
    }
    contactMutation.mutate(contactData);
  };

  const handleFranchiseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!franchiseData.name || !franchiseData.phone || !franchiseData.city) {
      showToast("Please complete all franchise fields.");
      return;
    }
    franchiseMutation.mutate(franchiseData);
  };

  const handleCityClick = (city: typeof cities[0]) => {
    if (city.status === "live") {
      showToast(`${city.name} territory is already active.`);
    } else if (city.status === "new") {
      showToast(`${city.name} territory is activating.`);
    } else {
      showToast(city.desc || `${city.name} is available for franchise allocation.`);
    }
  };



  return (
    <main className="bg-[#ffffff] text-[#111111] overflow-x-hidden pt-[96px] font-satoshi">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-24 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#111111] text-white px-5 py-4 rounded-xl border border-[#E0E0E0] shadow-2xl animate-fadeIn">
          <Check className="size-4 shrink-0 text-[#111111]" />
          <span className="text-xs font-bold uppercase tracking-wider">{toastText}</span>
        </div>
      )}

      {/* HERO SECTION */}
      <section id="hero" className="w-full bg-[#ffffff] relative pt-12 pb-20 md:pt-16 md:pb-28 lg:pt-20 lg:pb-20 min-h-[640px] flex items-center" style={{ background: "radial-gradient(circle at 30% 30%, #ffffff 0%, #fafafa 100%)" }}>
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 flex flex-col items-start text-left z-10 animate-fadeIn">
            <h1 className="font-satoshi font-black text-5xl md:text-6xl lg:text-[72px] tracking-[-0.04em] text-[#111111] leading-[0.98] mb-6 uppercase">
              BUILD YOUR HOME.<br />
              <span className="text-[#111111]/45 block mt-2">WITHOUT THE CHAOS.</span>
            </h1>

            <p className="text-base md:text-lg text-[#555555] max-w-[550px] leading-[1.7] mb-12 font-normal">
              Design, manage and monitor your construction project with AI-powered planning, secure milestone payments, and live site updates — all from one intelligent platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-[500px]">
              <Link
                href="/dashboard"
                className="group relative flex items-center justify-between bg-[#111111] hover:bg-[#1C1C1C] text-white border border-[#2A2A2A] hover:border-white h-[60px] px-8 py-3.5 rounded-full text-[16px] font-bold uppercase tracking-[0.02em] shadow-[0_10px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.22)] hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.97] active:duration-150 transition-all duration-300 ease-out w-full sm:w-[320px] select-none overflow-hidden shrink-0"
              >
                {/* Shine Sweep Effect */}
                <div className="absolute inset-0 z-0 w-[40%] h-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent -skew-x-12 -translate-x-full transition-transform duration-[700ms] ease-out group-hover:translate-x-[400%] pointer-events-none" />
                
                <span className="relative z-20 text-white">Explore Dashboard</span>
                
                <span className="flex size-9 items-center justify-center rounded-full bg-white/10 group-hover:bg-white text-white group-hover:text-[#111111] group-hover:rotate-6 transition-all duration-300 ease-out shrink-0 relative z-10">
                  <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4 mt-12 w-full max-w-[500px] border-t border-[#EAEAEA] pt-8">
              {[
                { icon: Sparkles, text: "AI-Powered Planning" },
                { icon: Lock, text: "Secure Escrow Payments" },
                { icon: Eye, text: "Live Site Monitoring" },
                { icon: CheckCircle, text: "Verified Contractors" }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#EBEBEB] text-[#111111] shrink-0">
                      <Check className="size-3" />
                    </span>
                    <Icon className="size-4 text-[#5F6368] shrink-0" />
                    <span className="text-[13px] font-medium text-[#5F6368] font-sans">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 relative w-full z-10 flex flex-col items-center justify-center">
            <div className="lg:hidden relative w-full h-[320px] sm:h-[440px] overflow-hidden rounded-[24px] border border-[#EAEAEA] shadow-lg bg-[#FFFFFF] mt-8">
              <img
                src="/images/villa_render.png"
                alt="Modern luxury villa render"
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            </div>
          </div>

        </div>

        <div className="absolute right-0 top-[-96px] bottom-0 w-1/2 hidden lg:block z-0 overflow-hidden select-none pointer-events-none animate-fadeIn">
          <img
            src="/images/villa_render.png"
            alt="Modern luxury villa background"
            className="w-full h-full object-cover select-none pointer-events-none"
          />
          <div className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-white via-white/50 to-transparent pointer-events-none" />
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="w-full relative z-10 bg-[#F8F8F6] border-b border-[#E5E7EB] pt-44 pb-44 overflow-hidden">
        {/* Faded background typography behind the header */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 font-satoshi font-black text-[180px] md:text-[240px] text-[#111111]/[0.02] tracking-normal select-none pointer-events-none uppercase leading-none z-0 text-center w-full">
          SYSTEM
        </div>

        {/* Blueprint grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ECECEC_1px,transparent_1px),linear-gradient(to_bottom,#ECECEC_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.03] pointer-events-none z-0" />

        {/* Radial light gradients */}
        <div className="absolute top-1/3 right-[5%] w-[450px] h-[450px] rounded-full bg-[#111111]/[0.01] blur-[150px] pointer-events-none z-0" />
        <div className="absolute bottom-10 left-[5%] w-[450px] h-[450px] rounded-full bg-[#111111]/[0.01] blur-[150px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto w-full px-6 relative z-10">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-24">
            <span className="inline-flex items-center gap-2 border border-[#E0E0E0] bg-[#F5F5F5] px-3.5 py-1.5 rounded-full select-none text-[10px] font-bold uppercase tracking-wider text-[#111111] mb-6">
              <span className="size-1.5 bg-[#111111] rounded-full" />
              PRODUCT ECOSYSTEM
            </span>
            <h2 className="font-satoshi font-black text-5xl md:text-[80px] tracking-[-0.04em] text-[#111111] leading-[0.95] mb-6 uppercase select-none">
              ENGINEERED FOR<br />COMPLETE CONTROL.
            </h2>
            <div className="w-16 h-[2px] bg-[#111111] rounded-full mx-auto my-2" />
            <p className="text-base md:text-lg text-[#555555] max-w-[650px] leading-relaxed mx-auto font-normal mt-4">
              Skip contractor phone-tag. Run your entire house build like a modern technology operation with complete financial and engineering telemetry.
            </p>
          </div>

          {/* 12-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* CARD 1: AI DESIGN STUDIO (FEATURED CARD - 7 COLS) */}
            <div className="lg:col-span-7 bg-white border border-[#ECECEC] p-8 lg:p-10 rounded-[32px] shadow-[0_15px_45px_rgba(0,0,0,0.015)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.015] hover:border-[#111111]/30 hover:shadow-[0_25px_50px_rgba(0,0,0,0.035)] relative group overflow-hidden">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#F0F0F0] border border-[#E0E0E0] text-[#111111] transition-colors duration-300 group-hover:bg-[#111111] group-hover:text-white">
                      <Sparkles className="size-5 transition-transform duration-300 group-hover:rotate-12" />
                    </span>
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#757575] block">Studio Suite</span>
                      <h3 className="font-satoshi font-bold text-xl text-[#111111] uppercase tracking-wide">AI Design Studio</h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#111111] text-white text-[9px] font-bold rounded-full uppercase tracking-wider">
                    <span className="size-1 bg-[#111111] rounded-full animate-ping" />
                    AI Powered
                  </span>
                </div>

                <p className="text-sm text-[#757575] leading-relaxed mb-6 font-medium">
                  Tailor room requirements, dimensional specifications, and local Vastu parameters. Our studio renders certified layouts and structural designs instantly.
                </p>

                <ul className="grid grid-cols-2 gap-3 text-xs text-[#4B4B4B] font-bold">
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Instant Floor Plans
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Vastu-Oriented Layouts
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Certified BOQ Estimations
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Local Contractor Matches
                  </li>
                </ul>
              </div>

              {/* Graphic Asset area */}
              <div className="relative mt-8 h-64 w-full rounded-2xl overflow-hidden border border-[#ECECEC] bg-neutral-50 shrink-0">
                <img
                  src="/images/floor_plan_3d.png"
                  alt="AI Design Studio"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/30 via-transparent to-transparent" />

                {/* Floating metrics glass overlays */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between gap-3">
                  <div className="backdrop-blur-md bg-white/75 border border-white/20 rounded-xl p-3 shadow-sm flex flex-col justify-center flex-1">
                    <span className="text-[18px] font-black text-[#111111] leading-none">12 SEC</span>
                    <span className="text-[9px] text-[#757575] font-bold uppercase tracking-wider mt-1">Plan Generation</span>
                  </div>
                  <div className="backdrop-blur-md bg-white/75 border border-white/20 rounded-xl p-3 shadow-sm flex flex-col justify-center flex-1">
                    <span className="text-[18px] font-black text-[#111111] leading-none">98%</span>
                    <span className="text-[9px] text-[#757575] font-bold uppercase tracking-wider mt-1">Vastu Accuracy</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-between items-center">
                <Link href="/designs" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] uppercase tracking-wider group/cta relative pb-0.5">
                  <span>Explore AI designs</span>
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#111111] transition-all duration-300 group-hover/cta:w-full" />
                </Link>
              </div>
            </div>

            {/* CARD 2: LIVE SITE MONITORING (5 COLS) */}
            <div className="lg:col-span-5 bg-white border border-[#ECECEC] p-8 lg:p-10 rounded-[32px] shadow-[0_15px_45px_rgba(0,0,0,0.015)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.015] hover:border-[#111111]/30 hover:shadow-[0_25px_50px_rgba(0,0,0,0.035)] relative group overflow-hidden">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="flex size-10 items-center justify-center rounded-full bg-[#F0F0F0] border border-[#E0E0E0] text-[#111111] transition-colors duration-300 group-hover:bg-[#111111] group-hover:text-white">
                    <Camera className="size-5 transition-transform duration-300 group-hover:rotate-12" />
                  </span>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#757575] block">Telemetry Site</span>
                    <h3 className="font-satoshi font-bold text-xl text-[#111111] uppercase tracking-wide">Live Site Monitoring</h3>
                  </div>
                </div>

                <p className="text-sm text-[#757575] leading-relaxed mb-6 font-medium">
                  Verify raw material testing, structural steel checks, and concrete mixes. Stay connected to your construction site through dual-camera feeds and daily progress reports.
                </p>

                <ul className="space-y-2 text-xs text-[#4B4B4B] font-bold">
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Real-time AI Camera Feeds
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Automated Daily Site Logs
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Engineer Physical Inspections
                  </li>
                </ul>
              </div>

              {/* Graphic area */}
              <div className="relative mt-8 h-48 w-full rounded-2xl overflow-hidden border border-[#ECECEC] bg-neutral-50 shrink-0">
                <img
                  src="/images/construction_site.png"
                  alt="Live Site Monitoring"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/30 via-transparent to-transparent" />

                {/* Floating status metric */}
                <div className="absolute bottom-4 left-4">
                  <div className="backdrop-blur-md bg-white/75 border border-white/20 rounded-xl px-3 py-2 shadow-sm flex items-center gap-2">
                    <span className="size-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[9px] text-[#111111] font-bold uppercase tracking-widest">24/7 ACTIVE CAM</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-between items-center">
                <Link href="/live-monitor" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] uppercase tracking-wider group/cta relative pb-0.5">
                  <span>Verify raw feeds</span>
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#111111] transition-all duration-300 group-hover/cta:w-full" />
                </Link>
              </div>
            </div>

            {/* CARD 3: SECURE ESCROW (6 COLS) */}
            <div className="lg:col-span-6 bg-white border border-[#ECECEC] p-8 lg:p-10 rounded-[32px] shadow-[0_15px_45px_rgba(0,0,0,0.015)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.015] hover:border-[#111111]/30 hover:shadow-[0_25px_50px_rgba(0,0,0,0.035)] relative group overflow-hidden">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="flex size-10 items-center justify-center rounded-full bg-[#F0F0F0] border border-[#E0E0E0] text-[#111111] transition-colors duration-300 group-hover:bg-[#111111] group-hover:text-white">
                    <Lock className="size-5 transition-transform duration-300 group-hover:rotate-12" />
                  </span>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#757575] block">Capital Protection</span>
                    <h3 className="font-satoshi font-bold text-xl text-[#111111] uppercase tracking-wide">Secure Escrow</h3>
                  </div>
                </div>

                <p className="text-sm text-[#757575] leading-relaxed mb-6 font-medium">
                  Release funds to builders only when quality checks pass and work milestones are verified. Lock structural markups to keep your build secure.
                </p>

                <ul className="space-y-2 text-xs text-[#4B4B4B] font-bold">
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Milestone-Linked Escrow releases
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Locked Rate Escalation guarantees
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Verified material cost disbursements
                  </li>
                </ul>
              </div>

              {/* Graphic area */}
              <div className="relative mt-8 h-48 w-full rounded-2xl overflow-hidden border border-[#ECECEC] bg-neutral-50 shrink-0">
                <img
                  src="/images/floor_plan.png"
                  alt="Secure Escrow"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/30 via-transparent to-transparent" />

                {/* Floating metric */}
                <div className="absolute bottom-4 right-4">
                  <div className="backdrop-blur-md bg-white/75 border border-white/20 rounded-xl p-3 shadow-sm flex flex-col justify-center">
                    <span className="text-[16px] font-black text-[#111111] leading-none">₹0</span>
                    <span className="text-[9px] text-[#757575] font-bold uppercase tracking-wider mt-1">Hidden Markups</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-between items-center">
                <Link href="/payments" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] uppercase tracking-wider group/cta relative pb-0.5">
                  <span>How payments work</span>
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#111111] transition-all duration-300 group-hover/cta:w-full" />
                </Link>
              </div>
            </div>

            {/* CARD 4: SMART MATERIAL LOGISTICS (6 COLS) */}
            <div className="lg:col-span-6 bg-white border border-[#ECECEC] p-8 lg:p-10 rounded-[32px] shadow-[0_15px_45px_rgba(0,0,0,0.015)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.015] hover:border-[#111111]/30 hover:shadow-[0_25px_50px_rgba(0,0,0,0.035)] relative group overflow-hidden">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="flex size-10 items-center justify-center rounded-full bg-[#F0F0F0] border border-[#E0E0E0] text-[#111111] transition-colors duration-300 group-hover:bg-[#111111] group-hover:text-white">
                    <Truck className="size-5 transition-transform duration-300 group-hover:rotate-12" />
                  </span>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#757575] block">Supply Logistics</span>
                    <h3 className="font-satoshi font-bold text-xl text-[#111111] uppercase tracking-wide">Smart Materials</h3>
                  </div>
                </div>

                <p className="text-sm text-[#757575] leading-relaxed mb-6 font-medium">
                  Order steel and cement direct from verified manufacturers. Skip dealer middleman markups and verify testing certifications before dispatch.
                </p>

                <ul className="space-y-2 text-xs text-[#4B4B4B] font-bold">
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Factory-Direct manufacturer rates
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Standard laboratory quality testing
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#111111] shrink-0" />
                    Real-time dispatch tracking logistics
                  </li>
                </ul>
              </div>

              {/* Graphic area: Materials grid */}
              <div className="relative mt-8 h-48 w-full rounded-2xl overflow-hidden border border-[#ECECEC] bg-neutral-50 p-4 shrink-0 flex items-center justify-center">
                <div className="grid grid-cols-4 gap-3 w-full h-full text-center">
                  {[
                    { n: "Steel", img: "/images/steel_rebar.png" },
                    { n: "Cement", img: "/images/cement_bag.png" },
                    { n: "AAC Blocks", img: "/images/concrete_block.png" },
                    { n: "Sand", img: "/images/river_sand.png" }
                  ].map((item) => (
                    <div key={item.n} className="bg-white border border-[#ECECEC] rounded-xl p-2 flex flex-col items-center justify-center group-hover:scale-[1.02] transition-transform duration-350 shadow-sm">
                      <img src={item.img} alt={item.n} className="h-12 object-contain grayscale opacity-80" />
                      <span className="text-[9px] font-bold text-[#757575] mt-1.5 uppercase tracking-wider">{item.n}</span>
                    </div>
                  ))}
                </div>

                {/* Floating status */}
                <div className="absolute bottom-2 right-2">
                  <div className="backdrop-blur-md bg-white/70 border border-[#ECECEC] rounded-xl px-2.5 py-1 shadow-sm flex items-center gap-1.5">
                    <span className="text-[8px] text-[#111111] font-bold uppercase tracking-widest">3D VERIFIED SUPPLY</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-between items-center">
                <Link href="/materials" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] uppercase tracking-wider group/cta relative pb-0.5">
                  <span>Browse materials</span>
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#111111] transition-all duration-300 group-hover/cta:w-full" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* PRICING SECTION */}
      <section id="pricing" className="bg-[#F8F8F6] pt-40 pb-44 border-b border-[#ECECEC] relative overflow-hidden">
        {/* Faded background typography behind the cards */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 font-satoshi font-black text-[180px] md:text-[260px] text-[#111111]/[0.02] tracking-normal select-none pointer-events-none uppercase leading-none z-0">
          VALUE
        </div>

        {/* Blueprint grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ECECEC_1px,transparent_1px),linear-gradient(to_bottom,#ECECEC_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.03] pointer-events-none z-0" />

        {/* Soft radial gradients behind the cards */}
        <div className="absolute top-[35%] left-[15%] w-[500px] h-[500px] rounded-full bg-[#111111]/[0.01] blur-[150px] pointer-events-none z-0" />
        <div className="absolute bottom-[25%] right-[15%] w-[500px] h-[500px] rounded-full bg-[#111111]/[0.01] blur-[150px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto mb-28">
            <span className="inline-flex items-center gap-2 border border-[#E0E0E0] bg-[#F5F5F5] px-4 py-1.5 rounded-full select-none text-[12px] font-medium uppercase tracking-wider text-[#111111] mb-6">
              <span className="size-1.5 bg-[#111111] rounded-full" />
              PRICING PLANS
            </span>
            <h2 className="font-satoshi font-black text-6xl md:text-[80px] leading-[0.95] text-[#111111] uppercase tracking-[-0.04em] select-none max-w-3xl mx-auto">
              Transparent Pricing.<br />Built for Every Stage.
            </h2>
            <div className="w-16 h-[2px] bg-[#111111] rounded-full mx-auto mt-6 mb-4" />
            <p className="text-base text-[#555555] font-semibold max-w-xl mx-auto mt-4">
              Choose the level of construction management that matches your project—from AI planning to end-to-end execution.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch pt-8">
            
            {/* Plan 1: AI Blueprint */}
            <div className="bg-white border border-[#ECECEC] p-10 lg:p-12 rounded-[32px] shadow-[0_15px_45px_rgba(0,0,0,0.015)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:-translate-y-3 hover:border-[#111111]/30 hover:shadow-[0_25px_50px_rgba(0,0,0,0.04)] relative group">
              {/* Giant faded card number background */}
              <div className="absolute top-6 right-8 font-satoshi font-black text-[90px] text-[#111111]/[0.02] leading-none select-none pointer-events-none uppercase">
                01
              </div>

              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#757575]">Planning Only</span>
                  <span className="text-[9px] font-bold px-2 py-0.5 bg-[#F0F0F0] border border-[#E0E0E0] rounded text-[#111111] uppercase tracking-wider">Fastest Setup</span>
                </div>

                <h3 className="font-satoshi font-black text-2xl uppercase tracking-wider text-[#111111] mb-4">AI Blueprint</h3>
                
                <div className="mt-4 mb-8">
                  <span className="font-satoshi font-black text-[72px] leading-none text-[#111111] tracking-tighter">₹9,999</span>
                  <span className="text-xs text-[#757575] font-bold uppercase tracking-wider block mt-2">One-time payment</span>
                </div>

                <div className="w-16 h-px bg-[#111111]/30 mb-8" />

                {/* Features list grouped */}
                <div className="space-y-6">
                  <div>
                    <h5 className="text-[9px] font-bold uppercase tracking-widest text-[#757575] mb-2.5">Included</h5>
                    <ul className="space-y-2 text-xs text-[#4B4B4B] font-semibold">
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        AI 2D/3D Floor Plan Generator
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Vastu-Compliance Validation
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Material Estimate / BOQ Report
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-[9px] font-bold uppercase tracking-widest text-[#757575] mb-2.5">Project Tools</h5>
                    <ul className="space-y-2 text-xs text-[#4B4B4B] font-semibold">
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Contractor Selection Directory
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Interactive Material Calculator
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <a 
                href="#contact" 
                className="mt-12 h-14 w-full flex items-center justify-center bg-white border border-[#111111] hover:bg-[#F0F0F0] text-[#111111] rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors duration-300 shadow-sm relative overflow-hidden group/btn"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  Get blueprint plan
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </span>
              </a>
            </div>

            {/* Plan 2: Construction OS (Featured Plan - Raised) */}
            <div className="bg-[#111111] border border-[#CCCCCC] p-10 lg:p-12 rounded-[32px] shadow-[0_25px_60px_rgba(214,163,74,0.1)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] lg:-translate-y-6 hover:lg:-translate-y-8 hover:shadow-[0_30px_70px_rgba(214,163,74,0.18)] relative z-10 group">
              
              {/* Floating Popular Badge */}
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#111111] text-[#111111] text-[10px] font-black uppercase tracking-widest rounded-full shadow-md z-20 transition-transform duration-300 group-hover:scale-105">
                Most Popular
              </span>

              {/* Giant faded card number background */}
              <div className="absolute top-6 right-8 font-satoshi font-black text-[90px] text-white/[0.02] leading-none select-none pointer-events-none uppercase">
                02
              </div>

              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#111111]">Monitored Build</span>
                  <span className="text-[9px] font-bold px-2 py-0.5 bg-[#EBEBEB] border border-[#CCCCCC] rounded text-[#111111] uppercase tracking-wider">Best ROI</span>
                </div>

                <h3 className="font-satoshi font-black text-2xl uppercase tracking-wider text-white mb-4">Construction OS</h3>
                
                <div className="mt-4 mb-8">
                  <span className="font-satoshi font-black text-[72px] leading-none text-white tracking-tighter">1.5%</span>
                  <span className="text-xs text-white/50 font-bold uppercase tracking-wider block mt-2">Of total project budget</span>
                </div>

                <div className="w-16 h-px bg-[#111111]/30 mb-8" />

                {/* Features list grouped */}
                <div className="space-y-6">
                  <div>
                    <h5 className="text-[9px] font-bold uppercase tracking-widest text-white/40 mb-2.5">Included</h5>
                    <ul className="space-y-2 text-xs text-white/80 font-semibold">
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Escrow Milestone Protect System
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        24/7 Live Site Camera Streaming
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Weekly Physical Engineering Audit
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-[9px] font-bold uppercase tracking-widest text-white/40 mb-2.5">Project Tools</h5>
                    <ul className="space-y-2 text-xs text-white/80 font-semibold">
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Rate Escalation Locking Guarantees
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Factory-Direct Material Discounts
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <a 
                href="#contact" 
                className="mt-12 h-14 w-full flex items-center justify-center bg-[#111111] hover:bg-white text-[#111111] rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors duration-300 shadow-md relative overflow-hidden group/btn"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  Get started today
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </span>
              </a>
            </div>

            {/* Plan 3: Turnkey Studio */}
            <div className="bg-white border border-[#ECECEC] p-10 lg:p-12 rounded-[32px] shadow-[0_15px_45px_rgba(0,0,0,0.015)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:-translate-y-3 hover:border-[#111111]/30 hover:shadow-[0_25px_50px_rgba(0,0,0,0.04)] relative group">
              {/* Giant faded card number background */}
              <div className="absolute top-6 right-8 font-satoshi font-black text-[90px] text-[#111111]/[0.02] leading-none select-none pointer-events-none uppercase">
                03
              </div>

              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#757575]">Full Studio</span>
                  <span className="text-[9px] font-bold px-2 py-0.5 bg-[#F0F0F0] border border-[#E0E0E0] rounded text-[#111111] uppercase tracking-wider">Enterprise Ready</span>
                </div>

                <h3 className="font-satoshi font-black text-2xl uppercase tracking-wider text-[#111111] mb-4">Turnkey Studio</h3>
                
                <div className="mt-4 mb-8">
                  <span className="font-satoshi font-black text-[60px] leading-none text-[#111111] tracking-tighter">Custom</span>
                  <span className="text-xs text-[#757575] font-bold uppercase tracking-wider block mt-2">Based on site parameters</span>
                </div>

                <div className="w-16 h-px bg-[#111111]/30 mb-8" />

                {/* Features list grouped */}
                <div className="space-y-6">
                  <div>
                    <h5 className="text-[9px] font-bold uppercase tracking-widest text-[#757575] mb-2.5">Included</h5>
                    <ul className="space-y-2 text-xs text-[#4B4B4B] font-semibold">
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Premium Architecture Blueprinting
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Dedicated Site Project Manager
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Factory-Direct Supply Logistics
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-[9px] font-bold uppercase tracking-widest text-[#757575] mb-2.5">Project Tools</h5>
                    <ul className="space-y-2 text-xs text-[#4B4B4B] font-semibold">
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        RERA & Town Authority Assurances
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4 text-[#111111] shrink-0" />
                        Custom Interior Renders
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <a 
                href="#contact" 
                className="mt-12 h-14 w-full flex items-center justify-center bg-white border border-[#111111] hover:bg-[#F0F0F0] text-[#111111] rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors duration-300 shadow-sm relative overflow-hidden group/btn"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  Request a quote
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </span>
              </a>
            </div>

          </div>

          {/* Horizontal Trust Indicators */}
          <div className="mt-20 border-t border-[#ECECEC] pt-10 max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 md:gap-16 text-center text-xs font-bold uppercase tracking-wider text-[#555555]">
              <div className="flex items-center gap-2">
                <CheckCircle className="size-4 text-[#111111] drop-shadow-[0_0_4px_rgba(214,163,74,0.3)]" />
                <span>No Hidden Charges</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="size-4 text-[#111111] drop-shadow-[0_0_4px_rgba(214,163,74,0.3)]" />
                <span>Escrow Protected</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="size-4 text-[#111111] drop-shadow-[0_0_4px_rgba(214,163,74,0.3)]" />
                <span>Transparent Billing</span>
              </div>
            </div>
          </div>

        </div>
      </section>



      {/* FRANCHISE SECTION */}
      <section id="franchise" className="bg-[#F7F7F5] py-28 border-b border-[#ECECEC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[10px] font-bold tracking-widest text-[#111111] bg-[#F0F0F0] border border-[#E0E0E0] px-3 py-1 mb-4 inline-block uppercase rounded-md">
              Expansion
            </span>
            <h2 className="font-satoshi font-black text-5xl md:text-6xl uppercase text-[#111111] tracking-[-0.03em]">
              PARTNER TIERS & EXPANSION
            </h2>
            <p className="text-base text-[#757575] mt-4 font-semibold">
              Exclusive territory setups, proven logistics, and 70% partner revenue share.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left side: Tiers & Benefits */}
            <div className="space-y-6">
              <div className="bg-white border border-[#ECECEC] p-6 rounded-2xl relative shadow-sm">
                <h3 className="font-bold text-lg uppercase tracking-wider text-[#111111] mb-4 pb-2.5 border-b border-[#ECECEC]">
                  Franchise Investment Details
                </h3>
                <div className="space-y-3">
                  {[
                    [BadgeIndianRupee, "Franchise fee (one-time)", "₹25 Lakh + GST"],
                    [Shield, "Security deposit (refundable)", "₹15 Lakh"],
                    [Landmark, "Annual brand fee", "₹2 Lakh/year"],
                    [MapPin, "Territory exclusion", "50 km radius"],
                  ].map(([Icon, label, value]) => {
                    const IconComp = Icon as typeof MapPin;
                    return (
                      <div key={label as string} className="flex items-center justify-between border-b border-[#ECECEC] pb-2.5 last:border-b-0 last:pb-0 font-satoshi text-xs font-semibold text-[#4B4B4B]">
                        <div className="flex items-center gap-2">
                          <IconComp className="size-4 text-[#111111]" />
                          <span>{label as string}</span>
                        </div>
                        <strong className="text-right font-bold text-[#111111]">{value as string}</strong>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tiers summary */}
              <div className="bg-white border border-[#ECECEC] p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-lg uppercase tracking-wider text-[#111111] mb-4 pb-2.5 border-b border-[#ECECEC]">
                  Franchise Tiers
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[#F7F7F5] border border-[#ECECEC] p-3 rounded-lg text-center">
                    <div className="font-bold text-[#111111] text-xs">Silver</div>
                    <div className="text-[9px] text-[#757575] font-bold mt-1">₹0-49L/mo</div>
                  </div>
                  <div className="bg-[#F0F0F0] border border-[#E0E0E0] p-3 rounded-lg text-center">
                    <div className="font-bold text-[#111111] text-xs">Gold</div>
                    <div className="text-[9px] text-[#757575] font-bold mt-1">₹50L-1.5Cr/mo</div>
                  </div>
                  <div className="bg-[#111111] text-white p-3 rounded-lg text-center">
                    <div className="font-bold text-white text-xs">Platinum</div>
                    <div className="text-[9px] text-white/50 font-bold mt-1">₹1.5Cr+/mo</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Opportunity Form */}
            <div className="bg-white border border-[#ECECEC] p-6 md:p-8 rounded-2xl relative shadow-sm flex flex-col justify-between">
              <div>
                <div className="mb-6 pb-2.5 border-b border-[#ECECEC] flex items-center justify-between">
                  <h3 className="font-bold text-lg uppercase tracking-wider text-[#111111]">
                    Apply for Territory
                  </h3>
                  <span className="text-[9px] font-bold px-2 py-0.5 bg-[#111111] text-white rounded">
                    Phase 2 — 2027
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cities.slice(5, 12).map((city) => (
                    <button
                      key={city.name}
                      onClick={() => handleCityClick(city)}
                      type="button"
                      className="inline-flex items-center gap-1 rounded bg-[#F7F7F5] border border-neutral-100 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-neutral-600 hover:border-[#111111] transition-all cursor-pointer"
                    >
                      <span className="size-1 bg-[#111111] rounded-full" />
                      {city.name}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleFranchiseSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-[#757575] font-bold mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="h-10 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
                      placeholder="Full Name"
                      value={franchiseData.name}
                      onChange={(e) => setFranchiseData({ ...franchiseData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-[#757575] font-bold mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="h-10 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
                      placeholder="+91 98765 43210"
                      value={franchiseData.phone}
                      onChange={(e) => setFranchiseData({ ...franchiseData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-[#757575] font-bold mb-1.5">
                      Preferred City
                    </label>
                    <select
                      className="h-10 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
                      value={franchiseData.city}
                      onChange={(e) => setFranchiseData({ ...franchiseData, city: e.target.value })}
                      required
                    >
                      <option value="">Select territory city</option>
                      <option value="Varanasi">Varanasi</option>
                      <option value="Agra">Agra</option>
                      <option value="Raipur">Raipur</option>
                      <option value="Prayagraj">Prayagraj</option>
                      <option value="Guwahati">Guwahati</option>
                      <option value="Jodhpur">Jodhpur</option>
                      <option value="Bhubaneswar">Bhubaneswar</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#2E2E2E] text-white h-11 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors shadow-sm"
                    disabled={franchiseMutation.isPending}
                  >
                    <Send className="size-3.5" />
                    Submit Application
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="bg-[#F8F8F6] pt-64 pb-44 border-b border-[#ECECEC] relative overflow-hidden">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 font-satoshi font-black text-[180px] md:text-[260px] text-[#111111]/[0.02] tracking-normal select-none pointer-events-none uppercase leading-none z-0">
          REVIEWS
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ECECEC_1px,transparent_1px),linear-gradient(to_bottom,#ECECEC_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.03] pointer-events-none z-0" />
        <div className="absolute top-[40%] left-[20%] w-96 h-96 rounded-full bg-[#111111]/[0.01] blur-[120px] pointer-events-none z-0" />
        <div className="absolute bottom-[20%] right-[20%] w-96 h-96 rounded-full bg-[#111111]/[0.01] blur-[120px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-28">
            <h2 className="font-satoshi font-black text-6xl md:text-[80px] leading-[0.95] text-[#111111] uppercase tracking-[-0.04em] select-none max-w-3xl mx-auto">
              REAL REVIEWS FROM REAL HOMES
            </h2>
            <div className="w-16 h-[2px] bg-[#111111] rounded-full mx-auto mt-6 mb-4" />
            <p className="text-base text-[#757575] font-semibold max-w-md mx-auto">
              Read how homeowners took control of their construction budgets.
            </p>
          </div>

          <div className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory gap-12 pt-4 pb-16 scrollbar-none">
            <div className="w-[310px] sm:w-[380px] lg:w-auto shrink-0 snap-center bg-white border border-[#ECECEC] p-10 lg:p-12 rounded-[28px] shadow-[0_15px_45px_rgba(0,0,0,0.015)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] lg:translate-y-4 hover:lg:translate-y-1.5 hover:border-[#111111]/30 hover:shadow-[0_25px_50px_rgba(0,0,0,0.04)] relative group">
              <span className="absolute top-4 left-6 font-serif text-[120px] leading-none text-[#111111]/10 select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-20">"</span>
              <div>
                <p className="font-satoshi font-medium italic text-lg leading-relaxed text-[#111111] max-w-[85%] relative z-10">
                  "I was building my parents' house from Dubai. The live monitor feed gave me complete peace of mind. I could see the concrete pours in real-time."
                </p>
                <div className="flex flex-col gap-1 items-start mt-8 relative z-10">
                  <div className="flex gap-0.5 text-[#111111]">
                    {[...Array(5)].map((_, i) => (<Star key={i} className="size-3.5 fill-current drop-shadow-[0_0_6px_rgba(214,163,74,0.3)] transition-transform duration-300 group-hover:scale-110" />))}
                  </div>
                  <span className="text-[10px] text-[#757575] font-bold uppercase tracking-wider mt-0.5">Verified Homeowner</span>
                </div>
              </div>
              <div className="flex flex-col items-center text-center mt-10 pt-6 border-t border-[#ECECEC] w-full relative z-10">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80" alt="Amit Sharma" className="size-16 rounded-full border-2 border-white shadow-sm object-cover filter grayscale mb-3 transition-transform duration-300 group-hover:scale-[1.05]" />
                <h5 className="font-satoshi font-bold text-sm text-[#111111]">AMIT SHARMA</h5>
                <p className="text-xs text-[#757575] mt-0.5 font-medium">Dubai Expat / Patna Builder</p>
                <span className="text-[9px] font-bold text-[#111111] uppercase tracking-wider mt-1">Patna, Bihar</span>
              </div>
            </div>

            <div className="w-[310px] sm:w-[380px] lg:w-auto shrink-0 snap-center bg-[#111111] border border-[#E0E0E0] p-10 lg:p-12 rounded-[28px] shadow-[0_25px_60px_rgba(214,163,74,0.08)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] lg:-translate-y-4 hover:lg:-translate-y-6.5 hover:shadow-[0_30px_70px_rgba(214,163,74,0.15)] relative lg:scale-[1.05] z-10 group">
              <span className="absolute top-4 left-6 font-serif text-[120px] leading-none text-[#111111]/10 select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-20">"</span>
              <div>
                <p className="font-satoshi font-medium italic text-lg leading-relaxed text-white/95 max-w-[85%] relative z-10">
                  "No contractor lies, and zero kickback markups. The escrow release system aligns builder incentives perfectly. Easily the best con-tech service out there."
                </p>
                <div className="flex flex-col gap-1 items-start mt-8 relative z-10">
                  <div className="flex gap-0.5 text-[#111111]">
                    {[...Array(5)].map((_, i) => (<Star key={i} className="size-3.5 fill-current drop-shadow-[0_0_8px_rgba(214,163,74,0.5)] transition-transform duration-300 group-hover:scale-110" />))}
                  </div>
                  <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider mt-0.5">Verified Homeowner</span>
                </div>
              </div>
              <div className="flex flex-col items-center text-center mt-10 pt-6 border-t border-white/10 w-full relative z-10">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" alt="Neha Singh" className="size-16 rounded-full border-2 border-white/10 shadow-sm object-cover filter grayscale mb-3 transition-transform duration-300 group-hover:scale-[1.05]" />
                <h5 className="font-satoshi font-bold text-sm text-white">NEHA SINGH</h5>
                <p className="text-xs text-white/50 mt-0.5 font-medium">Bespoke Residential Villa</p>
                <span className="text-[9px] font-bold text-[#111111] uppercase tracking-wider mt-1">Ranchi, Jharkhand</span>
              </div>
            </div>

            <div className="w-[310px] sm:w-[380px] lg:w-auto shrink-0 snap-center bg-white border border-[#ECECEC] p-10 lg:p-12 rounded-[28px] shadow-[0_15px_45px_rgba(0,0,0,0.015)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] lg:translate-y-8 hover:lg:translate-y-6 hover:border-[#111111]/30 hover:shadow-[0_25px_50px_rgba(0,0,0,0.04)] relative group">
              <span className="absolute top-4 left-6 font-serif text-[120px] leading-none text-[#111111]/10 select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-20">"</span>
              <div>
                <p className="font-satoshi font-medium italic text-lg leading-relaxed text-[#111111] max-w-[85%] relative z-10">
                  "The AI Planner saved us weeks of back-and-forth. The structural blueprints generated were certified by a town architect and completed on schedule."
                </p>
                <div className="flex flex-col gap-1 items-start mt-8 relative z-10">
                  <div className="flex gap-0.5 text-[#111111]">
                    {[...Array(5)].map((_, i) => (<Star key={i} className="size-3.5 fill-current drop-shadow-[0_0_6px_rgba(214,163,74,0.3)] transition-transform duration-300 group-hover:scale-110" />))}
                  </div>
                  <span className="text-[10px] text-[#757575] font-bold uppercase tracking-wider mt-0.5">Verified Homeowner</span>
                </div>
              </div>
              <div className="flex flex-col items-center text-center mt-10 pt-6 border-t border-[#ECECEC] w-full relative z-10">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80" alt="Rajesh Verma" className="size-16 rounded-full border-2 border-white shadow-sm object-cover filter grayscale mb-3 transition-transform duration-300 group-hover:scale-[1.05]" />
                <h5 className="font-satoshi font-bold text-sm text-[#111111]">RAJESH VERMA</h5>
                <p className="text-xs text-[#757575] mt-0.5 font-medium">Patna Villa Design Project</p>
                <span className="text-[9px] font-bold text-[#111111] uppercase tracking-wider mt-1">Patna, Bihar</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="bg-[#ffffff] py-28 border-b border-[#ECECEC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[10px] font-bold tracking-widest text-[#111111] bg-[#F0F0F0] border border-[#E0E0E0] px-3 py-1 mb-4 inline-block uppercase rounded-md">
              Contact
            </span>
            <h2 className="font-satoshi font-black text-5xl md:text-6xl uppercase text-[#111111] tracking-[-0.03em]">
              GET IN TOUCH
            </h2>
            <p className="text-base text-[#757575] mt-4 font-semibold">
              Talk to our support team directly. We respond within 4 hours.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Form */}
            <form onSubmit={handleContactSubmit} className="rounded-2xl border border-[#ECECEC] bg-white p-6 relative shadow-sm">
              <div className="mb-6 border-b border-[#ECECEC] pb-3 font-bold text-lg uppercase tracking-wider text-[#111111]">
                Send us a message
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-[#757575] font-bold mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    className="h-10 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
                    placeholder="Full Name"
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-[#757575] font-bold mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    className="h-10 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
                    placeholder="+91 98765 43210"
                    value={contactData.phone}
                    onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-[#757575] font-bold mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="h-10 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
                    placeholder="your@email.com"
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-[#757575] font-bold mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    className="h-10 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
                    placeholder="Patna, Ranchi, Bhopal..."
                    value={contactData.city}
                    onChange={(e) => setContactData({ ...contactData, city: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[9px] uppercase tracking-wider text-[#757575] font-bold mb-1.5">
                    Query Type
                  </label>
                  <select
                    className="h-10 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
                    value={contactData.helpType}
                    onChange={(e) => setContactData({ ...contactData, helpType: e.target.value })}
                    required
                  >
                    <option value="Start a new home project">Start a new home project</option>
                    <option value="Ongoing project query">Ongoing project query</option>
                    <option value="Franchise enquiry">Franchise enquiry</option>
                    <option value="Home loan assistance">Home loan assistance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[9px] uppercase tracking-wider text-[#757575] font-bold mb-1.5">
                    Message
                  </label>
                  <textarea
                    className="min-h-24 w-full rounded-xl border border-[#D9D9D9] bg-white px-3 py-2 text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
                    placeholder="Details about your inquiry..."
                    rows={4}
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#2E2E2E] text-white h-11 px-5 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors shadow-sm"
                disabled={contactMutation.isPending}
              >
                <Send className="size-3.5" />
                Send Message
              </button>
            </form>

            {/* Address & WhatsApp Direct */}
            <div className="space-y-6">
              <div className="bg-[#111111] text-[#D9D9D9] p-6 rounded-2xl border border-white/5 shadow-sm space-y-4">
                {[
                  [MapPin, "Registered Office", "Diarch Group, Patna, Bihar — 800001"],
                  [Phone, "Customer Helpline", "+91 98765 43210"],
                  [Mail, "Email", "hello@grihabandhu.com"],
                ].map(([Icon, label, value]) => {
                  const IconComp = Icon as typeof MapPin;
                  return (
                    <div key={label as string} className="flex gap-3 border-b border-white/10 pb-3 last:border-b-0 last:pb-0 font-satoshi text-xs font-semibold">
                      <span className="grid size-8 place-items-center rounded bg-white/10 text-[#111111] shrink-0">
                        <IconComp className="size-4" />
                      </span>
                      <div>
                        <div className="text-[#111111] font-bold">{label as string}</div>
                        <div className="mt-0.5 text-[10px] text-white font-bold leading-normal lowercase">{value as string}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* RKO Founder link */}
              <div className="bg-[#F0F0F0] border border-[#E0E0E0] p-6 rounded-2xl shadow-sm text-neutral-900">
                <h3 className="font-bold text-md uppercase tracking-wider text-[#111111] mb-1">
                  Talk to Ranjan Kumar Ojha
                </h3>
                <p className="text-xs leading-normal text-neutral-600 font-semibold mb-4">
                  Founder & MD, Diarch Group. Direct investor & key territory consultation.
                </p>
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#2E2E2E] text-white h-11 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  onClick={() => showToast("Opening WhatsApp for MD direct connection...")}
                >
                  <MessageSquare className="size-4 text-[#111111]" />
                  WhatsApp RKO Directly
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
