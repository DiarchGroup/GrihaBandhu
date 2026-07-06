"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Video, Maximize2, Users, Download, Images, FileText, Check, ShieldCheck, HardHat, Calendar, Clock } from "lucide-react";

type LiveMonitorResponse = {
  cameras: Array<{ id: string; name: string; location: string; status: string; activeViewers: number }>;
  logs: Array<{ id: string; time: string; description: string; badge: string; colorKey: "success" | "info" | "warning" }>;
  stats: {
    activeCameras: number;
    workersToday: number;
    workDaysDone: number;
    photosToday: number;
    delaysThisMonth: number;
    photoArchiveCount: number;
    droneVideos: number;
  };
};

async function fetchLiveMonitor(): Promise<LiveMonitorResponse> {
  const response = await fetch("/api/live-monitor");
  if (!response.ok) throw new Error("Unable to load live monitor");
  return response.json();
}

const badgeColors = {
  success: "bg-[#e1f5ee] text-[#0f6e56]",
  info: "bg-[#eff6ff] text-[#1d4ed8]",
  warning: "bg-[#fffbeb] text-[#d97706]",
};

export function CameraMatrix() {
  const [toastText, setToastText] = useState<string | null>(null);
  const { data } = useQuery({ queryKey: ["live-monitor"], queryFn: fetchLiveMonitor });
  const cameras = data?.cameras ?? [];
  const primaryCamera = cameras[0];
  const secondaryCameras = cameras.slice(1, 4);
  const stats = data?.stats;

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  return (
    <div className="space-y-5 text-[#1a1a1a] sm:space-y-6">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#0f6e56] text-white px-5 py-4 rounded-lg shadow-xl border border-[#5dcaa5]/30">
          <Check className="size-4 shrink-0" />
          <span className="text-[13px] font-medium leading-relaxed">{toastText}</span>
        </div>
      )}

      {/* HEADER CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0f4f8] pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e1f5ee] border border-[#5dcaa5]/30 px-3 py-1 text-xs font-semibold text-[#0f6e56]">
            <span className="size-2 rounded-full bg-[#4ade80] animate-pulse" />
            {stats?.activeCameras ?? 0} cameras live
          </span>
          <span className="text-xs text-muted-foreground font-medium">Villa Ranchi · {stats?.activeCameras ?? 0} active nodes</span>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-white text-xs font-semibold text-[#4a5568] px-3.5 h-9 hover:bg-[#f7f8fa] border-solid transition-colors"
          onClick={() => showToast("Downloading today's progress photos...")}
          type="button"
        >
          <Images className="size-3.5" />
          Today's photos
        </button>
      </div>

      {/* CAMERA MATRIX GRAPHIC */}
      <div className="space-y-4">
        {/* LARGE VIEW CAMERA 1 */}
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#0a1a2a]">
          <Video className="absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-[60%] text-white/10" />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-black/65 px-4 py-3 sm:px-5 sm:py-4">
            <span className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-white sm:text-sm">
              <span className="size-2 shrink-0 rounded-full bg-[#4ade80] animate-pulse" />
              <span className="truncate">
                {primaryCamera ? `${primaryCamera.name} - ${primaryCamera.location}` : "Loading camera..."}
              </span>
            </span>
            <div className="flex shrink-0 items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#9fe1cb]">
                <Users className="size-3.5" />
                {primaryCamera?.activeViewers ?? 0} viewers
              </span>
              <button
                className="inline-flex items-center gap-1.5 rounded bg-white/10 hover:bg-white/20 border border-white/20 text-white px-2.5 py-1 text-[11px] font-semibold transition-all"
                onClick={() => showToast("Opening full-screen HD stream...")}
                type="button"
              >
                <Maximize2 className="size-3" />
                Full screen
              </button>
            </div>
          </div>
        </div>

        {/* SMALL VIEWS GRID (CAMERAS 2, 3, 4) */}
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {secondaryCameras.map((camera, index) => (
            <div key={camera.id} className={`relative aspect-video overflow-hidden rounded-lg text-sidebar-foreground ${index === 0 ? "bg-[#0d2030]" : index === 1 ? "bg-[#0a1525]" : "bg-[#0d2538]"}`}>
              <Video className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-[60%] text-white/10" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-black/60 px-3 py-2 text-xs">
                <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[#9fe1cb]">
                  <span className="size-1.5 shrink-0 rounded-full bg-[#4ade80] animate-pulse" />
                  <span className="truncate">{camera.name} - {camera.location}</span>
                </span>
                <Maximize2
                  className="size-3.5 shrink-0 cursor-pointer text-[#9fe1cb] hover:text-white"
                  onClick={() => showToast(`Opening ${camera.name} full-screen stream...`)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM DETAIL COLUMNS */}
      <section className="grid gap-4 sm:gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        {/* TODAY'S ACTIVITY LOG */}
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <h2 className="text-sm font-semibold border-b border-[#f0f4f8] pb-3 mb-4">Today's activity log — 26 Jun 2026</h2>
          
          <div className="space-y-4">
            {(data?.logs ?? []).map((log) => (
              <div key={log.id} className="flex items-start gap-3 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0 text-sm">
                <span className="w-12 shrink-0 pt-0.5 text-[11px] font-semibold text-muted-foreground sm:w-14">{log.time}</span>
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[#1d9e75]" />
                <span className="min-w-0 flex-1 leading-normal text-[#4a5568]">{log.description}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold shrink-0 ${badgeColors[log.colorKey]}`}>
                  {log.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* SITE STATISTICS */}
        <div className="space-y-5">
          {/* STATS CARD */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <h2 className="text-sm font-semibold border-b border-[#f0f4f8] pb-3 mb-4">Site statistics</h2>
            
            <div className="grid grid-cols-2 gap-3">
                {[
                { label: "Workers today", val: String(stats?.workersToday ?? "-") },
                { label: "Work days done", val: String(stats?.workDaysDone ?? "-") },
                { label: "Photos today", val: String(stats?.photosToday ?? "-") },
                { label: "Delays this month", val: String(stats?.delaysThisMonth ?? "-"), customColor: "text-[#1d9e75]" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border bg-[#f7f8fa] p-3 text-center">
                  <div className="text-[11px] font-medium text-muted-foreground mb-1 leading-none">{stat.label}</div>
                  <div className={`text-2xl font-bold ${stat.customColor || "text-[#1a1a1a]"}`}>{stat.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* QUICK BUTTONS CARD */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm flex flex-col gap-2">
            <button
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-border bg-white text-xs font-semibold text-[#4a5568] h-10 hover:bg-[#f7f8fa] transition-colors border-solid"
              onClick={() => showToast(`Opening photo archive - all ${stats?.photoArchiveCount ?? 0} site photos...`)}
              type="button"
            >
              <Images className="size-3.5" />
              View all site photos
            </button>
            <button
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-border bg-white text-xs font-semibold text-[#4a5568] h-10 hover:bg-[#f7f8fa] transition-colors border-solid"
              onClick={() => showToast(`Opening drone video archive - ${stats?.droneVideos ?? 0} milestone videos...`)}
              type="button"
            >
              <Video className="size-3.5" />
              Drone videos ({stats?.droneVideos ?? 0})
            </button>
            <button
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-border bg-white text-xs font-semibold text-[#4a5568] h-10 hover:bg-[#f7f8fa] transition-colors border-solid"
              onClick={() => showToast("Downloading full activity log PDF...")}
              type="button"
            >
              <FileText className="size-3.5" />
              Download activity report
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
