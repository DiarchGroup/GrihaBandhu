import { PlannerShell } from "@/features/ai-planner/components/planner-shell";

export default function AiPlannerPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Lifestyle questions into a buildable home concept</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">AI Planner</h1>
      </div>
      <PlannerShell />
    </div>
  );
}
