"use client";

import { useState } from "react";
import { 
  AlertCircle, 
  Check, 
  Clock, 
  Download, 
  HardHat, 
  Phone, 
  ShieldCheck, 
  Users, 
  Video, 
  CreditCard, 
  FolderOpen, 
  Boxes, 
  FileText, 
  HelpCircle,
  CloudSun,
  TrendingUp,
  AlertTriangle,
  Mail,
  MessageSquare,
  DollarSign,
  Layers,
  Sparkles,
  ArrowRight,
  Loader2,
  Eye,
  X,
  Calendar
} from "lucide-react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

type ProjectSummary = {
  project: {
    id: string;
    customerName: string;
    projectName: string;
    location: string;
    progressPercent: number;
    daysOnSite: number;
    daysRemaining: number;
    amountPaidInr: number;
    totalBudgetInr: number;
    lastUpdatedAt: string;
    alertText: string;
  };
  milestones: Array<{ title: string; date: string; status: string }>;
  team: Array<{ id: string; initials: string; name: string; role: string; phone: string }>;
  metrics: {
    overallProgress: string;
    daysOnSite: string;
    amountPaid: string;
    totalBudget: string;
    catalogSkus: number;
  };
};

async function fetchSummary(): Promise<ProjectSummary> {
  const response = await fetch("/api/dashboard-summary");
  if (!response.ok) {
    throw new Error("Failed to fetch project summary data");
  }
  return response.json();
}

// Visual layout mappings for milestones
const milestoneVisuals = [
  { 
    image: "/images/drone_view.png", 
    engineer: "PM Amit Kumar", 
    avatar: "AK", 
    beforeAfter: { before: "/images/drone_view.png", after: "/images/construction_site.png", label: "Plot Survey & Excavation Complete" } 
  },
  { 
    image: "/images/drone_view.png", 
    engineer: "PM Amit Kumar", 
    avatar: "AK", 
    beforeAfter: { before: "/images/drone_view.png", after: "/images/construction_site.png", label: "Slab Concrete Cast" } 
  },
  { 
    image: "/images/construction_site.png", 
    engineer: "PM Amit Kumar", 
    avatar: "AK", 
    beforeAfter: { before: "/images/construction_site.png", after: "/images/villa_render.png", label: "RC Columns Reinforcements" } 
  },
  { 
    image: "/images/villa_render.png", 
    engineer: "PM Amit Kumar", 
    avatar: "AK" 
  },
  { 
    image: null, 
    engineer: "PM Amit Kumar", 
    avatar: "AK" 
  }
];

// Circular Progress Ring Component
function ProgressRing({ percent, size = 56, stroke = 5, className }: { percent: number; size?: number; stroke?: number; className?: string }) {
  const radius = (size - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <svg width={size} height={size} className={className}>
      <circle
        stroke="rgba(13, 148, 136, 0.08)"
        fill="transparent"
        strokeWidth={stroke}
        r={radius}
        cx={size / 2}
        cy={size / 2}
      />
      <circle
        stroke="#0F766E"
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={circumference + " " + circumference}
        style={{ strokeDashoffset, transition: "stroke-dashoffset 0.5s ease-in-out" }}
        r={radius}
        cx={size / 2}
        cy={size / 2}
        className="rotate-[-90deg] origin-center"
      />
    </svg>
  );
}

