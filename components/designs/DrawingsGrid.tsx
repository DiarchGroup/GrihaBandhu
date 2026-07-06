"use client";

import type { DesignDocument } from "@/lib/api/designs";
import { DrawingCard } from "./DrawingCard";

type DrawingsGridProps = {
  drawings: DesignDocument[];
  onNotify: (message: string) => void;
};

export function DrawingsGrid({ drawings, onNotify }: DrawingsGridProps) {
  if (drawings.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center text-sm text-muted-foreground">
        No drawings available yet. Your architect will upload them here.
      </section>
    );
  }

  return (
    <section className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {drawings.map((drawing) => (
        <DrawingCard key={drawing.id} drawing={drawing} onNotify={onNotify} />
      ))}
    </section>
  );
}
