"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({
  value,
  label,
}: {
  value: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="retro-btn inline-flex items-center gap-2 border border-[var(--accent-primary)]/45 bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
          <span className="text-[var(--accent-secondary)]">COPIED!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span>{label ?? value}</span>
        </>
      )}
    </button>
  );
}
