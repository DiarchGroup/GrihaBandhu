"use client";

import { Download, Eye, PlayCircle, HardHat } from "lucide-react";

import { cn } from "@/lib/utils";
import type { DesignDocument } from "@/lib/api/designs";

type DrawingCardProps = {
  drawing: DesignDocument;
  onNotify: (message: string) => void;
};

const THUMBNAIL_BG: Record<string, string> = {
  soon: "bg-gradient-to-br from-[#fffbeb] to-[#fef3c7]",
  jpg: "bg-gradient-to-br from-[#eff6ff] to-[#dbeafe]",
};
const THUMBNAIL_BG_DEFAULT = "bg-gradient-to-br from-[#e1f5ee] to-[#f0faf6]";

export function DrawingCard({ drawing, onNotify }: DrawingCardProps) {
  const isSoon = drawing.fileType === "soon";
  const isApproved = drawing.status === "Approved";

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div>
        {/* Thumbnail */}
        <div
          className={cn(
            "mb-4 flex h-[110px] items-center justify-center rounded-xl border border-[#5dcaa5]/20",
            THUMBNAIL_BG[drawing.fileType] ?? THUMBNAIL_BG_DEFAULT,
          )}
        >
          {isSoon ? (
            <PlayCircle className="size-11 text-[#d97706]/70" />
          ) : (
            <HardHat className="size-11 text-[#0f6e56]/60" />
          )}
        </div>

        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold leading-none">{drawing.title}</h3>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
              isApproved ? "bg-[#e1f5ee] text-[#0f6e56]" : "bg-[#fffbeb] text-[#92400e]",
            )}
          >
            {drawing.status}
          </span>
        </div>
        <p className="mb-4 text-xs text-muted-foreground">{drawing.description}</p>
      </div>

      <div className="flex gap-2">
        {isSoon ? (
          <button
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-solid border-border bg-white text-xs font-semibold text-[#718096] hover:bg-[#f7f8fa]"
            onClick={() => onNotify("Walkthrough in production — ready 5 Jul 2026")}
            type="button"
          >
            Coming soon
          </button>
        ) : (
          <>
            <button
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-solid border-border bg-white text-xs font-semibold text-[#4a5568] hover:bg-[#f7f8fa]"
              onClick={() => onNotify(`Opening ${drawing.title} viewer...`)}
              type="button"
            >
              <Eye className="size-3.5" />
              View
            </button>
            <button
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border-none bg-[#1d9e75] text-xs font-semibold text-white hover:bg-[#0f6e56]"
              onClick={() =>
                onNotify(
                  `Downloading ${drawing.title} ${drawing.fileType.toUpperCase()} from ${drawing.fileUrl}...`,
                )
              }
              type="button"
            >
              <Download className="size-3.5" />
              {drawing.fileType.toUpperCase()}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
