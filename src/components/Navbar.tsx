"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, FileText } from "lucide-react";
import { portfolioData, type PortfolioVariant } from "@/data/portfolio";
import { TrackedResumeLink } from "@/components/TrackedResumeLink";

const navLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "EXP", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "CONTACT", href: "#contact" },
];

export function Navbar({ variant = "abroad" }: { variant?: PortfolioVariant }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--accent-primary)]/35 bg-[var(--bg-header)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href={variant === "india" ? "/india" : "/abroad"}
          className="flex items-center gap-2.5 text-xs font-bold tracking-wider text-[var(--accent-bright)]"
        >
          <span className="inline-block h-2.5 w-2.5 border border-[var(--bg-page)] bg-[var(--accent-primary)]" />
          <span className="font-pixel text-[10px] sm:text-xs">
            NITHISH_OS v2.6
          </span>
        </Link>

        <nav className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border border-transparent px-2 py-1 text-xs font-semibold tracking-wider text-[var(--text-muted)] transition hover:border-[var(--accent-primary)]/45 hover:bg-[var(--accent-primary)]/10 hover:text-[var(--accent-bright)]"
            >
              [{link.label}]
            </a>
          ))}
          <TrackedResumeLink
            href={portfolioData.resumePath}
            variant={variant}
            location="navbar"
            className="retro-btn inline-flex items-center gap-1.5 border border-[var(--accent-bright)] bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-bold text-[var(--bg-page)] hover:bg-[var(--accent-bright)]"
          >
            <FileText className="h-3.5 w-3.5" />
            RESUME.PDF
          </TrackedResumeLink>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="border border-[var(--accent-primary)]/50 bg-[var(--bg-surface)] p-1.5 text-[var(--accent-bright)] md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--accent-primary)]/25 bg-[var(--bg-page)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent-bright)]"
              >
                &gt; {link.label}
              </a>
            ))}
            <TrackedResumeLink
              href={portfolioData.resumePath}
              variant={variant}
              location="navbar"
              onClick={() => setOpen(false)}
              className="retro-btn mt-1 inline-flex w-fit items-center gap-1.5 border border-[var(--accent-bright)] bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-bold text-[var(--bg-page)]"
            >
              <FileText className="h-3.5 w-3.5" />
              RESUME.PDF
            </TrackedResumeLink>
          </div>
        </div>
      )}
    </header>
  );
}
