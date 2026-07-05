"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { 
  Check, 
  CreditCard, 
  Clock, 
  Lock, 
  Landmark, 
  Calculator, 
  ShieldCheck, 
  Download, 
  Share2, 
  Activity, 
  Percent, 
  ArrowRight, 
  Coins, 
  TrendingUp, 
  HelpCircle,
  AlertTriangle,
  Receipt,
  FileCheck,
  Building,
  ShieldAlert,
  ArrowUpRight,
  Sparkles,
  X,
  User,
  Compass,
  DollarSign
} from "lucide-react";

type PaymentMilestone = { id: string; label: string; date: string; amount: string; amountInr: number; status: string; certificationNote: string };
type PaymentsResponse = {
  milestones: PaymentMilestone[];
  summary: {
    paidTotal: number;
    paidTotalLabel: string;
    scheduleTotal: number;
    scheduleTotalLabel: string;
    due: PaymentMilestone | null;
  };
};

async function fetchPayments(): Promise<PaymentsResponse> {
  const response = await fetch("/api/payments");
  if (!response.ok) throw new Error("Unable to load payments");
  return response.json();
}

async function createIntent(method: "upi" | "neft" | "emi") {
  const response = await fetch("/api/payments/intents", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ method }),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error ?? "Unable to create payment intent");
  }
  return response.json() as Promise<{ id: string; amountInr: number; method: string }>;
}

async function confirmPayment(paymentIntentId: string) {
  const response = await fetch("/api/payments/mock-confirm", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ paymentIntentId }),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error ?? "Unable to confirm payment");
  }
  return response.json() as Promise<{ receipt: { receiptNumber: string } }>;
}

