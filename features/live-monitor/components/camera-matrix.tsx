"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Video, 
  Maximize2, 
  Users, 
  Download, 
  Images, 
  FileText, 
  Check, 
  ShieldCheck, 
  HardHat, 
  Calendar, 
  Clock, 
  Signal, 
  Share2, 
  Camera, 
  TrendingUp, 
  AlertTriangle, 
  Truck, 
  UserCheck, 
  Activity, 
  Sparkles 
} from "lucide-react";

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
    if (term.includes("attendance")) return <UserCheck className="size-3.5 text-emerald-600" />;
    if (term.includes("delivery")) return <Truck className="size-3.5 text-amber-600" />;
    if (term.includes("progress") || term.includes("report")) return <Activity className="size-3.5 text-blue-600" />;
    if (term.includes("qc") || term.includes("pass")) return <ShieldCheck className="size-3.5 text-purple-600" />;
    if (term.includes("safety")) return <HardHat className="size-3.5 text-red-600" />;
    return <Clock className="size-3.5 text-neutral-500" />;
  };

  const getLogColorClasses = (badge: string) => {
    const term = badge.toLowerCase();
    if (term.includes("attendance")) return "bg-emerald-500/10 border-emerald-500/20 text-emerald-800";
    if (term.includes("delivery")) return "bg-amber-500/10 border-amber-500/20 text-amber-800";
    if (term.includes("progress") || term.includes("report")) return "bg-blue-500/10 border-blue-500/20 text-blue-800";
    if (term.includes("qc") || term.includes("pass")) return "bg-purple-500/10 border-purple-500/20 text-purple-800";
    return "bg-red-500/10 border-red-500/20 text-red-800";
  };

  const getLogResponsible = (badge: string) => {
    const term = badge.toLowerCase();
    if (term.includes("report")) return "Suresh Rao (ENG)";
    if (term.includes("qc")) return "Priya Mehta (ARCH)";
    if (term.includes("delivery")) return "Amit Kumar (PM)";
    return "Suresh Rao (ENG)";
  };

  return (
    <div className="space-y-6 text-[#1A3C2B]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#1A3C2B] text-[#F7F7F5] px-5 py-4 rounded-xl border border-[#FF8C69]/30 shadow-lg">
          <Check className="size-4 shrink-0 text-[#FF8C69]" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest">{toastText}</span>
        </div>
      )}

      {/* TOP SITE CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#3A3A38]/10 rounded-[16px] p-5 shadow-sm relative overflow-hidden">
        {/* Blueprint helper pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#b7c6c205_1px,transparent_1px),linear-gradient(to_bottom,#b7c6c205_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

        <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#3A3A38] z-10 font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-1.5 text-emerald-700">
            <span className="size-2 bg-emerald-500 rounded-full animate-ping" />
            {stats?.activeCameras ?? 4} Streams Online
          </span>
          <span className="text-[#1A3C2B]/60">Ref: GRB-2026-0412 // telemetry.matrix.active</span>
        </div>
        <div className="flex gap-2 z-10">
          <button
            className="inline-flex items-center gap-2 rounded-xl border border-[#3A3A38]/20 bg-white text-xs font-semibold font-inter text-[#3A3A38] px-4 py-2 hover:bg-[#1A3C2B]/5 transition-colors cursor-pointer"
            onClick={() => showToast("Opening photo archive - today's site snaps...")}
            type="button"
          >
            <Camera className="size-4" />
            Today's Snapshots
          </button>
        </div>
      </div>

      {/* CAMERA GRID SECTION */}
      <div className="grid gap-6 md:grid-cols-12">
        {/* LARGE CAMERA (CAM-01) */}
        <div 
          className="md:col-span-8 relative aspect-video overflow-hidden rounded-[16px] border border-[#3A3A38]/15 bg-[#101311] shadow-md group"
          onMouseEnter={() => setHoveredCameraId("cam-1")}
          onMouseLeave={() => setHoveredCameraId(null)}
        >
          {/* Radar background animation */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-48 rounded-full border border-[#ffe17c]/5 animate-[spin_60s_linear_infinite]" />
          
          <Video className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-[60%] text-white/5 z-0" />
          
          {/* Top Overlays */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-600 text-white rounded-full text-[10px] font-mono font-bold uppercase tracking-wider animate-pulse">
              <span className="size-1.5 bg-white rounded-full" />
              Live REC
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#ffe17c]/80 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
              <Signal className="size-3.5 text-emerald-500 fill-emerald-500" />
              HD 1080P // STABLE // 100%
            </span>
          </div>

          {/* Bottom Info bar */}
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between z-10">
            <div className="bg-black/55 backdrop-blur-md p-3.5 rounded-xl border border-white/10 text-white font-inter">
              <div className="text-xs font-bold text-white tracking-normal">
                {primaryCamera ? primaryCamera.name : "Loading feed..."}
              </div>
              <div className="text-[10px] text-white/60 font-mono mt-1 font-medium tracking-wide uppercase">
                Location: {primaryCamera ? primaryCamera.location : "Front yard"}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] text-white font-mono bg-black/55 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 font-bold">
                <Users className="size-3.5 text-[#ffe17c]" />
                {primaryCamera?.activeViewers ?? 2} VIEWERS
              </span>
              <button
                className="grid size-9 place-items-center rounded-xl bg-[#ffe17c] text-[#1A3C2B] hover:bg-white active:scale-[0.96] transition-all cursor-pointer shadow-md"
                onClick={() => showToast("Opening Camera 1 fullscreen stream...")}
                type="button"
              >
                <Maximize2 className="size-4" />
              </button>
            </div>
          </div>

          {/* Quick Action Hover overlay */}
          {hoveredCameraId === "cam-1" && (
            <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px] flex items-center justify-center gap-3 animate-fadeIn z-20">
              <button 
                onClick={() => showToast("Snapshot successfully captured and saved to Gallery.")}
                className="px-4 py-2 bg-white text-[#1A3C2B] font-inter text-xs font-semibold rounded-xl hover:bg-[#ffe17c] transition-all cursor-pointer"
              >
                Snapshot
              </button>
              <button 
                onClick={() => showToast("Downloading latest 10-minute security clip...")}
                className="px-4 py-2 bg-white text-[#1A3C2B] font-inter text-xs font-semibold rounded-xl hover:bg-[#ffe17c] transition-all cursor-pointer"
              >
                Download Clip
              </button>
              <button 
                onClick={() => showToast("Quote invite created for this camera feed.")}
                className="px-4 py-2 bg-white text-[#1A3C2B] font-inter text-xs font-semibold rounded-xl hover:bg-[#ffe17c] transition-all cursor-pointer"
              >
                Share
              </button>
            </div>
          )}
        </div>

        {/* SIDE BAR / REMAINING 3 CAMERAS */}
        <div className="md:col-span-4 flex flex-col gap-4 justify-between">
          {secondaryCameras.map((camera) => (
            <div 
              key={camera.id} 
              className="relative flex-1 min-h-[110px] overflow-hidden rounded-[16px] border border-[#3A3A38]/15 bg-[#101311] shadow-sm group"
              onMouseEnter={() => setHoveredCameraId(camera.id)}
              onMouseLeave={() => setHoveredCameraId(null)}
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
              <Video className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-[60%] text-white/5 z-0" />
              
              {/* Overlays */}
              <div className="absolute top-2 inset-x-3 flex items-center justify-between z-10">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-600/80 text-white rounded-full text-[8px] font-mono font-bold uppercase tracking-wider animate-pulse">
                  REC
                </span>
                <span className="text-[8px] font-mono text-[#ffe17c]/80 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full">
                  {camera.name}
                </span>
              </div>

              <div className="absolute inset-x-3 bottom-2 flex items-center justify-between z-10">
                <span className="text-[9px] font-mono text-white/70 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md">
                  {camera.location}
                </span>
                <button
                  type="button"
                  onClick={() => showToast(`Opening ${camera.name} fullscreen stream...`)}
                  className="grid size-6 place-items-center rounded-lg bg-[#ffe17c]/80 hover:bg-white text-[#1A3C2B] cursor-pointer"
                >
                  <Maximize2 className="size-3" />
                </button>
              </div>

              {/* Quick Actions Hover overlay */}
              {hoveredCameraId === camera.id && (
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center gap-2 animate-fadeIn z-20">
                  <button 
                    onClick={() => showToast(`Snapshot captured for ${camera.name}`)}
                    className="px-2.5 py-1 bg-white text-[#1A3C2B] font-inter text-[10px] font-bold rounded-lg hover:bg-[#ffe17c] transition-all cursor-pointer"
                  >
                    Snap
                  </button>
                  <button 
                    onClick={() => showToast(`Downloading clip for ${camera.name}`)}
                    className="px-2.5 py-1 bg-white text-[#1A3C2B] font-inter text-[10px] font-bold rounded-lg hover:bg-[#ffe17c] transition-all cursor-pointer"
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
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        
        {/* TIMELINE LOG */}
        <div className="bg-white border border-[#3A3A38]/10 rounded-[16px] p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#1A3C2B]/20"></div>
          <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#1A3C2B]/20"></div>
          <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#1A3C2B]/20"></div>
          <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#1A3C2B]/20"></div>

          <div className="mb-5 border-b border-[#3A3A38]/10 pb-3 flex justify-between items-center z-10 relative">
            <div>
              <h2 className="font-space text-lg font-semibold tracking-tight text-[#1A3C2B]">Today's activity log</h2>
              <p className="text-xs text-[#3A3A38]/60 mt-1 font-inter">Live telemetry audit streams from Villa Ranchi.</p>
            </div>
            <span className="font-mono text-xs font-bold text-[#1A3C2B] bg-[#ffe17c]/20 border border-[#ffe17c]/30 px-3 py-1 rounded-full">
              26 Jun 2026
            </span>
          </div>

          <div className="relative pl-6 space-y-6 z-10">
            {/* Vertical timeline connector */}
            <div className="absolute top-1 bottom-1 left-3 w-0.5 bg-neutral-200" />

            {(data?.logs ?? []).map((log) => (
              <div key={log.id} className="relative flex flex-col sm:flex-row sm:items-start gap-2.5 text-xs text-[#3A3A38] font-inter group">
                
                {/* Custom Icon badge representing the timeline point */}
                <div className="absolute -left-[24px] top-0 grid size-6 place-items-center bg-white border border-neutral-200 rounded-full shadow-sm">
                  {getLogIcon(log.badge)}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono text-xs font-bold text-[#1A3C2B] tracking-wide">{log.time}</span>
                  <span className="hidden sm:inline text-neutral-300">·</span>
                </div>

                <div className="flex-1">
                  <div className="leading-relaxed font-normal normal-case text-neutral-700">
                    {log.description}
                  </div>
                  <div className="text-[10px] text-[#3A3A38]/50 mt-1 font-mono uppercase font-semibold">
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
        <div className="space-y-6">
          {/* Site Statistics Card */}
          <div className="bg-white border border-[#3A3A38]/10 rounded-[16px] p-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#1A3C2B]/20"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#1A3C2B]/20"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#1A3C2B]/20"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#1A3C2B]/20"></div>

            <div className="mb-4 border-b border-[#3A3A38]/10 pb-3">
              <h2 className="font-space text-base font-semibold tracking-tight text-[#1A3C2B]">Site Analytics</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Workers today", val: String(stats?.workersToday ?? "-"), trend: "+12% vs yesterday", trendColor: "text-emerald-600" },
                { label: "Work days done", val: String(stats?.workDaysDone ?? "-"), trend: "✓ stable progress", trendColor: "text-[#1A3C2B]/60" },
                { label: "Photos today", val: String(stats?.photosToday ?? "-"), trend: "+14 captured today", trendColor: "text-emerald-600" },
                { label: "Delays this month", val: String(stats?.delaysThisMonth ?? "-"), trend: "✓ 0 critical alerts", trendColor: "text-emerald-600", customColor: "text-[#1A3C2B]" },
                { label: "Safety Score", val: "98/100", trend: "✓ top index grade", trendColor: "text-emerald-600" },
                { label: "Productivity Index", val: "94%", trend: "+2.5% vs target", trendColor: "text-emerald-600" },
              ].map((stat) => (
                <div key={stat.label} className="border border-[#3A3A38]/10 bg-[#F7F7F5] rounded-xl p-3.5 flex flex-col justify-between">
                  <div className="font-inter text-[11px] font-semibold text-[#3A3A38]/60 leading-none">{stat.label}</div>
                  <div className={`font-space text-[22px] font-bold mt-2 ${stat.customColor || "text-[#1A3C2B]"}`}>{stat.val}</div>
                  <div className={`font-mono text-[9px] mt-1.5 uppercase ${stat.trendColor}`}>{stat.trend}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions Panel */}
          <div className="bg-white border border-[#3A3A38]/10 rounded-[16px] p-6 shadow-sm space-y-4">
            <h4 className="font-space text-xs font-bold uppercase tracking-wider text-[#1A3C2B]/60 pb-1.5 border-b border-[#3A3A38]/10">
              Surveillance Quick Command Actions
            </h4>
            <div className="flex flex-col gap-2">
              <button
                className="w-full flex items-center justify-between rounded-xl border border-[#3A3A38]/15 bg-white text-xs font-semibold font-inter text-[#3A3A38] h-12 px-4 hover:bg-[#1A3C2B]/5 cursor-pointer transition-all"
                onClick={() => showToast(`Opening photo archive - all ${stats?.photoArchiveCount ?? 1044} site photos...`)}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <Camera className="size-4 text-[#1A3C2B]/60" />
                  View Site Photos
                </span>
                <span className="text-[11px] font-mono text-[#3A3A38]/50 font-bold">{stats?.photoArchiveCount ?? 1044} files</span>
              </button>
              <button
                className="w-full flex items-center justify-between rounded-xl border border-[#3A3A38]/15 bg-white text-xs font-semibold font-inter text-[#3A3A38] h-12 px-4 hover:bg-[#1A3C2B]/5 cursor-pointer transition-all"
                onClick={() => showToast(`Opening drone video archive - ${stats?.droneVideos ?? 3} milestone videos...`)}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <Video className="size-4 text-[#1A3C2B]/60" />
                  Drone Progress Videos
                </span>
                <span className="text-[11px] font-mono text-[#3A3A38]/50 font-bold">{stats?.droneVideos ?? 3} clips</span>
              </button>
              <button
                className="w-full flex items-center justify-between rounded-xl border border-[#3A3A38]/15 bg-white text-xs font-semibold font-inter text-[#3A3A38] h-12 px-4 hover:bg-[#1A3C2B]/5 cursor-pointer transition-all"
                onClick={() => showToast("Downloading full activity log PDF...")}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="size-4 text-[#1A3C2B]/60" />
                  Download Daily Report
                </span>
                <Download className="size-3.5 text-[#3A3A38]/40" />
              </button>
              <button
                className="w-full flex items-center justify-between rounded-xl border border-[#3A3A38]/15 bg-white text-xs font-semibold font-inter text-[#3A3A38] h-12 px-4 hover:bg-[#1A3C2B]/5 cursor-pointer transition-all"
                onClick={() => showToast("Exporting project weekly analytical reports...")}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <TrendingUp className="size-4 text-[#1A3C2B]/60" />
                  Export Weekly Analytics
                </span>
                <Share2 className="size-3.5 text-[#3A3A38]/40" />
              </button>
              <button
                className="w-full flex items-center justify-between rounded-xl border border-[#3A3A38]/15 bg-white text-xs font-semibold font-inter text-[#3A3A38] h-12 px-4 hover:bg-[#1A3C2B]/5 cursor-pointer transition-all"
                onClick={() => showToast("Safety audit and compliance logs successfully compiled.")}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <HardHat className="size-4 text-[#1A3C2B]/60" />
                  Safety Compliance Report
                </span>
                <ShieldCheck className="size-4 text-emerald-600" />
              </button>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
