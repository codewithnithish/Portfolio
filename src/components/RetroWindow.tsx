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
      className={`retro-shadow min-w-0 max-w-full overflow-hidden border ${borderColor} bg-[var(--bg-surface)]/95 ${className}`}
    >
      <div
        className={`flex items-center justify-between gap-2 border-b px-3 py-2 sm:px-4 sm:py-2.5 ${barBg}`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="inline-block h-2 w-2 border border-current bg-current/35 sm:h-2.5 sm:w-2.5" />
            <span className="inline-block h-2 w-2 border border-current sm:h-2.5 sm:w-2.5" />
          </div>
          <span className="truncate text-[10px] font-bold tracking-wider sm:text-xs">
            {title}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {badge && (
            <span className="whitespace-nowrap border border-current/60 px-1.5 py-0.5 text-[9px] font-bold sm:text-[10px]">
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
