import { Suspense } from "react";

import { CameraMatrix } from "@/features/live-monitor/components/camera-matrix";

export default function LiveMonitorPage() {
  return (
    <div className="space-y-6">
      <Suspense fallback={<div className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted-foreground">Loading live camera matrix...</div>}>
        <CameraMatrix />
      </Suspense>
    </div>
  );
}
