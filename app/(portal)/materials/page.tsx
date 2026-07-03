import { Suspense } from "react";

import { MaterialHub } from "@/features/boq-estimator/components/material-hub";

export default function MaterialsPage() {
  return (
    <div className="space-y-6">
      <Suspense fallback={<div className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted-foreground">Loading material filters...</div>}>
        <MaterialHub />
      </Suspense>
    </div>
  );
}