export default function DashboardPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["dashboard-summary"], queryFn: fetchSummary });
  const [toastText, setToastText] = useState<string | null>(null);
  const [generatingReport, setGeneratingReport] = useState(false);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(null);

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3000);
  };

  const handleGenerateReport = async () => {
    if (generatingReport) return;
    setGeneratingReport(true);
    showToast("Generating premium project report...");
    try {
      const [boqRes, monitorRes, paymentsRes] = await Promise.all([
        fetch("/api/boq"),
        fetch("/api/live-monitor"),
        fetch("/api/payments")
      ]);

      if (!boqRes.ok || !monitorRes.ok || !paymentsRes.ok) {
        throw new Error("Failed to load required project database files");
      }

      const boqData = await boqRes.json();
      const monitorData = await monitorRes.json();
      const paymentsData = await paymentsRes.json();

      const { generatePDFReport } = await import("@/lib/client/pdf-generator");
      await generatePDFReport(data!, boqData, monitorData, paymentsData);
      
      showToast("Report PDF generated successfully!");
    } catch (err: any) {
      console.error(err);
      showToast("Error generating PDF: " + (err.message || String(err)));
    } finally {
      setGeneratingReport(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center font-mono text-[10px] uppercase tracking-widest text-gray-400">
        <span className="animate-pulse">Loading project details...</span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-widest text-red-500">
        <span>Failed to load project details</span>
        <button 
          onClick={() => window.location.reload()}
          className="border border-red-500/20 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  const summary = data;
  const p = summary.project;

  const getMilestoneStatus = (status: string, index: number) => {
    if (status === "Done") return { text: "Completed", icon: <Check className="size-3.5 text-emerald-600" />, badge: "bg-emerald-500/10 border-emerald-500/20 text-emerald-800" };
    if (status === "Active") return { text: "Active", icon: <HardHat className="size-3.5 text-amber-600 animate-pulse" />, badge: "bg-amber-500/10 border-amber-500/20 text-amber-800" };
    if (index === 4) return { text: "Under Review", icon: <Clock className="size-3.5 text-blue-600" />, badge: "bg-blue-500/10 border-blue-500/20 text-blue-800" };
    return { text: "Locked", icon: <Lock className="size-3.5 text-neutral-400" />, badge: "bg-neutral-500/10 border-neutral-500/20 text-neutral-600" };
  };

  const getMemberStatus = (role: string) => {
    if (role.includes("Manager")) return { color: "bg-emerald-500", label: "On Site" };
    if (role.includes("Engineer")) return { color: "bg-amber-500", label: "Busy" };
    return { color: "bg-neutral-300", label: "Offline" };
  };

  return (
    <div className="space-y-6 text-[#1A3C2B]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#1A3C2B] text-[#F7F7F5] px-5 py-4 rounded-xl border border-[#FF8C69]/30 shadow-lg font-mono text-[9px] uppercase font-bold tracking-wider">
          <Check className="size-4 shrink-0 text-[#FF8C69]" />
          <span>{toastText}</span>
        </div>
      )}

      {/* 1. VISUAL HERO SECTION */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm relative overflow-hidden grid lg:grid-cols-[1.2fr_0.8fr]">
        {/* Left metrics panel */}
        <div className="p-6 lg:p-8 flex flex-col justify-between space-y-6 z-10 relative">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[9px] font-bold text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-100 uppercase tracking-widest">
                Villa Ranchi // Ref {p.id}
              </span>
              <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 uppercase">
                <span className="size-1.5 bg-emerald-500 rounded-full animate-ping" />
                Site Active
              </span>
            </div>
            <h1 className="mt-3.5 text-3xl lg:text-4xl font-extrabold tracking-tight font-space leading-tight text-gray-900">
              Welcome back, {p.customerName.split(" ")[0]}
            </h1>
            <p className="mt-1 text-sm text-gray-500 font-inter">
              Plot location: Ranchi, Jharkhand · Estimated completion: GF slab casting 15 Jul 2026.
            </p>
          </div>

          {/* Quick Metrics bar */}
          <div className="grid grid-cols-3 gap-4 border-t border-b border-gray-100 py-4.5 text-xs">
            <div>
              <span className="text-gray-400 block text-[9px] font-bold uppercase tracking-wider">Elapsed days</span>
              <strong className="text-gray-900 block mt-1 font-mono text-base font-bold">{p.daysOnSite} days</strong>
            </div>
            <div>
              <span className="text-gray-400 block text-[9px] font-bold uppercase tracking-wider">Remaining days</span>
              <strong className="text-gray-900 block mt-1 font-mono text-base font-bold">{p.daysRemaining} days</strong>
            </div>
            <div>
              <span className="text-gray-400 block text-[9px] font-bold uppercase tracking-wider">Overall Progress</span>
              <strong className="text-teal-600 block mt-1 font-mono text-base font-bold">{p.progressPercent}%</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleGenerateReport}
              disabled={generatingReport}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 text-white text-[11px] font-bold font-inter px-5 py-2.5 hover:bg-teal-700 cursor-pointer transition-colors disabled:opacity-50 disabled:pointer-events-none shadow-sm"
            >
              {generatingReport ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" /> Generating...
                </>
              ) : (
                <>
                  <Download className="size-3.5" /> Download Report
                </>
              )}
            </button>
            
            <button
              onClick={() => setShowPdfPreview(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white text-[11px] font-bold font-inter text-gray-700 px-5 py-2.5 hover:bg-gray-55 cursor-pointer transition-colors"
            >
              <Eye className="size-3.5 text-gray-500" /> Preview Report
            </button>
          </div>
        </div>

        {/* Right rendering illustration card */}
        <div className="relative h-64 lg:h-auto overflow-hidden group min-h-[240px]">
          <img 
            src="/images/villa_render.png" 
            alt="Villa Ranchi Architectural rendering" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />
          
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 text-[9px] font-mono font-bold uppercase tracking-widest text-gray-900 shadow-sm z-10">
            3D ARCHITECTURAL BLUEPRINT
          </div>

          <div className="absolute bottom-4 left-5 text-white z-10 font-inter">
            <h4 className="text-sm font-bold leading-tight uppercase tracking-wide">Villa Ranchi Model</h4>
            <p className="text-[10px] text-white/70 mt-0.5 font-mono">Dusk elevation render / Ranchi GF Project Files</p>
          </div>
        </div>
      </div>

      {/* 2. PRIORITY SITE ALERTS */}
      <div className="bg-amber-500/[0.04] border border-amber-500/20 rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 font-inter text-xs text-[#1A3C2B]">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center bg-amber-500/10 rounded-xl shrink-0 border border-amber-500/20">
            <AlertCircle className="size-4.5 text-amber-700 animate-pulse" />
          </span>
          <div>
            <div className="font-bold text-gray-900">Priority Site Notifications</div>
            <div className="text-[10px] text-gray-500 mt-0.5">
              Assigned Engineer: <strong className="text-gray-900">PM Amit Kumar</strong> · {p.alertText}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5 text-left md:text-right border-t border-amber-500/10 md:border-t-0 pt-3 md:pt-0 shrink-0 font-mono text-[9px] uppercase font-bold">
          <span className="px-2.5 py-1 rounded-full bg-red-50 text-red-700 border border-red-100">Critical Alert</span>
          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200">1 July Schedule</span>
        </div>
      </div>

      {/* 3. KPI METRIC CARDS WITH PROGRESS GAUGE VECTORS */}
      <section className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {[
          { 
            label: "Overall Progress", 
            val: "42%", 
            sub: "+6% this month", 
            type: "ring", 
            ringVal: 42,
            icon: Sparkles
          },
          { 
            label: "Days on Site", 
            val: `${p.daysOnSite} days`, 
            sub: `${p.daysRemaining} remaining`, 
            type: "bar", 
            barVal: (p.daysOnSite / (p.daysOnSite + p.daysRemaining)) * 100,
            icon: Calendar
          },
          { 
            label: "Amount Paid", 
            val: "₹42.0L", 
            sub: "35% of budget", 
            type: "ring", 
            ringVal: 35,
            icon: DollarSign
          },
          { 
            label: "Payable Balance", 
            val: "₹78.0L", 
            sub: "of ₹1.20Cr contract", 
            type: "bar", 
            barVal: 65,
            icon: CreditCard
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex items-center justify-between relative overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:shadow-md hover:border-gray-200/50">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-[9px] text-gray-400 uppercase tracking-widest font-mono font-bold">
                  <Icon className="size-3 text-teal-600" />
                  <span>{card.label}</span>
                </div>
                <div className="font-space text-2xl font-bold text-gray-900 mt-2.5 tracking-tight">{card.val}</div>
                <div className="mt-2 text-[10px] font-mono font-semibold text-gray-400">
                  {card.sub}
                </div>
              </div>

              {/* Vector Render Area */}
              <div className="shrink-0 ml-3">
                {card.type === "ring" ? (
                  <div className="relative flex items-center justify-center">
                    <ProgressRing percent={card.ringVal || 0} />
                    <span className="absolute text-[9px] font-mono font-bold text-teal-700">{card.ringVal}%</span>
                  </div>
                ) : (
                  <div className="w-12 flex flex-col gap-1.5">
                    <div className="w-full h-1.5 bg-teal-50 rounded-full overflow-hidden border border-teal-100/30">
                      <div className="h-full bg-teal-600 rounded-full" style={{ width: `${card.barVal || 0}%` }} />
                    </div>
                    <span className="text-[9px] font-mono font-bold text-teal-700 text-right block">{Math.round(card.barVal || 0)}%</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* MAIN TWO COLUMN SYSTEM */}
      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        
        {/* LEFT COLUMN: PICTORIAL TIMELINE, MATERIAL CHARTS */}
        <div className="space-y-6">
          
          {/* 4. PICTORIAL TIMELINE */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm relative">
            <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h2 className="font-space text-base font-bold tracking-tight text-gray-900">Construction Timeline</h2>
                <p className="text-xs text-gray-400 mt-1 font-inter">Step-by-step progress checklist with on-site photos and engineer audits.</p>
              </div>
              <span className="font-mono text-xs font-bold text-teal-600 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full">
                {p.progressPercent}% Complete
              </span>
            </div>

            <div className="relative pl-6 space-y-6">
              {/* Connecting vertical timeline connector */}
              <div className="absolute top-2 bottom-2 left-[12px] w-0.5 bg-gray-100" />

              {summary.milestones.map((milestone, idx) => {
                const details = getMilestoneStatus(milestone.status, idx);
                const visual = milestoneVisuals[idx];
                const isExpanded = expandedMilestone === idx;

                return (
                  <div key={milestone.title} className="relative flex flex-col gap-3">
                    {/* Circle timeline point icon */}
                    <div className="absolute -left-[24px] top-1 grid size-6 place-items-center bg-white border border-gray-200 rounded-full shadow-sm z-10">
                      {details.icon}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-inter text-sm font-bold text-gray-900">
                            {milestone.title}
                          </h4>
                          <span className={`px-2 py-0.5 border text-[8px] font-bold rounded-full select-none capitalize ${details.badge}`}>
                            {details.text}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-mono mt-1 uppercase font-semibold">
                          Certified: {milestone.date} · {visual.engineer}
                        </p>
                      </div>

                      {/* Engineer Avatar bubble */}
                      <div className="shrink-0 flex items-center gap-1">
                        <span className="grid size-6 place-items-center rounded-full bg-teal-50 border border-teal-100 text-[9px] font-bold text-teal-700" title={visual.engineer}>
                          {visual.avatar}
                        </span>
                      </div>
                    </div>

                    {/* Progress Thumbnail and Before/After expanders */}
                    {visual.image && (
                      <div className="ml-0 p-3 bg-gray-50/50 rounded-xl border border-gray-100 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] font-mono font-bold bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-500">
                              🖼️ Site Photo Uploaded
                            </span>
                            {visual.beforeAfter && (
                              <button 
                                onClick={() => setExpandedMilestone(isExpanded ? null : idx)}
                                className="text-[9px] font-bold font-inter text-teal-600 hover:text-teal-700 cursor-pointer flex items-center gap-0.5"
                              >
                                <span>{isExpanded ? "Collapse comparison" : "Compare Before/After"}</span>
                                <ArrowRight className={`size-3.5 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                              </button>
                            )}
                          </div>
                        </div>

                        {isExpanded && visual.beforeAfter ? (
                          <div className="grid grid-cols-2 gap-3 mt-1 animate-fadeIn">
                            <div className="space-y-1 relative">
                              <span className="absolute top-2 left-2 bg-black/60 text-white text-[8px] font-mono px-2 py-0.5 rounded uppercase font-bold">Before</span>
                              <img src={visual.beforeAfter.before} alt="Before site condition" className="w-full aspect-video object-cover rounded-lg border border-gray-200" />
                              <p className="text-[9px] text-gray-400 font-mono uppercase text-center mt-1">Foundation Stage</p>
                            </div>
                            <div className="space-y-1 relative">
                              <span className="absolute top-2 left-2 bg-teal-600 text-white text-[8px] font-mono px-2 py-0.5 rounded uppercase font-bold">After</span>
                              <img src={visual.beforeAfter.after} alt="After site condition" className="w-full aspect-video object-cover rounded-lg border border-gray-200" />
                              <p className="text-[9px] text-teal-600 font-mono uppercase text-center mt-1">Column Cast Complete</p>
                            </div>
                          </div>
                        ) : (
                          <div className="w-24 aspect-video relative rounded-lg overflow-hidden border border-gray-200">
                            <img src={visual.image} alt={milestone.title} className="w-full h-full object-cover" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5. FINANCIAL AUDIT & REVENUE PIE CHART */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h3 className="font-space text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
              Financial Status Audit
            </h3>
            
            <div className="grid lg:grid-cols-[0.4fr_0.6fr] gap-6 pt-4 items-center">
              {/* Mini Budget breakdown visual bar */}
              <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="relative flex items-center justify-center">
                  <ProgressRing percent={35} size={90} stroke={8} />
                  <div className="absolute text-center">
                    <strong className="text-lg font-mono font-extrabold text-teal-700">35%</strong>
                    <span className="text-[8px] font-mono uppercase tracking-wider text-gray-400 block mt-0.5">Disbursed</span>
                  </div>
                </div>
                <div className="text-center mt-3 text-[10px] font-mono text-gray-500 font-semibold uppercase">
                  Budget consumed
                </div>
              </div>

              {/* Data numbers grid */}
              <div className="grid grid-cols-2 gap-3.5 text-xs font-inter">
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100/50">
                  <span className="text-gray-400 block font-semibold text-[9px] uppercase">Contract Total</span>
                  <strong className="text-base text-gray-900 block mt-1 font-mono font-bold">₹1.20 Cr</strong>
                </div>
                <div className="bg-emerald-500/[0.03] rounded-xl p-3 border border-emerald-500/10">
                  <span className="text-emerald-600/70 block font-semibold text-[9px] uppercase">Disbursed Funds</span>
                  <strong className="text-base text-emerald-600 block mt-1 font-mono font-bold">₹42.0L</strong>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100/50">
                  <span className="text-gray-400 block font-semibold text-[9px] uppercase">Remaining Payable</span>
                  <strong className="text-base text-gray-900 block mt-1 font-mono font-bold">₹78.0L</strong>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100/50">
                  <span className="text-gray-400 block font-semibold text-[9px] uppercase">SBI Loan Limit</span>
                  <strong className="text-base text-gray-900 block mt-1 font-mono font-bold">₹50.0L</strong>
                </div>
              </div>
            </div>
          </div>

          {/* 6. MATERIAL UTILIZATION STATS */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-space text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
              On-Site Material Inventory
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-inter text-gray-500">
              {[
                { name: "OPC 53 Cement", count: "120 bags", color: "bg-teal-600", width: "80%" },
                { name: "Fe 550 Steel", count: "2,600 kg", color: "bg-teal-600", width: "95%" },
                { name: "River Sand", count: "750 cft", color: "bg-teal-600", width: "60%" },
                { name: "Vitrified Tiles", count: "1,650 sqft", color: "bg-amber-500", width: "40%" },
              ].map((item) => (
                <div key={item.name} className="border border-gray-100 p-3 rounded-2xl hover:border-gray-200 transition-colors">
                  <span className="text-gray-400 block font-bold text-[9px] uppercase tracking-wider">{item.name}</span>
                  <strong className="text-gray-900 block mt-1 font-mono text-base font-bold">{item.count}</strong>
                  <div className="h-1 bg-gray-100 rounded-full mt-3 overflow-hidden">
                    <div className={`h-full ${item.color}`} style={{ width: item.width }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SURVEILLANCE, AI INSIGHTS, PREVIEW CARD */}
        <div className="space-y-6">
          
          {/* 7. DYNAMIC SITE CAMERA FEED */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm relative space-y-4">
            <h3 className="font-space text-base font-bold text-gray-900 border-b border-gray-100 pb-2">
              Site Telemetry Cameras
            </h3>
            
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-900 border border-gray-100 flex items-center justify-center group shadow-sm">
              <img 
                src="/images/construction_site.png" 
                alt="Front elevation live camera feed" 
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />
              
              <div className="absolute top-3 left-3 bg-red-600 text-white text-[8px] font-mono px-2 py-0.5 rounded-full font-bold uppercase animate-pulse shadow-sm">
                Live REC
              </div>
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[8px] font-mono px-2 py-0.5 rounded uppercase font-semibold">
                Camera 01
              </div>

              <div className="absolute inset-x-3 bottom-3 flex justify-between items-center bg-black/55 backdrop-blur-md px-3 py-2.5 rounded-xl border border-white/10 text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                <span>Front Elevation Stream</span>
                <span className="text-emerald-400">● Online</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center text-[10px] font-mono font-semibold uppercase text-gray-500">
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                <span className="text-gray-400 block font-bold text-[8px] tracking-wider">Site Photos</span>
                <strong className="text-base text-gray-900 block mt-1">12 uploads</strong>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                <span className="text-gray-400 block font-bold text-[8px] tracking-wider">Drone footage</span>
                <strong className="text-base text-gray-900 block mt-1">3 clips</strong>
              </div>
            </div>

            <Link 
              href="/live-monitor"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white text-xs font-bold font-inter text-gray-700 h-11 hover:bg-gray-50 cursor-pointer transition-all shadow-sm"
            >
              <span>Open Surveillance Room</span>
              <ArrowRight className="size-3.5 text-gray-500" />
            </Link>
          </div>

          {/* 8. REPORT COVER PAGE PREVIEW CARD */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-space text-base font-bold text-gray-900 border-b border-gray-100 pb-2">
              Generated Project Audits
            </h3>
            
            <div 
              onClick={() => setShowPdfPreview(true)}
              className="relative p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-teal-500 transition-all cursor-pointer group flex gap-4"
            >
              {/* Miniature PDF page render layout representation */}
              <div className="w-18 aspect-[1/1.4] bg-white border border-gray-200 rounded-md shadow-sm shrink-0 flex flex-col justify-between p-1.5 text-[4px] leading-tight select-none relative overflow-hidden group-hover:shadow-md transition-shadow">
                <div className="absolute inset-y-0 left-0 w-0.5 bg-teal-600" />
                <div className="font-bold text-teal-800 scale-[0.9] origin-left uppercase">GRIHABANDHU</div>
                <div className="space-y-1 py-1">
                  <div className="h-[2px] bg-gray-800 w-[80%] rounded-full" />
                  <div className="h-[2px] bg-gray-400 w-[60%] rounded-full" />
                  <div className="h-[2px] bg-gray-200 w-[40%] rounded-full" />
                </div>
                <div className="flex justify-between items-center text-[2px] border-t border-gray-100 pt-1 text-gray-300 font-mono">
                  <span>AUDIT</span>
                  <span>JULY 26</span>
                </div>
              </div>
              <div className="flex flex-col justify-between min-w-0">
                <div>
                  <h4 className="text-xs font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                    Official Construction Status PDF
                  </h4>
                  <p className="text-[10px] text-gray-400 mt-1 font-inter">
                    A4 PDF containing material totals, milestones completion, and site snapshots.
                  </p>
                </div>
                <span className="text-[9px] font-mono font-bold text-teal-600 flex items-center gap-1 mt-1">
                  <Eye className="size-3" /> Preview Document
                </span>
              </div>
            </div>
          </div>

          {/* 9. AI RECOMMENDATION CARDS */}
          <div className="bg-[#101311] border border-white/5 rounded-2xl p-6 text-white space-y-4 relative overflow-hidden shadow-md">
            <div className="absolute -top-16 -right-16 size-48 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-space text-xs font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-teal-400" /> AI Insights & Advisories
              </h3>
              <span className="text-[8px] font-mono font-bold text-teal-400 bg-teal-400/10 border border-teal-400/25 px-2 py-0.5 rounded-full uppercase">On Track</span>
            </div>

            <div className="space-y-4 font-inter text-xs">
              <div className="flex gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <CloudSun className="size-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#ffe17c] text-[11px] uppercase tracking-wide">Weather Outlook Warning</h4>
                  <p className="text-white/70 text-[10px] mt-0.5 leading-relaxed">
                    Showers forecast in Ranchi. Recommend adjusting the floor slab curing buffer by 48 hrs or adding early strength set accelerators.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <TrendingUp className="size-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-emerald-400 text-[11px] uppercase tracking-wide">Cost-Saving Optimization</h4>
                  <p className="text-white/70 text-[10px] mt-0.5 leading-relaxed">
                    Cement brand calibration identified ₹1.2L total savings by mapping volume procurement to ACC Gold structural concrete.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 10. PROJECT TEAM DIRECTORY */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm relative">
            <h3 className="font-space text-base font-bold text-gray-900 border-b border-gray-100 pb-3 mb-4">
              Your Project Team
            </h3>

            <div className="space-y-4">
              {summary.team.map((member) => {
                const status = getMemberStatus(member.role);
                return (
                  <div key={member.id} className="flex items-center gap-3 border-b border-gray-50 pb-3.5 last:border-b-0 last:pb-0">
                    <div className="relative shrink-0">
                      <span className="grid size-10 place-items-center rounded-xl bg-teal-50 border border-teal-100/50 text-xs font-bold text-teal-700">
                        {member.initials}
                      </span>
                      <span className={`absolute -bottom-1 -right-1 size-3 rounded-full border-2 border-white ${status.color}`} title={status.label} />
                    </div>

                    <div className="flex-grow min-w-0">
                      <h4 className="font-inter text-sm font-bold text-gray-900 truncate">{member.name}</h4>
                      <p className="text-[9px] font-mono text-gray-400 mt-0.5 uppercase tracking-wider">{member.role} · {status.label}</p>
                    </div>

                    <div className="flex gap-1 shrink-0">
                      <a 
                        href={`tel:${member.phone}`}
                        onClick={() => showToast(`Calling ${member.name}...`)}
                        className="grid size-8 place-items-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-900 cursor-pointer transition-colors shadow-sm"
                      >
                        <Phone className="size-3.5" />
                      </a>
                      <a 
                        href={`https://wa.me/${member.phone.replace(/[^0-9]/g, "")}`}
                        onClick={() => showToast(`Opening WhatsApp chat with ${member.name}...`)}
                        className="grid size-8 place-items-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-900 cursor-pointer transition-colors shadow-sm"
                      >
                        <MessageSquare className="size-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 11. QUICK ACTIONS CARD */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm relative">
            <div className="mb-4 border-b border-gray-100 pb-3 font-space text-base font-bold text-gray-900">
              Quick Actions
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Surveillance", href: "/live-monitor", icon: Video },
                { label: "Payments Hub", href: "/payments", icon: CreditCard },
                { label: "Drawings Vault", href: "/designs", icon: FolderOpen },
                { label: "Material Hub", href: "/materials", icon: Boxes },
                { label: "BOQ Estimates", href: "/boq", icon: FileText },
                { label: "Help & Contact", href: "/contact", icon: HelpCircle },
              ].map((act) => {
                const ActIcon = act.icon;
                return (
                  <Link 
                    key={act.label} 
                    href={act.href}
                    className="flex flex-col items-center justify-center p-3 rounded-xl border border-gray-100 hover:border-teal-600 bg-gray-50/50 hover:bg-teal-50/30 text-center text-gray-700 transition-all font-inter text-[9px] font-bold uppercase tracking-wider gap-1.5 hover:scale-[1.02]"
                  >
                    <ActIcon className="size-4 text-teal-600" />
                    <span>{act.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* PDF PREVIEW MODAL */}
      {showPdfPreview && (
        <div className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-gray-100 w-full max-w-4xl h-[90vh] rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-white/10">
            {/* Modal Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shrink-0">
              <div>
                <h3 className="font-space text-sm font-bold text-gray-900 uppercase tracking-wide">Report Document Preview</h3>
                <p className="text-[10px] text-gray-400 mt-0.5 font-mono">GrihaBandhu_ProjectReport_{p.projectName.replace(/\s+/g, "")}_{new Date().toISOString().slice(0, 10)}.pdf</p>
              </div>
              <button 
                onClick={() => setShowPdfPreview(false)}
                className="size-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 bg-white hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Modal body (Mock Pages) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-gray-200 flex flex-col items-center">
              {/* PAGE 1: COVER PAGE MOCK */}
              <div className="w-[595px] h-[842px] bg-white shadow-lg shrink-0 rounded border border-gray-300 relative p-16 flex flex-col justify-between font-inter text-gray-900 select-none scale-[0.8] lg:scale-100 my-[-84px] lg:my-0">
                {/* Accent vertical bar */}
                <div className="absolute top-0 left-0 w-3 h-full bg-teal-600" />
                <div>
                  <div className="font-bold text-2xl tracking-tight">GRIHABANDHU<span className="text-teal-600">.</span></div>
                  <div className="text-[7px] text-gray-400 font-mono tracking-widest mt-1">CONSTRUCTION OPERATING SYSTEM</div>
                  
                  <div className="mt-28">
                    <h1 className="text-4xl font-extrabold tracking-tight">PROJECT STATUS</h1>
                    <h1 className="text-4xl font-extrabold tracking-tight mt-1 text-teal-700">AUDIT REPORT</h1>
                    <div className="h-0.5 bg-gray-200 w-full mt-4" />
                    <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                      Comprehensive Site Inspections, Timeline Analytics, Financial Balances, and AI Resource Optimizations.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold border-b border-gray-100 pb-1 uppercase text-gray-400">Project Details</h4>
                  <table className="w-full text-[10px] mt-2 border-collapse">
                    <tbody>
                      <tr className="border-b border-gray-100"><td className="py-1 font-bold text-gray-400">Project Name</td><td className="py-1 text-gray-900">{p.projectName}</td></tr>
                      <tr className="border-b border-gray-100"><td className="py-1 font-bold text-gray-400">Reference ID</td><td className="py-1 text-gray-900">{p.id}</td></tr>
                      <tr className="border-b border-gray-100"><td className="py-1 font-bold text-gray-400">Client Name</td><td className="py-1 text-gray-900">{p.customerName}</td></tr>
                      <tr className="border-b border-gray-100"><td className="py-1 font-bold text-gray-400">Location</td><td className="py-1 text-gray-900">{p.location}</td></tr>
                      <tr><td className="py-1 font-bold text-gray-400">Overall Progress</td><td className="py-1 text-teal-600 font-bold">{p.progressPercent}% Certified Complete</td></tr>
                    </tbody>
                  </table>
                </div>

                <div className="text-[7px] text-gray-300 font-mono tracking-widest">
                  CONFIDENTIAL CLIENT ACCESS ONLY // ISSUED BY DIARCH GROUP
                </div>
              </div>

              {/* PAGE 2: STATS PAGE MOCK */}
              <div className="w-[595px] h-[842px] bg-white shadow-lg shrink-0 rounded border border-gray-300 relative p-16 flex flex-col justify-between font-inter text-gray-900 select-none scale-[0.8] lg:scale-100 my-[-84px] lg:my-0">
                <div className="absolute top-0 left-0 w-3 h-full bg-teal-600" />
                <div>
                  <div className="flex justify-between items-center text-[8px] text-gray-400 border-b border-gray-100 pb-2">
                    <span>GRIHABANDHU.COM</span>
                    <span>FINANCIAL AUDIT</span>
                  </div>

                  <h3 className="text-sm font-bold text-teal-700 mt-6 uppercase tracking-wide">1. Executive Overview</h3>
                  <div className="bg-gray-50 p-4 rounded-lg mt-2 grid grid-cols-3 text-center">
                    <div>
                      <span className="text-[8px] text-gray-400 uppercase font-bold">Progress</span>
                      <strong className="text-sm block mt-0.5 text-teal-700">{p.progressPercent}%</strong>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-400 uppercase font-bold">Days site</span>
                      <strong className="text-sm block mt-0.5">{p.daysOnSite} days</strong>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-400 uppercase font-bold">Remaining</span>
                      <strong className="text-sm block mt-0.5">{p.daysRemaining} days</strong>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-teal-700 mt-8 uppercase tracking-wide">2. Financial Snapshot</h3>
                  <div className="bg-gray-50 p-4 rounded-lg mt-2 grid grid-cols-3 text-center">
                    <div>
                      <span className="text-[8px] text-gray-400 uppercase font-bold">Contract Total</span>
                      <strong className="text-[11px] block mt-0.5">₹1.20 Cr</strong>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-400 uppercase font-bold">Paid to Date</span>
                      <strong className="text-[11px] block mt-0.5 text-emerald-600">₹42.0L</strong>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-400 uppercase font-bold">Payable Balance</span>
                      <strong className="text-[11px] block mt-0.5">₹78.0L</strong>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="text-[10px] font-bold text-gray-900 border-b border-gray-100 pb-1">Payment Milestone Timeline</div>
                    <table className="w-full text-[8px] mt-2 border-collapse">
                      <thead>
                        <tr className="bg-teal-50 border-b border-teal-100 text-teal-700 font-bold text-left"><th className="p-1">Milestone Stage</th><th className="p-1">Amount</th><th className="p-1">Date</th><th className="p-1">Status</th></tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100"><td className="p-1">Site survey and plinth</td><td className="p-1">₹18.0L</td><td className="p-1">14 Feb</td><td className="p-1 font-bold text-emerald-600">PAID</td></tr>
                        <tr className="border-b border-gray-100"><td className="p-1">Ground floor column structural casting</td><td className="p-1">₹24.0L</td><td className="p-1">23 Jun</td><td className="p-1 font-bold text-emerald-600">PAID</td></tr>
                        <tr className="border-b border-gray-100"><td className="p-1">Ground floor beam and slab casting</td><td className="p-1">₹18.0L</td><td className="p-1">15 Jul</td><td className="p-1 font-bold text-amber-600">ACTIVE</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="text-center text-[7px] text-gray-300 font-mono">
                  Page 2 of 3
                </div>
              </div>
            </div>

            {/* Modal Footer actions */}
            <div className="bg-white border-t border-gray-200 px-6 py-4 flex justify-end gap-3 shrink-0">
              <button 
                onClick={() => setShowPdfPreview(false)}
                className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl border border-gray-200 transition-colors cursor-pointer"
              >
                Close Preview
              </button>
              <button 
                onClick={async () => {
                  setShowPdfPreview(false);
                  await handleGenerateReport();
                }}
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-xs font-bold text-white rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <Download className="size-3.5" /> Download Official PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Lock(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
