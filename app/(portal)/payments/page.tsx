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
  AlertTriangle,
  Receipt,
  FileCheck,
  Building,
  ArrowUpRight,
  Sparkles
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

function ProgressRing({ percent, size = 48, stroke = 4.5, className }: { percent: number; size?: number; stroke?: number; className?: string }) {
  const radius = (size - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <svg width={size} height={size} className={className}>
      <circle
        stroke="#E5E7EB"
        fill="transparent"
        strokeWidth={stroke}
        r={radius}
        cx={size / 2}
        cy={size / 2}
      />
      <circle
        stroke="#D6A34A"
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

  const totalProjectValue = 12000000; 
  const remainingProjectValue = totalProjectValue - paidTotal;
  const completionPercentage = Math.round((paidTotal / totalProjectValue) * 100);

  const interestRate = 8.5;
  const r = interestRate / 12 / 100;
  const n = loanTenure * 12;
  const emi = Math.round((loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));

  const maxEmiAllowed = Math.round(monthlyIncome * 0.5); 
  const eligibleLoan = Math.round(maxEmiAllowed / ((r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)));

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  const getMilestoneStatusDetails = (status: string, idx: number) => {
    if (status === "Paid") {
      return {
        icon: <Check className="size-4 text-[#22C55E]" />,
        badgeClass: "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]",
        indicatorClass: "bg-[#22C55E]",
        approval: "Verified & Disbursed",
        iconContainer: "bg-white border-[#E5E7EB]",
        statusText: "Paid",
      };
    }
    if (status === "Due") {
      return {
        icon: <Clock className="size-4 text-[#F59E0B] animate-pulse" />,
        badgeClass: "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]",
        indicatorClass: "bg-[#F59E0B]",
        approval: "Engineer Certified",
        iconContainer: "bg-white border-[#E5E7EB]",
        statusText: "Due Soon",
      };
    }
    if (idx === 5) {
      return {
        icon: <Activity className="size-4 text-blue-600 animate-pulse" />,
        badgeClass: "bg-blue-500/10 border-blue-500/20 text-blue-800",
        indicatorClass: "bg-blue-500",
        approval: "Verification Pending",
        iconContainer: "bg-white border-[#E5E7EB]",
        statusText: "Under Review",
      };
    }
    return {
      icon: <Lock className="size-4 text-[#6B7280]" />,
      badgeClass: "bg-[#FAFAF8] text-[#6B7280] border-[#E5E7EB]",
      indicatorClass: "bg-[#E5E7EB]",
      approval: "Locked (Dependency)",
      iconContainer: "bg-white border-[#E5E7EB]",
      statusText: "Locked",
    };
  };

  const isOverBudget = paidTotal > 9000000;
  const budgetDifference = paidTotal - 9000000;
  const budgetPercentageDiff = Math.round((budgetDifference / 9000000) * 100);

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

      {/* HEADER COMMAND BAR */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#E5E7EB] pb-6">
        <div>
          <span className="font-mono text-[9px] font-bold text-[#D6A34A] bg-[#D6A34A]/10 px-2.5 py-0.5 rounded-full border border-[#D6A34A]/20 uppercase tracking-widest">
            FINANCIAL TRANSACTION MANAGER
          </span>
          <h1 className="mt-2 text-[48px] font-extrabold tracking-[-0.04em] text-[#111111] leading-none">Payments & Escrow</h1>
          <p className="mt-2 text-base text-[#6B7280]">
            Review billing schedules, certified stages, release escrow milestones, or plan credit lines.
          </p>
        </div>

        <div className="flex gap-2.5">
          <button 
            onClick={() => showToast("Exporting official tax invoices as PDF...")}
            className="inline-flex items-center gap-1.5 rounded-[16px] border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] px-4.5 py-2.5 hover:bg-neutral-50 cursor-pointer shadow-sm transition-all"
          >
            <Download className="size-4 text-[#6B7280]" /> Export Invoices
          </button>
          <button 
            onClick={() => showToast("Sharing financial ledger link...")}
            className="inline-flex items-center gap-1.5 rounded-[16px] border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] px-4.5 py-2.5 hover:bg-neutral-50 cursor-pointer shadow-sm transition-all"
          >
            <Share2 className="size-4 text-[#6B7280]" /> Share Ledger
          </button>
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
            <div key={card.label} className="bg-white border border-[#E5E7EB] rounded-[20px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.02)] flex items-center justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
              <div className="min-w-0 flex-1">
                <span className="text-[9px] text-[#6B7280] font-mono font-bold uppercase tracking-wider block">{card.label}</span>
                <strong className="text-[#111111] block font-sans text-xl font-extrabold mt-1.5 leading-none">{card.val}</strong>
                <span className="text-[9px] text-[#6B7280] mt-1 block font-inter">{card.desc}</span>
              </div>
              <div className="shrink-0 ml-3">
                {card.type === "ring" ? (
                  <div className="relative flex items-center justify-center">
                    <ProgressRing percent={completionPercentage} size={42} stroke={4} />
                    <span className="absolute text-[8px] font-mono font-bold text-[#D6A34A]">{completionPercentage}%</span>
                  </div>
                ) : (
                  <span className="grid size-9 place-items-center bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-[#D6A34A] shrink-0">
                    <Icon className="size-4.5" />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. CERTIFICATION PASS ALERT SEAL */}
      <div className="bg-[#D6A34A]/5 border border-[#D6A34A]/15 rounded-[20px] p-6 grid md:grid-cols-[1.1fr_0.9fr] gap-4 items-center">
        <div className="flex gap-4">
          <span className="grid size-12 place-items-center bg-[#D6A34A]/10 border border-[#D6A34A]/20 rounded-xl text-[#D6A34A] shrink-0">
            <Sparkles className="size-6 animate-pulse" />
          </span>
          <div>
            <h4 className="font-sans text-base font-bold text-[#111111] leading-tight">Disbursement Milestone Certified</h4>
            <p className="text-xs text-[#6B7280] font-inter mt-1">
              Engineer <strong className="text-[#111111]">Suresh Rao</strong> signed off the Ground Floor Columns audit. Budget releases are verified secure and PCI-compliant.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 md:justify-end font-mono text-xs font-semibold text-[#6B7280]">
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-3 shadow-sm min-w-[120px]">
            <span className="text-[8px] text-[#6B7280] uppercase tracking-widest block font-bold">Upcoming payment</span>
            <strong className="text-sm text-[#111111] block mt-1">{due ? due.label : "GF Slab Stage"}</strong>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-3 shadow-sm min-w-[120px]">
            <span className="text-[8px] text-[#6B7280] uppercase tracking-widest block font-bold">Certified value</span>
            <strong className="text-sm text-[#EF4444] block mt-1 font-bold">{due ? `₹${due.amountInr.toLocaleString("en-IN")}` : "₹18.0L"}</strong>
          </div>
        </div>
      </div>

      {/* WORKSPACE COLUMN GRID */}
      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        
        {/* LEFT COLUMN: VISUAL timeline, SPARK LINES, TRUST INDICATORS */}
        <div className="space-y-8">
          
          {/* PAYMENT TIMELINE */}
          <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
            <div className="mb-6 flex items-center justify-between border-b border-[#E5E7EB] pb-4 relative z-10">
              <div>
                <h2 className="font-sans text-lg font-bold text-[#111111] tracking-tight">Payment Milestone Journey</h2>
                <p className="text-xs text-[#6B7280] mt-1 font-inter">Follow the construction milestones sequence, backed by engineer field photos.</p>
              </div>
              <span className="font-mono text-xs font-bold text-[#D6A34A] bg-[#D6A34A]/10 border border-[#D6A34A]/20 px-3 py-1 rounded-full">
                ₹{paidTotal.toLocaleString("en-IN")} Disbursed
              </span>
            </div>

            <div className="relative pl-6 space-y-6 relative z-10">
              <div className="absolute top-2 bottom-2 left-[12px] w-px bg-[#E5E7EB]" />

              {milestones.map((milestone, idx) => {
                const details = getMilestoneStatusDetails(milestone.status, idx);
                const isDue = milestone.status === "Due";
                const thumbnail = milestonePhotos[idx];

                return (
                  <div 
                    key={milestone.id} 
                    className={`relative flex flex-col gap-3 transition-all ${
                      isDue ? "bg-[#D6A34A]/5 border border-[#D6A34A]/10 p-4 rounded-xl -ml-4" : ""
                    }`}
                  >
                    <div className={`absolute -left-[24px] top-1 grid size-6 place-items-center rounded-full shadow-sm z-10 border ${details.iconContainer}`}>
                      {details.icon}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-inter text-sm font-bold text-[#111111]">
                            {milestone.label}
                          </h4>
                          <span className={`px-2 py-0.5 border text-[8px] font-bold rounded-full select-none capitalize ${details.badgeClass}`}>
                            {details.statusText}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#6B7280] font-mono mt-1 uppercase font-semibold">
                          Cert. Approval: {milestone.date} · {details.approval}
                        </p>
                      </div>

                      <div className="shrink-0 font-mono text-right flex flex-col items-end">
                        <strong className="text-[#111111] text-sm font-bold">{milestone.amount}</strong>
                      </div>
                    </div>

                    {milestone.certificationNote && (
                      <div className="p-3.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl flex flex-col sm:flex-row gap-3.5">
                        {thumbnail && (
                          <div className="w-20 aspect-video rounded-lg overflow-hidden border border-[#E5E7EB] shrink-0 bg-white">
                            <img src={thumbnail} alt={milestone.label} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="flex gap-2 text-[11px] text-[#6B7280] font-inter leading-relaxed">
                          <FileCheck className="size-4 text-[#22C55E] shrink-0 mt-0.5" />
                          <span>{milestone.certificationNote}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* BUDGET TRENDS WIDGET */}
          <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] space-y-4 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
            <h3 className="font-sans text-base font-bold text-[#111111] border-b border-[#E5E7EB] pb-3 relative z-10">
              Financial Analytics & Trends
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2 relative z-10">
              <div className="border border-[#E5E7EB] bg-[#FAFAF8] rounded-xl p-4">
                <span className="text-[9px] font-bold text-[#6B7280] uppercase tracking-widest block font-mono">Disbursed Total</span>
                <strong className="font-mono text-lg font-extrabold text-[#111111] mt-2 block">₹{(paidTotal / 100000).toFixed(0)}L</strong>
                <span className="text-[9px] text-[#22C55E] block mt-1 font-semibold">✓ verified bank ledger</span>
              </div>
              <div className="border border-[#E5E7EB] bg-[#FAFAF8] rounded-xl p-4">
                <span className="text-[9px] font-bold text-[#6B7280] uppercase tracking-widest block font-mono">Payable Balance</span>
                <strong className="font-mono text-lg font-extrabold text-[#111111] mt-2 block">₹{(remainingProjectValue / 100000).toFixed(0)}L</strong>
                <span className="text-[9px] text-[#6B7280] block mt-1">3 milestones locked</span>
              </div>
              <div className="border border-[#E5E7EB] bg-[#FAFAF8] rounded-xl p-4 col-span-2 md:col-span-1">
                <span className="text-[9px] font-bold text-[#6B7280] uppercase tracking-widest block font-mono">18% GST share</span>
                <strong className="font-mono text-lg font-extrabold text-[#111111] mt-2 block">₹{((paidTotal * 0.18) / 100000).toFixed(2)}L</strong>
                <span className="text-[9px] text-[#6B7280] block mt-1 font-semibold">calculated tax</span>
              </div>
            </div>

            <div className="border border-[#E5E7EB] bg-[#FAFAF8] rounded-xl p-4 flex items-center justify-between relative z-10">
              <div>
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest font-mono">Release Timeline Trends</span>
                <div className="text-[11px] text-[#6B7280] font-inter mt-1 leading-snug">Disbursement rates correspond to physical slab inspection milestones.</div>
              </div>
              
              <div className="shrink-0 flex items-center gap-2">
                <svg className="w-24 h-8 stroke-[#D6A34A] stroke-2 fill-none" viewBox="0 0 100 30">
                  <path d="M 0,25 Q 15,10 30,22 T 60,8 T 85,20 T 100,5" strokeLinecap="round" />
                </svg>
                <span className="text-[9px] font-mono text-[#22C55E] font-bold bg-[#22C55E]/10 border border-[#22C55E]/20 px-2 py-0.5 rounded">+5% MOM</span>
              </div>
            </div>
          </div>

          {/* AUDIT & COMPLIANCE PANEL */}
          <div className="bg-[#FAFAF8] border border-[#E5E7EB] rounded-[20px] p-6 space-y-4">
            <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#6B7280] pb-2 border-b border-[#E5E7EB]">
              Audit Transparency Guidelines
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-inter text-xs text-[#6B7280] font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-[#22C55E] shrink-0" />
                <span>RERA Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-[#22C55E] shrink-0" />
                <span>PCI Secure Gateway</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-[#22C55E] shrink-0" />
                <span>GST Registered Invoice</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-[#22C55E] shrink-0" />
                <span>Escrow Trust Shield</span>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DISBURSEMENT INTENTS, BANK LOANS */}
        <div className="space-y-8">
          
          {/* DISBURSEMENT OVERVIEW CARD */}
          <div className="bg-[#111111] border border-[#E5E7EB] rounded-[20px] p-6 text-white space-y-5 relative overflow-hidden shadow-md">
            <div className="absolute -top-16 -right-16 size-48 rounded-full bg-[#D6A34A]/10 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between z-10 relative">
              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#D6A34A] flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-[#D6A34A]" /> Escrow Release Status
              </h3>
              <span className="px-2.5 py-0.5 bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20 rounded-full text-[8px] font-mono font-bold uppercase tracking-wider">
                ✓ Bank Approved
              </span>
            </div>

            <div className="flex items-center gap-4 bg-white/5 border border-white/5 p-4 rounded-xl z-10 relative">
              <div className="relative shrink-0 flex items-center justify-center">
                <ProgressRing percent={completionPercentage} size={70} stroke={6} />
                <span className="absolute font-mono text-xs font-bold text-white">{completionPercentage}%</span>
              </div>

              <div className="min-w-0">
                <div className="text-[8px] text-white/50 font-mono uppercase tracking-wider">Verified Release</div>
                <div className="font-mono text-xs font-bold text-white mt-1 leading-snug">
                  ₹{(paidTotal / 100000).toFixed(0)}L of ₹{(scheduleTotal / 100000).toFixed(0)}L certified schedule total
                </div>
                <p className="text-[10px] text-white/40 mt-1 leading-normal font-inter">
                  Funds released under multi-signature RERA builder trust accounts.
                </p>
              </div>
            </div>

            <div className="bg-[#FAFAF8]/10 border border-white/10 p-5 rounded-xl text-white">
              <div className="text-[8px] font-bold uppercase tracking-widest text-[#D6A34A] mb-1 font-mono">
                Outstanding Balance Due
              </div>
              <div className="font-sans text-[32px] font-extrabold tracking-tight text-white leading-none">
                {due ? `₹${due.amountInr.toLocaleString("en-IN")}` : "₹0"}
              </div>
              <div className="mt-3.5 font-mono text-[9px] uppercase text-white/60 border-t border-white/10 pt-2.5 flex gap-1.5">
                <AlertTriangle className="size-3.5 text-[#D6A34A] shrink-0 mt-0.5" />
                <span>{due ? `${due.label} // certified ${due.date}` : "No outstanding invoices"}</span>
              </div>
            </div>
          </div>

          {/* SECURE DISBURSEMENT CHANNEL SELECTOR */}
          <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] space-y-4">
            <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-[#6B7280] pb-2 border-b border-[#E5E7EB]">
              Release Escrow Funds
            </h3>

            <div className="space-y-2.5 pt-2">
              <button
                className="w-full flex items-center justify-between rounded-[16px] bg-[#111111] text-white hover:opacity-90 h-12 px-4 text-xs font-bold font-inter uppercase tracking-wider transition-all cursor-pointer shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
                disabled={actionMutation.isPending || !due}
                onClick={() => actionMutation.mutate("upi")}
                type="button"
              >
                <span className="flex items-center gap-2">
                  <CreditCard className="size-4" /> Razorpay UPI / Card
                </span>
                <span className="text-[9px] font-mono lowercase tracking-normal text-neutral-300">instant · 0% fee</span>
              </button>
              <button
                className="w-full flex items-center justify-between rounded-[16px] border border-[#E5E7EB] bg-white text-[#111111] hover:bg-neutral-50 h-12 px-4 text-xs font-bold font-inter uppercase tracking-wider transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                disabled={actionMutation.isPending || !due}
                onClick={() => actionMutation.mutate("neft")}
                type="button"
              >
                <span className="flex items-center gap-2">
                  <Landmark className="size-4 text-[#D6A34A]" /> RBI NEFT / RTGS
                </span>
                <span className="text-[9px] font-mono lowercase tracking-normal text-[#6B7280]">2-4 hrs · RBI Secured</span>
              </button>
              <button
                className="w-full flex items-center justify-between rounded-[16px] border border-[#E5E7EB] bg-white text-[#111111] hover:bg-neutral-50 h-12 px-4 text-xs font-bold font-inter uppercase tracking-wider transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                disabled={actionMutation.isPending || !due}
                onClick={() => actionMutation.mutate("emi")}
                type="button"
              >
                <span className="flex items-center gap-2">
                  <Calculator className="size-4 text-[#D6A34A]" /> SBI / HDFC Bank EMI
                </span>
                <span className="text-[9px] font-mono lowercase tracking-normal text-[#6B7280]">Pre-approved line</span>
              </button>
            </div>
          </div>

          {/* HOME LOAN CALCULATOR WIDGET */}
          <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] space-y-4 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="font-sans text-base font-bold text-[#111111]">Home Loan Credit Line</h3>
              <p className="text-xs text-[#6B7280] mt-0.5 font-inter">
                Pre-approved credit line options from partner banks. Code: <strong className="text-[#111111] font-mono">GRB-HOMELOAN-2026</strong>
              </p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-[#E5E7EB] pb-3 relative z-10">
              <div className="inline-flex items-center gap-1 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl p-1">
                {[
                  { id: "calculator", label: "EMI Calculator" },
                  { id: "checker", label: "Eligibility Check" },
                  { id: "compare", label: "Bank Rates" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLoanTab(tab.id as any)}
                    className={`px-3 py-1.5 text-[10px] font-bold font-inter rounded-lg cursor-pointer transition-all whitespace-nowrap uppercase tracking-wide ${
                      loanTab === tab.id 
                        ? "bg-[#111111] text-white shadow-sm" 
                        : "text-[#6B7280] hover:text-[#111111]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab 1: Calculator */}
            {loanTab === "calculator" && (
              <div className="space-y-4 font-inter text-xs text-[#6B7280] animate-fadeIn relative z-10">
                <div className="space-y-2">
                  <div className="flex justify-between font-bold text-[#111111]">
                    <span>Desired Loan Amount</span>
                    <span className="font-mono text-[#D6A34A]">₹{(loanAmount / 100000).toFixed(0)} Lakhs</span>
                  </div>
                  <input
                    type="range"
                    min={1000000}
                    max={15000000}
                    step={50000}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full h-1 bg-[#E5E7EB] rounded-lg appearance-none cursor-pointer accent-[#D6A34A]"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between font-bold text-[#111111]">
                    <span>Tenure Period</span>
                    <span className="font-mono text-[#D6A34A]">{loanTenure} Years</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                    className="w-full h-1 bg-[#E5E7EB] rounded-lg appearance-none cursor-pointer accent-[#D6A34A]"
                  />
                </div>

                <div className="bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl p-4 text-center">
                  <div className="text-[9px] text-[#6B7280] font-bold uppercase tracking-wider font-mono">Estimated Monthly EMI</div>
                  <div className="font-sans text-2xl font-extrabold text-[#111111] mt-1.5">
                    ₹{emi.toLocaleString("en-IN")} <span className="text-xs text-[#6B7280] font-normal">/ month</span>
                  </div>
                  <div className="text-[8px] text-[#6B7280] mt-1 font-mono uppercase">Calculated at standard 8.50% interest rate</div>
                </div>
              </div>
            )}

            {/* Tab 2: Checker */}
            {loanTab === "checker" && (
              <div className="space-y-4 font-inter text-xs text-[#6B7280] animate-fadeIn relative z-10">
                <div className="space-y-2">
                  <div className="flex justify-between font-bold text-[#111111]">
                    <span>Monthly Income (INR)</span>
                    <span className="font-mono text-[#D6A34A]">₹{monthlyIncome.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min={30000}
                    max={300000}
                    step={5000}
                    value={monthlyIncome}
                    onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                    className="w-full h-1 bg-[#E5E7EB] rounded-lg appearance-none cursor-pointer accent-[#D6A34A]"
                  />
                </div>

                <div className="bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl p-4 text-center">
                  <div className="text-[9px] text-[#6B7280] font-bold uppercase tracking-wider font-mono">Eligible Loan Amount limit</div>
                  <div className="font-sans text-2xl font-extrabold text-[#22C55E] mt-1.5">
                    ₹{(eligibleLoan / 100000).toFixed(1)} Lakhs
                  </div>
                  <div className="text-[8px] text-[#6B7280] mt-1 font-mono uppercase">Estimated Max EMI: ₹{maxEmiAllowed.toLocaleString("en-IN")} / month</div>
                </div>
              </div>
            )}

            {/* Tab 3: Compare */}
            {loanTab === "compare" && (
              <div className="space-y-3 animate-fadeIn relative z-10">
                {[
                  { bank: "SBI Home Loan", desc: "Up to ₹2 Cr · 30-yr · pre-approved ₹85L", rate: "8.50% p.a." },
                  { bank: "HDFC Home Loan", desc: "Faster approval · NRI · pre-approved ₹80L", rate: "8.65% p.a." },
                  { bank: "Bajaj Finserv", desc: "Starts post-build · pre-approved ₹75L", rate: "9.00% p.a." },
                ].map((loan) => (
                  <div key={loan.bank} className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 last:border-b-0 last:pb-0 font-inter text-xs font-semibold text-[#6B7280]">
                    <div className="flex gap-3">
                      <span className="grid size-8 shrink-0 place-items-center rounded bg-[#FAFAF8] text-[#D6A34A] border border-[#E5E7EB]">
                        <Landmark className="size-4" />
                      </span>
                      <div>
                        <div className="font-bold text-[#111111] text-sm">{loan.bank}</div>
                        <div className="text-[10px] text-[#6B7280] font-semibold mt-0.5">{loan.desc}</div>
                      </div>
                    </div>
                    <strong className="text-sm font-bold text-[#D6A34A] font-mono">{loan.rate}</strong>
                  </div>
                ))}
              </div>
            )}

            {/* Document list helper */}
            {showLoanDocMessage && (
              <div className="bg-[#FAFAF8] border border-[#E5E7EB] p-3.5 rounded-xl text-[11px] font-inter text-[#6B7280] leading-relaxed relative z-10 animate-slideDown">
                🗂️ <strong>Required Documents:</strong> Salary slips, Form 16, bank statements, Aadhar/PAN cards, and RERA property agreement. Direct uploads verified in 24 hours.
              </div>
            )}

            <div className="flex gap-2 relative z-10 pt-2">
              <button
                className="flex-1 flex items-center justify-center gap-1.5 rounded-[16px] border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] h-11 hover:bg-neutral-50 cursor-pointer shadow-sm transition-all"
                onClick={() => setShowLoanDocMessage(!showLoanDocMessage)}
                type="button"
              >
                Document List
              </button>
              <button
                className="flex-grow flex items-center justify-center gap-2 rounded-[16px] bg-[#111111] hover:opacity-90 text-white h-11 text-xs font-bold font-inter uppercase cursor-pointer shadow-sm transition-all"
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
