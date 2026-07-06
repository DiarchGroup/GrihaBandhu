"use client";

import { useCallback, useRef, useState } from "react";
import { Check } from "lucide-react";

/**
 * Lightweight, self-contained toast. Returns a `showToast` callback and the
 * `toast` element to render. Kept local (no global provider) so any page can
 * opt in without touching the app tree.
 */
export function useToast(durationMs = 3500) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(
    (msg: string) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setMessage(msg);
      timerRef.current = setTimeout(() => setMessage(null), durationMs);
    },
    [durationMs],
  );

  const toast = message ? <Toast message={message} /> : null;

  return { showToast, toast };
}

function Toast({ message }: { message: string }) {
  return (
    <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 rounded-lg border border-[#5dcaa5]/30 bg-[#0f6e56] px-5 py-4 text-white shadow-xl">
      <Check className="size-4 shrink-0" />
      <span className="text-[13px] font-medium leading-relaxed">{message}</span>
    </div>
  );
}
