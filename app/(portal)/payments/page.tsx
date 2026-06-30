"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, CreditCard, Clock, Lock, ShieldCheck, Landmark, Calculator } from "lucide-react";

type PaymentMilestone = { id: string; label: string; date: string; amount: string; amountInr: number; status: string; certificationNote: string };
type PaymentsResponse = {
  milestones: PaymentMilestone[];
  summary: {
    paidTotalLabel: string;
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

export default function PaymentsPage() {
  const [toastText, setToastText] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ["payments"], queryFn: fetchPayments });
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

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  return (
    <div className="space-y-6 text-[#1a1a1a]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#0f6e56] text-white px-5 py-4 rounded-lg shadow-xl border border-[#5dcaa5]/30">
          <Check className="size-4 shrink-0" />
          <span className="text-[13px] font-medium leading-relaxed">{toastText}</span>
        </div>
      )}

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Payment schedule</h1>
        <p className="mt-1 text-sm text-muted-foreground">Milestone-linked disbursements — pay only when certified</p>
      </div>

      {/* MAIN GRID */}
      <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        
        {/* COLUMN 1: ALL MILESTONES */}
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between border-b border-[#f0f4f8] pb-3">
            <h2 className="text-sm font-semibold">All milestones</h2>
            <span className="text-xs text-muted-foreground">{data?.summary.paidTotalLabel ?? "₹0"} of {data?.summary.scheduleTotalLabel ?? "₹0"} paid</span>
          </div>

          <div className="space-y-3">
            {milestones.map((milestone) => (
              <div 
                key={milestone.label} 
                className={`flex items-center gap-3 border-b border-[#f0f4f8] pb-3 last:border-b-0 last:pb-0 ${
                  milestone.status === "Due" ? "bg-[#fffbeb] -mx-5 px-5 py-3 border-y border-[#f5c842]/30" : ""
                }`}
              >
                {/* Icon */}
                <div className={`grid size-9 shrink-0 place-items-center rounded-lg ${
                  milestone.status === "Paid" ? "bg-[#e1f5ee] text-[#0f6e56]" :
                  milestone.status === "Due" ? "bg-[#fef3c7] text-[#d97706]" :
                  "bg-[#f1f5f9] text-[#94a3b8]"
                }`}>
                  {milestone.status === "Paid" ? <Check className="size-4" /> :
                   milestone.status === "Due" ? <Clock className="size-4 animate-spin-slow" /> :
                   <Lock className="size-4" />}
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className={`text-sm font-medium ${milestone.status === "Locked" ? "text-[#718096]" : "text-[#1a1a1a]"}`}>
                    {milestone.label}
                  </div>
                  <div className={`text-xs ${milestone.status === "Due" ? "text-[#d97706] font-medium" : "text-muted-foreground"}`}>
                    {milestone.date}
                  </div>
                </div>

                {/* Amount / Status */}
                <div className="text-right shrink-0">
                  <div className={`text-sm font-bold ${milestone.status === "Locked" ? "text-[#718096]" : "text-[#1a1a1a]"}`}>
                    {milestone.amount}
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    milestone.status === "Paid" ? "bg-[#e1f5ee] text-[#0f6e56]" :
                    milestone.status === "Due" ? "bg-[#fef3c7] text-[#d97706]" :
                    "bg-[#f1f5f9] text-[#475569]"
                  }`}>
                    {milestone.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COLUMN 2: ACTION CARD & LOAN INFO */}
        <div className="space-y-5">
          {/* AMOUNT DUE NOW CARD */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm text-center">
            <div className="rounded-xl bg-[#0d1b2a] text-white p-5 mb-4">
              <div className="text-xs text-[#9fe1cb] uppercase tracking-wider mb-1.5 font-medium">Amount due now</div>
              <div className="font-serif text-[36px] font-bold text-[#f5c842] leading-none">
                {due ? `₹${due.amountInr.toLocaleString("en-IN")}` : "₹0"}
              </div>
              <div className="mt-3 text-[11px] leading-relaxed text-[#7a9eba]">
                {due ? `${due.label} · ${due.certificationNote}` : "No payment currently due"}
              </div>
            </div>

            <div className="space-y-2">
              <button
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#1d9e75] text-white h-11 text-sm font-semibold hover:bg-[#0f6e56] transition-all cursor-pointer border-none shadow-sm"
                disabled={actionMutation.isPending || !due}
                onClick={() => actionMutation.mutate("upi")}
                type="button"
              >
                <CreditCard className="size-4" />
                Pay via UPI / Razorpay
              </button>
              <button
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-border bg-white text-[#4a5568] h-11 text-sm font-semibold hover:bg-[#f7f8fa] transition-all cursor-pointer border-solid"
                disabled={actionMutation.isPending || !due}
                onClick={() => actionMutation.mutate("neft")}
                type="button"
              >
                <Landmark className="size-4" />
                Net banking / NEFT / RTGS
              </button>
              <button
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-border bg-white text-[#4a5568] h-11 text-sm font-semibold hover:bg-[#f7f8fa] transition-all cursor-pointer border-solid"
                disabled={actionMutation.isPending || !due}
                onClick={() => actionMutation.mutate("emi")}
                type="button"
              >
                <Calculator className="size-4" />
                EMI options via partner banks
              </button>
            </div>
          </div>

          {/* HOME LOAN ASSISTANCE CARD */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <h2 className="text-sm font-semibold mb-1 text-[#1a1a1a]">Home loan assistance</h2>
            <p className="text-xs text-muted-foreground mb-4">
              Get pre-approved via our bank partners. Company code: <strong className="text-[#0f6e56]">GRB-HOMELOAN-2026</strong>
            </p>

            <div className="space-y-3 mb-4">
              {[
                { bank: "SBI Home Loan", desc: "Up to ₹2 Cr · 30-year tenure", rate: "8.5% p.a." },
                { bank: "HDFC Ltd", desc: "Faster approval · NRI welcome", rate: "8.65% p.a." },
                { bank: "Bajaj Finserv", desc: "EMI starts after construction", rate: "9.0% p.a." },
              ].map((loan) => (
                <div key={loan.bank} className="flex items-center justify-between border-b border-[#f0f4f8] pb-3 last:border-b-0 last:pb-0 text-sm">
                  <div className="flex gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e1f5ee] text-[#0f6e56]">
                      <Landmark className="size-4" />
                    </span>
                    <div>
                      <div className="font-semibold text-xs text-[#1a1a1a]">{loan.bank}</div>
                      <div className="text-[10px] text-muted-foreground">{loan.desc}</div>
                    </div>
                  </div>
                  <strong className="text-sm font-bold text-[#0f6e56]">{loan.rate}</strong>
                </div>
              ))}
            </div>

            <button
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-[#1d9e75] text-[#0f6e56] bg-transparent hover:bg-[#e1f5ee] h-10 text-xs font-semibold transition-all cursor-pointer border-solid"
              onClick={() => showToast("Redirecting to home loan eligibility check...")}
              type="button"
            >
              <Calculator className="size-3.5" />
              Check loan eligibility
            </button>
          </div>
        </div>

      </section>
    </div>
  );
}
