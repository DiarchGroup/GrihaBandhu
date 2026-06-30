import { BoqPanel } from "@/features/boq-estimator/components/boq-panel";

export default function BoqPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Live estimate based on current material selection</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">BOQ Estimator</h1>
      </div>
      <BoqPanel />
    </div>
  );
}
