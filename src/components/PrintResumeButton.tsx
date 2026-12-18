"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      id="print-resume-btn"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 border border-rule-strong bg-surface px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink"
    >
      <Printer className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
      <span>Print / Save via Browser</span>
    </button>
  );
}
