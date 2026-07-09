"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Video, 
  Maximize2, 
  Users, 
  Download, 
  ShieldCheck, 
  HardHat, 
  Calendar, 
  Clock, 
  Signal, 
  Share2, 
  Camera, 
  TrendingUp, 
  Truck, 
  UserCheck, 
  Activity,
  Check,
  FileText
} from "lucide-react";

import { cn } from "@/lib/utils";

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

export function CameraMatrix() {
  const [toastText, setToastText] = useState<string | null>(null);
  const { data } = useQuery({ queryKey: ["live-monitor"], queryFn: fetchLiveMonitor });
  const [hoveredCameraId, setHoveredCameraId] = useState<string | null>(null);

  const cameras = data?.cameras ?? [];
  const primaryCamera = cameras[0];
  const secondaryCameras = cameras.slice(1, 4);
  const stats = data?.stats;

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  const getLogIcon = (badge: string) => {
    const term = badge.toLowerCase();
    if (term.includes("attendance")) return <UserCheck className="size-3.5 text-[#22C55E]" />;
    if (term.includes("delivery")) return <Truck className="size-3.5 text-[#F59E0B]" />;
    if (term.includes("progress") || term.includes("report")) return <Activity className="size-3.5 text-blue-600" />;
    if (term.includes("qc") || term.includes("pass")) return <ShieldCheck className="size-3.5 text-[#D6A34A]" />;
    if (term.includes("safety")) return <HardHat className="size-3.5 text-[#EF4444]" />;
    return <Clock className="size-3.5 text-[#6B7280]" />;
  };

  const getLogColorClasses = (badge: string) => {
    const term = badge.toLowerCase();
    if (term.includes("attendance")) return "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]";
    if (term.includes("delivery")) return "bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]";
    if (term.includes("progress") || term.includes("report")) return "bg-blue-500/10 border-blue-500/20 text-blue-800";
    if (term.includes("qc") || term.includes("pass")) return "bg-[#D6A34A]/10 border-[#D6A34A]/20 text-[#D6A34A]";
    return "bg-[#EF4444]/10 border-[#EF4444]/20 text-[#EF4444]";
  };

  const getLogResponsible = (badge: string) => {
    const term = badge.toLowerCase();
    if (term.includes("report")) return "Suresh Rao (ENG)";
    if (term.includes("qc")) return "Priya Mehta (ARCH)";
    if (term.includes("delivery")) return "Amit Kumar (PM)";
    return "Suresh Rao (ENG)";
  };

  return (
    <div className="space-y-8 font-sans text-[#111111]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-6 right-6 z-[9999] flex max-w-[360px] items-center gap-3 bg-white text-[#111111] px-5 py-4 rounded-[16px] border border-[#E5E7EB] shadow-[0_20px_40px_rgba(0,0,0,0.08)] animate-fadeIn">
          <span className="grid size-6 place-items-center rounded-full bg-[#22C55E]/10 text-[#22C55E]">
            <Check className="size-3.5" />
          </span>
          <span className="font-inter text-sm font-semibold">{toastText}</span>
        </div>
      )}

      {/* TOP SITE CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] relative overflow-hidden group">
        <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
        <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#6B7280] z-10 font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/20 bg-[#22C55E]/10 px-3.5 py-1.5 text-[#22C55E]">
            <span className="size-1.5 bg-[#22C55E] rounded-full animate-pulse" />
            {stats?.activeCameras ?? 4} Streams Online
          </span>
          <span className="hidden sm:inline">Ref: GRB-2026-0412 // telemetry.matrix.active</span>
        </div>
        <div className="flex gap-2 z-10">
          <button
            className="inline-flex items-center gap-2 rounded-[16px] border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] px-4.5 py-2.5 hover:bg-neutral-50 active:translate-y-0 transition-all cursor-pointer shadow-sm"
            onClick={() => showToast("Opening photo archive - today's site snaps...")}
            type="button"
          >
            <Camera className="size-4 text-[#6B7280]" />
            Snapshots
          </button>
        </div>
      </div>

      {/* CAMERA GRID SECTION */}
      <div className="grid gap-6 md:grid-cols-12">
        {/* LARGE CAMERA (CAM-01) */}
        <div 
          className="md:col-span-8 relative aspect-video overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-[#111111] shadow-[0_8px_30px_rgba(0,0,0,0.02)] group"
          onMouseEnter={() => setHoveredCameraId("cam-1")}
          onMouseLeave={() => setHoveredCameraId(null)}
        >
          <img 
            src="/images/construction_site.png" 
            alt="Front elevation live camera feed" 
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />
          
          {/* Top Overlays */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EF4444] text-white rounded-full text-[10px] font-mono font-bold uppercase tracking-wider animate-pulse shadow-sm">
              <span className="size-1.5 bg-white rounded-full" />
              Live Stream
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-white bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
              <Signal className="size-3.5 text-[#22C55E] fill-[#22C55E]" />
              HD 1080P // STABLE // 100%
            </span>
          </div>

          {/* Bottom Info bar */}
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between z-10">
            <div className="bg-black/55 backdrop-blur-md p-3.5 rounded-xl border border-white/10 text-white font-inter">
              <div className="text-xs font-bold text-white tracking-normal uppercase">
                {primaryCamera ? primaryCamera.name : "Loading feed..."}
              </div>
              <div className="text-[10px] text-white/60 font-mono mt-1 font-medium tracking-wide uppercase">
                Location: {primaryCamera ? primaryCamera.location : "Front yard"}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] text-white font-mono bg-black/55 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 font-bold">
                <Users className="size-3.5 text-[#D6A34A]" />
                {primaryCamera?.activeViewers ?? 2} VIEWERS
              </span>
              <button
                className="grid size-9 place-items-center rounded-xl bg-white/95 text-[#111111] hover:bg-[#D6A34A] hover:text-white transition-all cursor-pointer shadow-md"
                onClick={() => showToast("Opening Camera 1 fullscreen stream...")}
                type="button"
              >
                <Maximize2 className="size-4" />
              </button>
            </div>
          </div>

          {/* Quick Action Hover overlay */}
          {hoveredCameraId === "cam-1" && (
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center gap-3 animate-fadeIn z-20">
              <button 
                onClick={() => showToast("Snapshot successfully captured and saved to Gallery.")}
                className="px-4 py-2 bg-white text-[#111111] font-inter text-xs font-bold rounded-xl hover:bg-[#D6A34A] hover:text-white transition-all cursor-pointer shadow-md"
              >
                Snapshot
              </button>
              <button 
                onClick={() => showToast("Downloading latest 10-minute security clip...")}
                className="px-4 py-2 bg-white text-[#111111] font-inter text-xs font-bold rounded-xl hover:bg-[#D6A34A] hover:text-white transition-all cursor-pointer shadow-md"
              >
                Download Clip
              </button>
            </div>
          )}
        </div>

        {/* SIDE BAR / REMAINING 3 CAMERAS */}
        <div className="md:col-span-4 flex flex-col gap-4 justify-between">
          {secondaryCameras.map((camera) => (
            <div 
              key={camera.id} 
              className="relative flex-1 min-h-[110px] overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-[#111111] shadow-[0_8px_30px_rgba(0,0,0,0.02)] group"
              onMouseEnter={() => setHoveredCameraId(camera.id)}
              onMouseLeave={() => setHoveredCameraId(null)}
            >
              <img 
                src="/images/construction_site.png" 
                alt="Front elevation live camera feed" 
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />
              
              {/* Overlays */}
              <div className="absolute top-2 inset-x-3 flex items-center justify-between z-10">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#EF4444]/90 text-white rounded-full text-[8px] font-mono font-bold uppercase tracking-wider animate-pulse">
                  REC
                </span>
                <span className="text-[8px] font-mono text-white bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/10">
                  {camera.name}
                </span>
              </div>

              <div className="absolute inset-x-3 bottom-2 flex items-center justify-between z-10">
                <span className="text-[9px] font-mono text-white/90 bg-black/65 backdrop-blur-sm px-2 py-1 rounded-md">
                  {camera.location}
                </span>
                <button
                  type="button"
                  onClick={() => showToast(`Opening ${camera.name} fullscreen stream...`)}
                  className="grid size-6 place-items-center rounded-lg bg-white/95 text-[#111111] hover:bg-[#D6A34A] hover:text-white cursor-pointer"
                >
                  <Maximize2 className="size-3" />
                </button>
              </div>

              {/* Quick Actions Hover overlay */}
              {hoveredCameraId === camera.id && (
                <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] flex items-center justify-center gap-2 animate-fadeIn z-20">
                  <button 
                    onClick={() => showToast(`Snapshot captured for ${camera.name}`)}
                    className="px-2.5 py-1 bg-white text-[#111111] font-inter text-[10px] font-bold rounded-lg hover:bg-[#D6A34A] hover:text-white transition-all cursor-pointer"
                  >
                    Snap
                  </button>
                  <button 
                    onClick={() => showToast(`Downloading clip for ${camera.name}`)}
                    className="px-2.5 py-1 bg-white text-[#111111] font-inter text-[10px] font-bold rounded-lg hover:bg-[#D6A34A] hover:text-white transition-all cursor-pointer"
                  >
                    Clip
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM SECTION: TIMELINE & ANALYTICS */}
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        
        {/* TIMELINE LOG */}
        <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] relative overflow-hidden group">
          <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
          <div className="mb-6 border-b border-[#E5E7EB] pb-4 flex justify-between items-center z-10 relative">
            <div>
              <h2 className="font-sans text-[24px] font-extrabold tracking-[-0.02em] text-[#111111]">Today's Activity Log</h2>
              <p className="text-xs text-[#6B7280] mt-1 font-inter">Live telemetry audit streams from Villa Ranchi.</p>
            </div>
            <span className="font-mono text-xs font-bold text-[#D6A34A] bg-[#D6A34A]/10 border border-[#D6A34A]/20 px-3.5 py-1.5 rounded-full">
              26 Jun 2026
            </span>
          </div>

          <div className="relative pl-6 space-y-6 z-10">
            <div className="absolute top-1 bottom-1 left-3 w-px bg-[#E5E7EB]" />

            {(data?.logs ?? []).map((log) => (
              <div key={log.id} className="relative flex flex-col sm:flex-row sm:items-start gap-2.5 text-xs text-[#6B7280] font-inter group">
                <div className="absolute -left-[24px] top-0 grid size-6 place-items-center bg-white border border-[#E5E7EB] rounded-full shadow-sm">
                  {getLogIcon(log.badge)}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono text-xs font-bold text-[#111111] tracking-wide">{log.time}</span>
                  <span className="hidden sm:inline text-neutral-300">·</span>
                </div>

                <div className="flex-1">
                  <div className="leading-relaxed font-normal normal-case text-neutral-800">
                    {log.description}
                  </div>
                  <div className="text-[10px] text-[#6B7280] mt-1 font-mono uppercase font-semibold">
                    Supervised: {getLogResponsible(log.badge)}
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 border text-[9px] font-bold rounded-full h-fit select-none capitalize ${getLogColorClasses(log.badge)}`}>
                  {log.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* COLUMN 2: ANALYTICS & QUICK ACTIONS */}
        <div className="space-y-8">
          {/* Site Statistics Card */}
          <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 size-48 rounded-full bg-[#D6A34A]/5 blur-2xl pointer-events-none" />
            <div className="mb-4 border-b border-[#E5E7EB] pb-3">
              <h2 className="font-sans text-[24px] font-extrabold tracking-[-0.02em] text-[#111111]">Site Analytics</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { label: "Workers today", val: String(stats?.workersToday ?? "-"), trend: "+12% vs yesterday", trendColor: "text-[#22C55E]" },
                { label: "Work days done", val: String(stats?.workDaysDone ?? "-"), trend: "✓ stable progress", trendColor: "text-[#6B7280]" },
                { label: "Photos today", val: String(stats?.photosToday ?? "-"), trend: "+14 captured today", trendColor: "text-[#22C55E]" },
                { label: "Delays this month", val: String(stats?.delaysThisMonth ?? "-"), trend: "✓ 0 critical alerts", trendColor: "text-[#22C55E]" },
                { label: "Safety Score", val: "98/100", trend: "✓ top index grade", trendColor: "text-[#22C55E]" },
                { label: "Productivity Index", val: "94%", trend: "+2.5% vs target", trendColor: "text-[#22C55E]" },
              ].map((stat) => (
                <div key={stat.label} className="border border-[#E5E7EB] bg-[#FAFAF8] rounded-xl p-4 flex flex-col justify-between hover:border-neutral-300 transition-colors">
                  <div className="font-inter text-[11px] font-bold text-[#6B7280] leading-none">{stat.label}</div>
                  <div className="font-sans text-[24px] font-extrabold mt-2.5 text-[#111111]">{stat.val}</div>
                  <div className={`font-mono text-[9px] mt-1.5 uppercase font-bold ${stat.trendColor}`}>{stat.trend}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions Panel */}
          <div className="bg-white border border-[#E5E7EB] rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] space-y-4">
            <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-[#6B7280] pb-2 border-b border-[#E5E7EB]">
              Telemetry Quick Commands
            </h4>
            <div className="flex flex-col gap-2 pt-2">
              <button
                className="w-full flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] h-12 px-4 hover:bg-neutral-50 cursor-pointer transition-all shadow-sm"
                onClick={() => showToast(`Opening photo archive - all ${stats?.photoArchiveCount ?? 1044} site photos...`)}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <Camera className="size-4 text-[#6B7280]" />
                  View Site Photos
                </span>
                <span className="text-[10px] font-mono text-[#6B7280] font-bold">{stats?.photoArchiveCount ?? 1044} files</span>
              </button>
              <button
                className="w-full flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] h-12 px-4 hover:bg-neutral-50 cursor-pointer transition-all shadow-sm"
                onClick={() => showToast(`Opening drone video archive - ${stats?.droneVideos ?? 3} milestone videos...`)}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <Video className="size-4 text-[#6B7280]" />
                  Drone Progress Videos
                </span>
                <span className="text-[10px] font-mono text-[#6B7280] font-bold">{stats?.droneVideos ?? 3} clips</span>
              </button>
              <button
                className="w-full flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white text-xs font-bold font-inter text-[#111111] h-12 px-4 hover:bg-neutral-50 cursor-pointer transition-all shadow-sm"
                onClick={() => showToast("Downloading full activity log PDF...")}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="size-4 text-[#6B7280]" />
                  Download Daily Report
                </span>
                <Download className="size-3.5 text-[#6B7280]" />
              </button>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
