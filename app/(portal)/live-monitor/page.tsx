import { Suspense } from "react";

import { CameraMatrix } from "@/features/live-monitor/components/camera-matrix";

export default function LiveMonitorPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Villa Ranchi · 4 cameras active · live construction transparency</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Live Monitor</h1>
      </div>
      <Suspense fallback={<div className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted-foreground">Loading live camera matrix...</div>}>
        <CameraMatrix />
      </Suspense>
    </div>
  );
}
