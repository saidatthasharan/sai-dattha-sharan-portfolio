"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "About", href: "/#about" },
  { label: "Products", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Thinking", href: "/#thinking" },
  { label: "Skills", href: "/#capabilities" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-rule bg-canvas/95 backdrop-blur-md"
          : "border-b border-transparent bg-canvas/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:h-[72px] lg:px-12">
        {/* Brand Identity */}
        <Link
          href="/"
          id="nav-brand"
          className="group flex items-center gap-3 text-ink transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-ink/80 bg-ink font-mono text-[11px] font-medium tracking-[0.08em] text-canvas transition-colors group-hover:bg-accent group-hover:border-accent">
            {SITE_CONFIG.monogram}
          </span>
          <span className="flex flex-col">
            <span className="text-[13px] font-semibold tracking-[0.06em] uppercase text-ink">
              {SITE_CONFIG.shortName}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.08em] text-ink-muted sm:block">
              FOUNDER · AI PRODUCT &amp; ENTERPRISE
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Utility Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/resume"
            id="nav-resume-link"
            className="inline-flex items-center gap-1.5 border border-rule-strong bg-surface px-3.5 py-2 text-[12px] font-medium text-ink transition-colors hover:border-ink hover:bg-recessed"
          >
            <FileText className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
            <span>Resume</span>
          </Link>
          <Link
            href="/#contact"
            id="nav-contact-cta"
            className="inline-flex items-center gap-1.5 bg-ink px-4 py-2 text-[12px] font-medium text-canvas transition-colors hover:bg-accent"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          id="mobile-menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center border border-rule-strong bg-surface text-ink transition-colors hover:bg-recessed lg:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-rule bg-surface px-5 pb-6 pt-4 shadow-sm lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-rule">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link
              href="/resume"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 border border-rule-strong bg-canvas px-4 py-2.5 text-xs font-medium text-ink"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Resume</span>
            </Link>
            <a
              href={SITE_CONFIG.resumePdfPath}
              download
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 bg-ink px-4 py-2.5 text-xs font-medium text-canvas"
            >
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
