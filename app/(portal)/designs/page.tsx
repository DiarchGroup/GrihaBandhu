"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, Eye, FileText, Send, Check, PlayCircle, HardHat, Sparkles } from "lucide-react";

type DesignsResponse = {
  documents: Array<{ id: string; title: string; status: string; description: string; fileType: string; fileUrl: string }>;
  revisions: { freeLimit: number; used: number; remaining: number };
};

async function fetchDesigns(): Promise<DesignsResponse> {
  const response = await fetch("/api/designs");
  if (!response.ok) throw new Error("Unable to load designs");
  return response.json();
}

async function submitRevision(input: { drawingType: string; details: string }) {
  const response = await fetch("/api/designs/revisions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error ?? "Unable to submit revision");
  }
  return response.json();
}

export default function DesignsPage() {
  const [toastText, setToastText] = useState<string | null>(null);
  const [formData, setFormData] = useState({ drawingType: "2D floor plan", details: "" });
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ["designs"], queryFn: fetchDesigns });
  const revisionMutation = useMutation({
    mutationFn: submitRevision,
    onSuccess: () => {
      showToast(`Revision request submitted for ${formData.drawingType}! Architect will respond within 3 working days.`);
      setFormData({ drawingType: "2D floor plan", details: "" });
      queryClient.invalidateQueries({ queryKey: ["designs"] });
    },
    onError: (error) => showToast(error instanceof Error ? error.message : "Unable to submit revision."),
  });

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  const handleRevisionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.details) {
      showToast("Please enter the revision request details.");
      return;
    }
    revisionMutation.mutate(formData);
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
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Designs and drawings</h1>
          <p className="mt-1 text-sm text-muted-foreground">Villa Ranchi · Project GRB-2026-0412</p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-lg bg-[#1d9e75] hover:bg-[#0f6e56] text-white px-4 h-10 text-sm font-semibold transition-colors cursor-pointer border-none shadow-sm"
          onClick={() => showToast("Downloading all drawings as ZIP...")}
          type="button"
        >
          <Download className="size-4" />
          Download all
        </button>
      </div>

      {/* DRAWINGS GRID */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {(data?.documents ?? []).map((draw) => (
          <div key={draw.title} className="rounded-2xl border border-border bg-surface p-5 shadow-sm flex flex-col justify-between">
            <div>
              {/* Card Thumbnail Area */}
              <div className={`rounded-xl h-[110px] border border-[#5dcaa5]/20 flex items-center justify-center mb-4 ${
                draw.fileType === "soon" ? "bg-gradient-to-br from-[#fffbeb] to-[#fef3c7]" :
                draw.fileType === "jpg" ? "bg-gradient-to-br from-[#eff6ff] to-[#dbeafe]" :
                "bg-gradient-to-br from-[#e1f5ee] to-[#f0faf6]"
              }`}>
                {draw.fileType === "soon" ? (
                  <PlayCircle className="size-11 text-[#d97706]/70" />
                ) : (
                  <HardHat className="size-11 text-[#0f6e56]/60" />
                )}
              </div>

              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-semibold text-sm leading-none">{draw.title}</h3>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  draw.status === "Approved" ? "bg-[#e1f5ee] text-[#0f6e56]" : "bg-[#fffbeb] text-[#92400e]"
                }`}>
                  {draw.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-4">{draw.description}</p>
            </div>

            <div className="flex gap-2">
              {draw.fileType === "soon" ? (
                <button
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-white text-xs font-semibold text-[#718096] h-9 hover:bg-[#f7f8fa] border-solid"
                  onClick={() => showToast("Walkthrough in production — ready 5 Jul 2026")}
                  type="button"
                >
                  Coming soon
                </button>
              ) : (
                <>
                  <button
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-white text-xs font-semibold text-[#4a5568] h-9 hover:bg-[#f7f8fa] border-solid"
                    onClick={() => showToast(`Opening ${draw.title} viewer...`)}
                    type="button"
                  >
                    <Eye className="size-3.5" />
                    View
                  </button>
                  <button
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1d9e75] text-white text-xs font-semibold h-9 hover:bg-[#0f6e56] border-none"
                    onClick={() => showToast(`Downloading ${draw.title} ${draw.fileType.toUpperCase()} from ${draw.fileUrl}...`)}
                    type="button"
                  >
                    <Download className="size-3.5" />
                    {draw.fileType.toUpperCase()}
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* REVISION REQUEST CARD */}
      <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between border-b border-[#f0f4f8] pb-3">
          <h2 className="text-sm font-semibold">Request a revision</h2>
          <span className="rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-xs font-semibold text-[#1d4ed8]">{data?.revisions.remaining ?? 3} of {data?.revisions.freeLimit ?? 3} free revisions remaining</span>
        </div>

        <form onSubmit={handleRevisionSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-xs font-medium text-[#4a5568]">
              Drawing type
              <select
                className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10 text-sm"
                onChange={(e) => setFormData({ ...formData, drawingType: e.target.value })}
                value={formData.drawingType}
              >
                <option value="2D floor plan">2D floor plan</option>
                <option value="3D elevation">3D elevation</option>
                <option value="Electrical layout">Electrical layout</option>
                <option value="Vastu plan">Vastu plan</option>
              </select>
            </label>

            <label className="block text-xs font-medium text-[#4a5568]">
              Revision request details
              <input
                className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10 text-sm"
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                placeholder="Describe the change needed (e.g. master bedroom larger by 2ft)"
                type="text"
                value={formData.details}
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d9e75] hover:bg-[#0f6e56] text-white px-5 h-11 text-xs font-semibold transition-colors cursor-pointer border-none shadow-sm"
              disabled={revisionMutation.isPending}
              type="submit"
            >
              <Send className="size-3.5" />
              Submit revision request
            </button>
            <span className="text-xs text-muted-foreground">Turnaround: 3 working days. Additional revisions: ₹5,000 each.</span>
          </div>
        </form>
      </section>
    </div>
  );
}
