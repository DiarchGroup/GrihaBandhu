"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchDesigns } from "@/lib/api/designs";
import { useToast } from "@/components/ui/toast";
import { DownloadAllButton } from "@/components/designs/DownloadAllButton";
import { DrawingsGrid } from "@/components/designs/DrawingsGrid";
import { RevisionRequestForm } from "@/components/designs/RevisionRequestForm";

export default function DesignsPage() {
  const { showToast, toast } = useToast();
  const { data } = useQuery({ queryKey: ["designs"], queryFn: fetchDesigns });

  const documents = data?.documents ?? [];
  const revisions = data?.revisions ?? { freeLimit: 3, used: 0, remaining: 3 };

  return (
    <div className="space-y-5 text-[#1a1a1a] sm:space-y-6">
      {toast}

      <DownloadAllButton onClick={() => showToast("Downloading all drawings as ZIP...")} />

      <DrawingsGrid drawings={documents} onNotify={showToast} />

      <RevisionRequestForm
        freeLimit={revisions.freeLimit}
        remaining={revisions.remaining}
        onNotify={showToast}
      />
    </div>
  );
}
