"use client";

import { Download } from "lucide-react";

type DownloadAllButtonProps = {
  onClick: () => void;
};

export function DownloadAllButton({ onClick }: DownloadAllButtonProps) {
  return (
    <div className="flex justify-end">
      <button
        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border-none bg-[#1d9e75] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0f6e56]"
        onClick={onClick}
        type="button"
      >
        <Download className="size-4" />
        Download all
      </button>
    </div>
  );
}