// Circular progress component for cards
function ProgressRing({ percent, size = 48, stroke = 4.5, className }: { percent: number; size?: number; stroke?: number; className?: string }) {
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

// Mock timeline construction photos mapping
const milestonePhotos = [
  "/images/drone_view.png",      // Stage 1
  "/images/drone_view.png",      // Stage 2
  "/images/construction_site.png", // Stage 3
  "/images/construction_site.png", // Stage 4
  "/images/villa_render.png",      // Stage 5
  "/images/villa_render.png"       // Stage 6
];

export default function PaymentsPage() {
  const [toastText, setToastText] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ["payments"], queryFn: fetchPayments });
  
  // Interactive Loan Widgets States
  const [loanTab, setLoanTab] = useState<"calculator" | "checker" | "compare">("calculator");
  const [loanAmount, setLoanAmount] = useState(5000000); 
  const [loanTenure, setLoanTenure] = useState(20); 
  const [monthlyIncome, setMonthlyIncome] = useState(120000);
  const [showLoanDocMessage, setShowLoanDocMessage] = useState(false);

  const actionMutation = useMutation({
    mutationFn: async (method: "upi" | "neft" | "emi") => {
      const intent = await createIntent(method);
      if (method === "upi") {
        const confirmed = await confirmPayment(intent.id);
        return { method, receiptNumber: confirmed.receipt.receiptNumber };
      }
      return { method, receiptNumber: null };
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      if (result.method === "upi") showToast(`Mock payment successful. Receipt ${result.receiptNumber} generated.`);
      if (result.method === "neft") showToast("NEFT intent saved. Bank details copied for manual transfer tracking.");
      if (result.method === "emi") showToast("EMI assistance request saved. Partner bank team will follow up.");
    },
    onError: (error) => showToast(error instanceof Error ? error.message : "Payment action failed."),
  });

  const milestones = data?.milestones ?? [];
  const due = data?.summary.due;
  const paidTotal = data?.summary.paidTotal ?? 4200000;
  const scheduleTotal = data?.summary.scheduleTotal ?? 9480000;

  // Constants
  const totalProjectValue = 12000000; 
  const remainingProjectValue = totalProjectValue - paidTotal;
  const completionPercentage = Math.round((paidTotal / totalProjectValue) * 100);

  // EMI calculations
  const interestRate = 8.5;
  const r = interestRate / 12 / 100;
  const n = loanTenure * 12;
  const emi = Math.round((loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));

  // Eligibility calculations
  const maxEmiAllowed = Math.round(monthlyIncome * 0.5); 
  const eligibleLoan = Math.round(maxEmiAllowed / ((r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)));

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  const getMilestoneStatusDetails = (status: string, idx: number) => {
    if (status === "Paid") {
      return {
        icon: <Check className="size-4 text-emerald-600" />,
        badgeClass: "bg-emerald-500/10 border-emerald-500/20 text-emerald-800",
        indicatorClass: "bg-emerald-500",
        approval: "Verified & Disbursed",
        iconContainer: "bg-emerald-50 border-emerald-100",
        statusText: "Paid",
      };
    }
    if (status === "Due") {
      return {
        icon: <Clock className="size-4 text-amber-600 animate-pulse" />,
        badgeClass: "bg-amber-500/10 border-amber-500/20 text-amber-800",
        indicatorClass: "bg-amber-500",
        approval: "Engineer Certified",
        iconContainer: "bg-amber-50 border-amber-100",
        statusText: "Due Soon",
      };
    }
    if (idx === 5) {
      return {
        icon: <Activity className="size-4 text-blue-600 animate-pulse" />,
        badgeClass: "bg-blue-500/10 border-blue-500/20 text-blue-800",
        indicatorClass: "bg-blue-500",
        approval: "Verification Pending",
        iconContainer: "bg-blue-50 border-blue-100",
        statusText: "Under Review",
      };
    }
    return {
      icon: <Lock className="size-4 text-gray-400" />,
      badgeClass: "bg-gray-50 text-gray-500 border-gray-200",
      indicatorClass: "bg-gray-200",
      approval: "Locked (Dependency)",
      iconContainer: "bg-gray-50 border-gray-100",
      statusText: "Locked",
    };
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

      {/* 1. VISUAL PROP HEADER HERO */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm relative overflow-hidden grid lg:grid-cols-[1.25fr_0.75fr]">
        <div className="p-6 lg:p-8 flex flex-col justify-between space-y-6 z-10 relative">
          <div>
            <div className="flex flex-wrap gap-2.5">
              <span className="bg-teal-50 border border-teal-100 px-3 py-1 rounded-full text-[9px] font-bold tracking-wider text-teal-700 uppercase font-mono">🏠 Villa Ranchi Configuration</span>
              <span className="bg-gray-50 border border-gray-150 px-3 py-1 rounded-full text-[9px] font-bold tracking-wider text-gray-500 uppercase font-mono">📐 2400 sqft</span>
              <span className="bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full text-[9px] font-bold tracking-wider text-emerald-700 uppercase font-mono">🟢 Project Active</span>
            </div>
            <h1 className="mt-4 text-3xl lg:text-4xl font-extrabold tracking-tight font-space leading-tight text-gray-900">
              Financial Control Center
            </h1>
            <p className="mt-2 text-sm text-gray-500 font-inter">
              Review certified billing schedules, release escrow milestones, configure loan eligibility limits, or review GST receipts.
            </p>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => showToast("Exporting official tax invoices as PDF...")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white text-[11px] font-bold font-inter text-gray-700 px-4.5 py-2.5 hover:bg-gray-50 cursor-pointer shadow-sm"
            >
              <Download className="size-3.5 text-gray-500" /> Export Invoices
            </button>
            <button 
              onClick={() => showToast("Sharing financial ledger link...")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white text-[11px] font-bold font-inter text-gray-700 px-4.5 py-2.5 hover:bg-gray-50 cursor-pointer shadow-sm"
            >
              <Share2 className="size-3.5 text-gray-500" /> Share Ledger
            </button>
          </div>
        </div>

        {/* Construction site visual representation */}
        <div className="relative h-64 lg:h-auto overflow-hidden group min-h-[220px]">
          <img 
            src="/images/construction_site.png" 
            alt="Villa construction site progress" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute top-4 right-4 bg-teal-600 text-white text-[8px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-widest">
            LIVE BUILD SNAPSHOT
          </div>
          <div className="absolute bottom-4 left-5 text-white z-10 font-inter">
            <h4 className="text-xs font-bold leading-tight uppercase tracking-wider">Ground Floor structural column works</h4>
            <p className="text-[9px] text-white/70 mt-0.5 font-mono">Patna-Ranchi luxury builder audits</p>
          </div>
        </div>
      </div>

      {/* 2. TOP SUMMARY VISUAL CARDS */}
      <section className="grid gap-4 grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Project ID", val: "GRB-0412", desc: "Patna Site", icon: Building },
          { label: "Contract Total", val: "₹1.20 Cr", desc: "Full Scope", icon: Landmark },
          { label: "Amount Paid", val: `₹${(paidTotal / 100000).toFixed(0)}L`, desc: "35% Disbursed", icon: Coins },
          { label: "Payable Balance", val: `₹${(remainingProjectValue / 100000).toFixed(0)}L`, desc: "3 Stages Left", icon: Receipt },
          { label: "Completion Ratio", val: `${completionPercentage}%`, desc: "Stage certified", icon: Percent, type: "ring" },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-white border border-gray-100 rounded-2xl p-4.5 shadow-sm flex items-center justify-between transition-all hover:scale-[1.01]">
              <div className="min-w-0 flex-1">
                <span className="text-[9px] text-gray-400 font-mono font-bold uppercase tracking-wider block">{card.label}</span>
                <strong className="text-gray-900 block font-space text-lg font-bold mt-1.5 leading-none">{card.val}</strong>
                <span className="text-[9px] text-gray-400 mt-1 block font-inter">{card.desc}</span>
              </div>
              <div className="shrink-0 ml-3">
                {card.type === "ring" ? (
                  <div className="relative flex items-center justify-center">
                    <ProgressRing percent={completionPercentage} size={42} stroke={4} />
                    <span className="absolute text-[8px] font-mono font-bold text-teal-700">{completionPercentage}%</span>
                  </div>
                ) : (
                  <span className="grid size-9 place-items-center bg-teal-50 border border-teal-100/30 rounded-xl text-teal-600 shrink-0">
                    <Icon className="size-4.5" />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. CERTIFICATION PASS ALERT SEAL */}
      <div className="bg-amber-500/[0.03] border border-amber-500/15 rounded-2xl p-5 grid md:grid-cols-[1.1fr_0.9fr] gap-4 items-center">
        <div className="flex gap-3.5">
          <span className="grid size-12 place-items-center bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-700 shrink-0">
            <Sparkles className="size-6 animate-pulse" />
          </span>
          <div>
            <h4 className="font-space text-base font-bold text-gray-950 leading-tight">Disbursement Milestone Certified</h4>
            <p className="text-xs text-gray-500 font-inter mt-1">
              Engineer <strong className="text-gray-900">Suresh Rao</strong> signed off the Ground Floor Columns audit. Budget releases are verified secure and PCI-compliant.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 md:justify-end font-mono text-xs font-semibold text-gray-500">
          <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm min-w-[120px]">
            <span className="text-[8px] text-gray-400 uppercase tracking-widest block font-bold">Upcoming payment</span>
            <strong className="text-sm text-gray-900 block mt-1">{due ? due.label : "GF Slab Stage"}</strong>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm min-w-[120px]">
            <span className="text-[8px] text-gray-400 uppercase tracking-widest block font-bold">Certified value</span>
            <strong className="text-sm text-red-600 block mt-1 font-bold">{due ? `₹${due.amountInr.toLocaleString("en-IN")}` : "₹18.0L"}</strong>
          </div>
        </div>
      </div>

      {/* WORKSPACE COLUMN GRID */}
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        
        {/* LEFT COLUMN: VISUAL timeline, SPARK LINES, TRUST INDICATORS */}
        <div className="space-y-6">
          
          {/* PAYMENT TIMELINE */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm relative">
            <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h2 className="font-space text-base font-bold text-gray-950 tracking-tight">Payment Milestone Journey</h2>
                <p className="text-xs text-gray-400 mt-1 font-inter">Follow the construction milestones sequence, backed by engineer field photos.</p>
              </div>
              <span className="font-mono text-xs font-bold text-teal-600 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full">
                ₹{paidTotal.toLocaleString("en-IN")} Disbursed
              </span>
            </div>

            <div className="relative pl-6 space-y-6">
              {/* Vertical path timeline line */}
              <div className="absolute top-2 bottom-2 left-[12px] w-0.5 bg-gray-100" />

              {milestones.map((milestone, idx) => {
                const details = getMilestoneStatusDetails(milestone.status, idx);
                const isDue = milestone.status === "Due";
                const thumbnail = milestonePhotos[idx];

                return (
                  <div 
                    key={milestone.id} 
                    className={`relative flex flex-col gap-3 transition-all ${
                      isDue ? "bg-amber-500/[0.02] border border-amber-500/10 p-4 rounded-2xl -ml-4" : ""
                    }`}
                  >
                    {/* Circle icon timeline marker */}
                    <div className={`absolute -left-[24px] top-1 grid size-6 place-items-center rounded-full shadow-sm z-10 border ${details.iconContainer}`}>
                      {details.icon}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      {/* Left: Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-inter text-sm font-bold text-gray-950">
                            {milestone.label}
                          </h4>
                          <span className={`px-2 py-0.5 border text-[8px] font-bold rounded-full select-none capitalize ${details.badgeClass}`}>
                            {details.statusText}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-mono mt-1 uppercase font-semibold">
                          Cert. Approval: {milestone.date} · {details.approval}
                        </p>
                      </div>

                      {/* Right: Price card */}
                      <div className="shrink-0 font-mono text-right flex flex-col items-end">
                        <strong className="text-gray-900 text-sm font-bold">{milestone.amount}</strong>
                      </div>
                    </div>

                    {/* Progress image thumbnail & RERA audit logs */}
                    {milestone.certificationNote && (
                      <div className="p-3 bg-gray-50/50 border border-gray-100 rounded-xl flex flex-col sm:flex-row gap-3">
                        {thumbnail && (
                          <div className="w-20 aspect-video rounded-lg overflow-hidden border border-gray-150 shrink-0">
                            <img src={thumbnail} alt={milestone.label} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="flex gap-2 text-[11px] text-gray-500 font-inter leading-relaxed">
                          <FileCheck className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{milestone.certificationNote}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* FINANCIAL LEDGER GRAPHIC */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-space text-base font-bold text-gray-950 border-b border-gray-100 pb-3">
              Financial analytics & budget
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="border border-gray-100 bg-gray-50 rounded-xl p-3.5">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block font-mono">Disbursed Total</span>
                <strong className="font-mono text-lg font-bold text-gray-900 mt-2 block">₹{(paidTotal / 100000).toFixed(0)}L</strong>
                <span className="text-[9px] text-emerald-600 block mt-1 font-semibold">✓ verified bank ledger</span>
              </div>
              <div className="border border-gray-100 bg-gray-50 rounded-xl p-3.5">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block font-mono">Payable Balance</span>
                <strong className="font-mono text-lg font-bold text-gray-900 mt-2 block">₹{(remainingProjectValue / 100000).toFixed(0)}L</strong>
                <span className="text-[9px] text-gray-400 block mt-1">3 milestones locked</span>
              </div>
              <div className="border border-gray-100 bg-gray-50 rounded-xl p-3.5 col-span-2 md:col-span-1">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block font-mono">18% GST share</span>
                <strong className="font-mono text-lg font-bold text-gray-900 mt-2 block">₹{((paidTotal * 0.18) / 100000).toFixed(2)}L</strong>
                <span className="text-[9px] text-gray-400 block mt-1">calculated tax</span>
              </div>
            </div>

            {/* Sparkline trend widget */}
            <div className="border border-gray-100 bg-gray-50 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Release Timeline Trends</span>
                <div className="text-[11px] text-gray-500 font-inter mt-1 leading-snug">Disbursement rates correspond to site physical slab inspections.</div>
              </div>
              
              <div className="shrink-0 flex items-center gap-2">
                <svg className="w-24 h-8 stroke-teal-700 stroke-2 fill-none" viewBox="0 0 100 30">
                  <path d="M 0,25 Q 15,10 30,22 T 60,8 T 85,20 T 100,5" strokeLinecap="round" />
                </svg>
                <span className="text-[9px] font-mono text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">+5% MOM</span>
              </div>
            </div>
          </div>

          {/* TRUST COMPLIANCE BADGES */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 space-y-3.5">
            <h4 className="font-space text-xs font-bold uppercase tracking-widest text-gray-400 pb-1.5 border-b border-gray-200">
              Audit Transparency Guidelines
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-inter text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-emerald-600 shrink-0" />
                <span>RERA Verified Account</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-emerald-600 shrink-0" />
                <span>PCI DSS Secure Gateway</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-emerald-600 shrink-0" />
                <span>GST Registered Invoices</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-emerald-600 shrink-0" />
                <span>Escrow Trust Protection</span>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DISBURSEMENT INTENTS, BANK LOANS */}
        <div className="space-y-6">
          
          {/* DISBURSEMENT OVERVIEW CARD */}
          <div className="bg-[#101311] border border-white/5 rounded-2xl p-6 text-white space-y-5 relative overflow-hidden shadow-md">
            <div className="absolute -top-16 -right-16 size-48 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between z-10 relative">
              <h3 className="font-space text-xs font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1">
                <Sparkles className="size-3.5 text-teal-400" /> Escrow Release Status
              </h3>
              <span className="px-2.5 py-0.5 bg-teal-400/10 text-teal-400 border border-teal-400/25 rounded-full text-[8px] font-mono font-bold uppercase tracking-wider">
                ✓ Bank Approved
              </span>
            </div>

            {/* Circular summary proportion */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/5 p-4 rounded-xl z-10 relative">
              <div className="relative shrink-0 flex items-center justify-center">
                <ProgressRing percent={completionPercentage} size={70} stroke={6} />
                <span className="absolute font-mono text-xs font-bold text-white">{completionPercentage}%</span>
              </div>

              <div className="min-w-0">
                <div className="text-[8px] text-white/50 font-mono uppercase tracking-wider">Verified release</div>
                <div className="font-mono text-xs font-bold text-white mt-1 leading-snug">
                  ₹{(paidTotal / 100000).toFixed(0)}L of ₹{(scheduleTotal / 100000).toFixed(0)}L certified schedule total
                </div>
                <p className="text-[10px] text-white/40 mt-1 leading-normal font-inter">
                  Funds released under multi-signature RERA builder trust accounts.
                </p>
              </div>
            </div>

            {/* Outstanding Due Card */}
            <div className="bg-teal-600 p-5 rounded-xl text-white">
              <div className="text-[8px] font-bold uppercase tracking-widest text-[#ffe17c] mb-1 font-mono">
                Disbursement Amount Outstanding
              </div>
              <div className="font-space text-3xl font-extrabold tracking-tight text-white leading-none">
                {due ? `₹${due.amountInr.toLocaleString("en-IN")}` : "₹0"}
              </div>
              <div className="mt-3.5 font-mono text-[9px] uppercase text-white/70 border-t border-white/10 pt-2.5 flex gap-1.5">
                <AlertTriangle className="size-3.5 text-[#ffe17c] shrink-0 mt-0.5" />
                <span>{due ? `${due.label} // certified ${due.date}` : "No outstanding invoices"}</span>
              </div>
            </div>
          </div>

          {/* SECURE DISBURSEMENT CHANNEL SELECTOR */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-space text-xs font-bold uppercase tracking-widest text-gray-400 pb-1.5 border-b border-gray-150">
              Select Disbursement Channel
            </h3>

            <div className="space-y-2.5">
              <button
                className="w-full flex items-center justify-between rounded-xl bg-teal-600 text-[#ffe17c] hover:bg-teal-700 h-12 px-4 text-xs font-semibold font-inter uppercase tracking-wider transition-all cursor-pointer shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
                disabled={actionMutation.isPending || !due}
                onClick={() => actionMutation.mutate("upi")}
                type="button"
              >
                <span className="flex items-center gap-2">
                  <CreditCard className="size-4" /> Razorpay UPI / Card
                </span>
                <span className="text-[9px] font-mono lowercase tracking-normal text-white/70">instant · 0% fee</span>
              </button>
              <button
                className="w-full flex items-center justify-between rounded-xl border border-gray-200 bg-white text-gray-700 h-12 px-4 text-xs font-semibold font-inter uppercase tracking-wider hover:bg-gray-50 transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                disabled={actionMutation.isPending || !due}
                onClick={() => actionMutation.mutate("neft")}
                type="button"
              >
                <span className="flex items-center gap-2">
                  <Landmark className="size-4 text-teal-600" /> RBI NEFT / RTGS
                </span>
                <span className="text-[9px] font-mono lowercase tracking-normal text-gray-400">2-4 hrs · RBI Secured</span>
              </button>
              <button
                className="w-full flex items-center justify-between rounded-xl border border-gray-200 bg-white text-gray-700 h-12 px-4 text-xs font-semibold font-inter uppercase tracking-wider hover:bg-gray-50 transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                disabled={actionMutation.isPending || !due}
                onClick={() => actionMutation.mutate("emi")}
                type="button"
              >
                <span className="flex items-center gap-2">
                  <Calculator className="size-4 text-teal-600" /> SBI / HDFC Bank EMI
                </span>
                <span className="text-[9px] font-mono lowercase tracking-normal text-gray-400">Pre-approved line</span>
              </button>
            </div>
          </div>

          {/* HOME LOAN CALCULATOR WIDGET */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm relative space-y-4">
            <div>
              <h3 className="font-space text-base font-bold text-gray-950">Home Loan Credit Line</h3>
              <p className="text-xs text-gray-400 mt-0.5 font-inter">
                Pre-approved credit line options from partner banks. Code: <strong className="text-gray-900 font-mono">GRB-HOMELOAN-2026</strong>
              </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-gray-100 pb-2">
              {[
                { id: "calculator", label: "EMI Calculator" },
                { id: "checker", label: "Eligibility Check" },
                { id: "compare", label: "Compare Bank Rates" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLoanTab(tab.id as any)}
                  className={`flex-1 text-center py-2 text-[10px] font-bold font-inter rounded-lg cursor-pointer transition-all uppercase tracking-wide ${
                    loanTab === tab.id 
                      ? "bg-teal-600 text-white shadow-sm" 
                      : "hover:bg-gray-50 text-gray-500"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab 1: Calculator */}
            {loanTab === "calculator" && (
              <div className="space-y-4 font-inter text-xs text-gray-500 animate-fadeIn">
                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-gray-700">
                    <span>Desired Loan Amount</span>
                    <span className="font-mono text-teal-700">₹{(loanAmount / 100000).toFixed(0)} Lakhs</span>
                  </div>
                  <input
                    type="range"
                    min={1000000}
                    max={15000000}
                    step={50000}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-gray-700">
                    <span>Tenure Period</span>
                    <span className="font-mono text-teal-700">{loanTenure} Years</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                    className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                  />
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-3.5 text-center">
                  <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wider font-mono">Estimated Monthly EMI</div>
                  <div className="font-space text-2xl font-bold text-teal-700 mt-1.5">
                    ₹{emi.toLocaleString("en-IN")} <span className="text-xs text-gray-500 font-normal">/ month</span>
                  </div>
                  <div className="text-[8px] text-gray-400 mt-1 font-mono uppercase">Calculated at standard 8.50% interest rate</div>
                </div>
              </div>
            )}

            {/* Tab 2: Checker */}
            {loanTab === "checker" && (
              <div className="space-y-4 font-inter text-xs text-gray-500 animate-fadeIn">
                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-gray-700">
                    <span>Monthly Income (INR)</span>
                    <span className="font-mono text-teal-700">₹{monthlyIncome.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min={30000}
                    max={300000}
                    step={5000}
                    value={monthlyIncome}
                    onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                    className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                  />
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-3.5 text-center">
                  <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wider font-mono">Eligible Loan Amount limit</div>
                  <div className="font-space text-2xl font-bold text-emerald-600 mt-1.5">
                    ₹{(eligibleLoan / 100000).toFixed(1)} Lakhs
                  </div>
                  <div className="text-[8px] text-gray-400 mt-1 font-mono uppercase">Estimated Max EMI: ₹{maxEmiAllowed.toLocaleString("en-IN")} / month</div>
                </div>
              </div>
            )}

            {/* Tab 3: Compare */}
            {loanTab === "compare" && (
              <div className="space-y-3 animate-fadeIn">
                {[
                  { bank: "SBI Home Loan", desc: "Up to ₹2 Cr · 30-yr · pre-approved ₹85L", rate: "8.50% p.a." },
                  { bank: "HDFC Home Loan", desc: "Faster approval · NRI · pre-approved ₹80L", rate: "8.65% p.a." },
                  { bank: "Bajaj Finserv", desc: "Starts post-build · pre-approved ₹75L", rate: "9.00% p.a." },
                ].map((loan) => (
                  <div key={loan.bank} className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-b-0 last:pb-0 font-inter text-xs font-semibold text-gray-700">
                    <div className="flex gap-3">
                      <span className="grid size-8 shrink-0 place-items-center rounded bg-teal-50 text-teal-700">
                        <Landmark className="size-4" />
                      </span>
                      <div>
                        <div className="font-bold text-gray-950 text-sm">{loan.bank}</div>
                        <div className="text-[10px] text-gray-400 font-semibold mt-0.5">{loan.desc}</div>
                      </div>
                    </div>
                    <strong className="text-sm font-bold text-teal-700 font-mono">{loan.rate}</strong>
                  </div>
                ))}
              </div>
            )}

            {/* Document list helper */}
            {showLoanDocMessage && (
              <div className="bg-gray-50 border border-gray-150 p-3.5 rounded-xl text-[11px] font-inter text-gray-500 leading-relaxed">
                🗂️ <strong>Required Documents:</strong> Salary slips, Form 16, bank statements, Aadhar/PAN cards, and RERA property agreement. direct uploads verified in 24 hours.
              </div>
            )}

            <div className="flex gap-2">
              <button
                className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white text-xs font-bold font-inter text-gray-700 h-10 hover:bg-gray-55 cursor-pointer shadow-sm"
                onClick={() => setShowLoanDocMessage(!showLoanDocMessage)}
                type="button"
              >
                Document List
              </button>
              <button
                className="flex-grow flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white h-10 text-xs font-bold font-inter uppercase cursor-pointer shadow-sm"
                onClick={() => showToast("Requesting home loan document submission panel...")}
                type="button"
              >
                Apply Pre-Approval <ArrowUpRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
