import { Suspense } from "react";

import { MaterialHub } from "@/features/boq-estimator/components/material-hub";

export default function MaterialsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Choose materials - BOQ updates instantly with every selection</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Material Hub</h1>
      </div>
      <Suspense fallback={<div className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted-foreground">Loading material filters...</div>}>
        <MaterialHub />
      </Suspense>
    </div>
  );
}
