"use client";

import type { ReactNode } from "react";
import { track } from "@vercel/analytics";
import type { PortfolioVariant } from "@/data/portfolio";

interface TrackedResumeLinkProps {
  href: string;
  variant: PortfolioVariant;
  location: "navbar" | "hero" | "contact";
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

export function TrackedResumeLink({
  href,
  variant,
  location,
  className,
  onClick,
  children,
}: TrackedResumeLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        track("resume_download", { edition: variant, location });
        onClick?.();
      }}
      className={className}
    >
      {children}
    </a>
  );
}
