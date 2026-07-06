"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Send } from "lucide-react";

import { Select } from "@/components/ui/select";
import {
  DRAWING_TYPE_OPTIONS,
  submitRevision,
  type RevisionInput,
} from "@/lib/api/designs";

const INITIAL_FORM: RevisionInput = { drawingType: "2D floor plan", details: "" };

type RevisionRequestFormProps = {
  freeLimit: number;
  remaining: number;
  onNotify: (message: string) => void;
};

export function RevisionRequestForm({ freeLimit, remaining, onNotify }: RevisionRequestFormProps) {
  const [form, setForm] = useState<RevisionInput>(INITIAL_FORM);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: submitRevision,
    onSuccess: () => {
      onNotify(
        `Revision request submitted for ${form.drawingType}! Architect will respond within 3 working days.`,
      );
      setForm(INITIAL_FORM);
      queryClient.invalidateQueries({ queryKey: ["designs"] });
    },
    onError: (error) =>
      onNotify(error instanceof Error ? error.message : "Unable to submit revision."),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.details) {
      onNotify("Please enter the revision request details.");
      return;
    }
    mutation.mutate(form);
  };

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#f0f4f8] pb-3">
        <h2 className="text-sm font-semibold">Request a revision</h2>
        <span className="rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-xs font-semibold text-[#1d4ed8]">
          {remaining} of {freeLimit} free revisions remaining
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-xs font-medium text-[#4a5568]">
            Drawing type
            <Select
              className="mt-2"
              aria-label="Drawing type"
              options={[...DRAWING_TYPE_OPTIONS]}
              value={form.drawingType}
              onChange={(drawingType) => setForm((prev) => ({ ...prev, drawingType }))}
            />
          </label>

          <label className="block text-xs font-medium text-[#4a5568]">
            Revision request details
            <input
              className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 text-sm outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
              onChange={(e) => setForm((prev) => ({ ...prev, details: e.target.value }))}
              placeholder="Describe the change needed (e.g. master bedroom larger by 2ft)"
              type="text"
              value={form.details}
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border-none bg-[#1d9e75] px-5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0f6e56] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={mutation.isPending}
            type="submit"
          >
            <Send className="size-3.5" />
            Submit revision request
          </button>
          <span className="text-xs text-muted-foreground">
            Turnaround: 3 working days. Additional revisions: ₹5,000 each.
          </span>
        </div>
      </form>
    </section>
  );
}
