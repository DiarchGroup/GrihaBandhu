"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, Eye, Send, Check, PlayCircle, HardHat } from "lucide-react";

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

const designImageUrls: Record<string, string> = {
  "2d floor plans": "/images/floor_plan.png",
  "3d elevation": "/images/villa_render.png",
  "3d walkthrough": "/images/walkthrough_preview.png",
  "electrical layout": "/images/electrical_layout.png",
  "plumbing layout": "/images/plumbing_layout.png",
  "vastu plan": "/images/vastu_plan.png",
};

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
    <div className="space-y-6 text-[#171e19]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-24 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#171e19] text-white px-5 py-4 rounded-lg border border-[#ffe17c]/30 shadow-2xl">
          <Check className="size-4 shrink-0 text-[#ffe17c]" />
          <span className="font-satoshi text-xs font-bold uppercase tracking-wider">{toastText}</span>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#171e19]/10 pb-4">
        <div>
          <span className="font-satoshi text-[9px] font-bold text-[#ffe17c] bg-[#171e19] px-2 py-0.5 rounded uppercase tracking-widest">
            PORTAL.INTERFACE.DESIGNS
          </span>
          <h1 className="font-anton text-4xl uppercase tracking-tight text-[#171e19] mt-2">Designs and drawings</h1>
          <p className="mt-1 font-satoshi text-[10px] uppercase tracking-widest text-[#171e19]/60 font-semibold">
            Villa Ranchi · Project GRB-2026-0412
          </p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-lg border border-[#171e19] bg-[#171e19] text-white px-5 py-2.5 text-xs font-anton uppercase tracking-wider hover:bg-[#ffe17c] hover:text-[#171e19] transition-colors duration-250 cursor-pointer shadow-[2px_2px_0px_#171e19]"
          style={{ color: '#ffffff' }}
          onClick={() => showToast("Downloading all drawings as ZIP...")}
          type="button"
        >
          <Download className="size-3.5" />
          Download all
        </button>
      </div>

      {/* DRAWINGS GRID */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {(data?.documents ?? []).map((draw) => (
          <div key={draw.title} className="rounded-xl border border-[#171e19]/10 bg-white p-5 flex flex-col justify-between relative min-h-[300px] shadow-sm">
            {/* L-shaped corner markers */}
            <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#171e19]"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#171e19]"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#171e19]"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#171e19]"></div>

            <div>
              {/* Card Thumbnail Area */}
              <div className="rounded-lg h-[115px] border border-[#171e19]/10 flex items-center justify-center mb-4 relative overflow-hidden bg-gray-50">
                {designImageUrls[draw.title.toLowerCase()] ? (
                  <img 
                    src={designImageUrls[draw.title.toLowerCase()]} 
                    alt={draw.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                ) : (
                  <>
                    <div className="absolute size-24 rounded-full border border-dashed border-[#171e19]/10 animate-[spin_60s_linear_infinite]" />
                    {draw.fileType === "soon" ? (
                      <PlayCircle className="size-10 text-[#ffe17c]/80 z-10" />
                    ) : (
                      <HardHat className="size-10 text-[#171e19]/40 z-10" />
                    )}
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-satoshi text-xs font-bold uppercase tracking-wider text-[#171e19]">{draw.title}</h3>
                <span className={`px-2 py-0.5 text-[8px] font-satoshi font-bold uppercase tracking-widest rounded ${
                  draw.status === "Approved" ? "bg-[#171e19]/10 text-[#171e19]" : "bg-[#ffe17c]/20 text-[#171e19]"
                }`}>
                  {draw.status}
                </span>
              </div>
              <p className="font-satoshi text-[10px] uppercase tracking-wide text-[#171e19]/70 mb-4">{draw.description}</p>
            </div>

            <div className="flex gap-2 border-t border-[#171e19]/10 pt-3">
              {draw.fileType === "soon" ? (
                <button
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#171e19]/10 bg-white text-[10px] font-satoshi font-bold uppercase tracking-wider text-[#171e19]/80 h-9 hover:bg-[#171e19]/5"
                  onClick={() => showToast("Walkthrough in production — ready 5 Jul 2026")}
                  type="button"
                >
                  Coming soon
                </button>
              ) : (
                <>
                  <button
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#171e19]/10 bg-white text-[10px] font-satoshi font-bold uppercase tracking-wider text-[#171e19]/80 h-9 hover:bg-[#171e19]/5"
                    onClick={() => showToast(`Opening ${draw.title} viewer...`)}
                    type="button"
                  >
                    <Eye className="size-3.5" />
                    View
                  </button>
                  <button
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#171e19] bg-[#171e19] text-white text-[10px] font-satoshi font-bold uppercase tracking-wider h-9 hover:bg-[#ffe17c] hover:text-[#171e19] transition-colors"
                    style={{ color: '#ffffff' }}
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
      <section className="rounded-xl border border-[#171e19]/10 bg-white p-6 md:p-8 relative shadow-sm">
        {/* L-shaped corner markers */}
        <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#171e19]"></div>
        <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#171e19]"></div>
        <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#171e19]"></div>
        <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#171e19]"></div>

        <div className="mb-6 flex flex-wrap items-center justify-between border-b border-[#171e19]/10 pb-3 font-anton text-lg uppercase tracking-wider text-[#171e19]">
          <h2>Request a revision</h2>
          <span className="px-2.5 py-1 bg-[#ffe17c]/20 text-[#171e19] font-satoshi text-xs font-bold rounded">
            {data?.revisions.remaining ?? 3} of {data?.revisions.freeLimit ?? 3} free revisions remaining
          </span>
        </div>

        <form onSubmit={handleRevisionSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#171e19]/60 font-bold mb-2">
                01 // Drawing type
              </label>
              <select
                className="h-11 w-full rounded-lg border border-[#171e19]/15 bg-white px-3 font-satoshi text-xs uppercase tracking-wider text-[#171e19] outline-none focus:border-[#171e19] focus:ring-1 focus:ring-[#171e19]"
                onChange={(e) => setFormData({ ...formData, drawingType: e.target.value })}
                value={formData.drawingType}
              >
                <option value="2D floor plan">2D floor plan</option>
                <option value="3D elevation">3D elevation</option>
                <option value="Electrical layout">Electrical layout</option>
                <option value="Vastu plan">Vastu plan</option>
              </select>
            </div>

            <div>
              <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#171e19]/60 font-bold mb-2">
                02 // Revision request details
              </label>
              <input
                className="h-11 w-full rounded-lg border border-[#171e19]/15 bg-white px-3 font-satoshi text-xs uppercase tracking-wider text-[#171e19] outline-none focus:border-[#171e19] focus:ring-1 focus:ring-[#171e19]"
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                placeholder="e.g. MASTER BEDROOM LARGER BY 2FT"
                type="text"
                value={formData.details}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#171e19]/10">
            <button
              className="inline-flex items-center gap-2 rounded-lg border border-[#171e19] bg-[#171e19] text-white px-6 py-3 text-xs font-anton uppercase tracking-wider hover:bg-[#ffe17c] hover:text-[#171e19] transition-colors"
              style={{ color: '#ffffff' }}
              disabled={revisionMutation.isPending}
              type="submit"
            >
              <Send className="size-3.5" />
              Submit revision request
            </button>
            <span className="font-satoshi text-[10px] uppercase tracking-wider text-[#171e19]/60 font-semibold">
              Turnaround: 3 working days. Additional revisions: ₹5,000 each.
            </span>
          </div>
        </form>
      </section>
    </div>
  );
}
