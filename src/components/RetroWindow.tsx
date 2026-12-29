import type { ReactNode } from "react";

interface RetroWindowProps {
  title: string;
  accent?: "gold" | "secondary" | "ivory";
  badge?: string;
  children: ReactNode;
  className?: string;
}

export function RetroWindow({
  title,
  accent = "gold",
  badge,
  children,
  className = "",
}: RetroWindowProps) {
  const borderColor =
    accent === "secondary"
      ? "border-[var(--accent-secondary)]/45"
      : accent === "ivory"
        ? "border-[var(--text-secondary)]/30"
        : "border-[var(--accent-primary)]/55";

  const barBg =
    accent === "secondary"
      ? "bg-[var(--accent-secondary)]/10 border-[var(--accent-secondary)]/35 text-[var(--accent-secondary)]"
      : accent === "ivory"
        ? "bg-[var(--text-primary)]/5 border-[var(--text-secondary)]/25 text-[var(--text-primary)]"
        : "bg-[var(--accent-primary)]/10 border-[var(--accent-primary)]/35 text-[var(--accent-bright)]";

  return (
    <div
      className={`retro-shadow border ${borderColor} bg-[var(--bg-surface)]/95 ${className}`}
    >
      <div
        className={`flex items-center justify-between border-b px-4 py-2.5 ${barBg}`}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 border border-current bg-current/35" />
            <span className="inline-block h-2.5 w-2.5 border border-current" />
          </div>
          <span className="text-xs font-bold tracking-wider">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          {badge && (
            <span className="border border-current/60 px-1.5 py-0.5 text-[10px] font-bold">
              {badge}
            </span>
          )}
          <span className="hidden text-[10px] opacity-60 sm:inline">
            [_][□][X]
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}
