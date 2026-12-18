import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import {
  CAPABILITY_PILLARS,
  CASE_STUDIES,
  EXPERIENCE_TIMELINE,
  SITE_CONFIG,
  VERIFIED_METRICS,
} from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Executive Resume",
  description: `Verified executive resume of ${SITE_CONFIG.name} — Founder-Operator, AI Product & Transformation Leader, and Enterprise Technology Program Manager.`,
};

export default function ResumePage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        {/* Utility Controls */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <PrintResumeButton />
            <a
              href={SITE_CONFIG.resumePdfPath}
              download
              id="resume-page-download-pdf"
              className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-xs font-medium text-canvas transition-colors hover:bg-accent"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Printable Swiss Editorial Executive Sheet */}
        <section
          aria-label="Executive Resume Document"
          className="print-sheet border border-rule bg-surface p-7 shadow-xs sm:p-12"
        >
          {/* Header */}
          <header className="border-b-2 border-ink pb-6">
            <h1 className="font-serif-editorial text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
              {SITE_CONFIG.name}
            </h1>
            <p className="mt-2 font-mono text-xs font-medium tracking-[0.06em] uppercase text-accent">
              {SITE_CONFIG.headlineRole}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-ink-secondary">
              <span>{SITE_CONFIG.location}</span>
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-accent">
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                linkedin.com/in/saidatthasharan
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                github.com/saidatthasharan
              </a>
            </div>
          </header>

          {/* Summary */}
          <div className="mt-6">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
              Executive Summary
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Product leader and founder-operator with 6 years of experience spanning enterprise
              OEM customer project management at Bosch India, enterprise AI SaaS loyalty
              technology at Loyalty Juggernaut (GRAVTY®), and independent zero-to-one AI product
              development across MyMark and Urbana. Combines enterprise governance, commercial
              account stewardship, and hands-on AI systems engineering (Claude API, Gemini API,
              Next.js/TypeScript, PostgreSQL/Supabase RLS, and AWS Terraform IaC).
            </p>
          </div>

          {/* Verified Highlights */}
          <div className="mt-6 grid grid-cols-2 gap-3 border-y border-rule py-4 sm:grid-cols-4">
            {VERIFIED_METRICS.map((m) => (
              <div key={m.label}>
                <div className="font-serif-editorial text-xl text-ink">{m.value}</div>
                <div className="text-[11px] font-medium text-ink-secondary">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="mt-7">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
              Professional Experience
            </h2>
            <div className="mt-4 space-y-6">
              {EXPERIENCE_TIMELINE.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-ink">
                      {item.role} — <span className="text-accent">{item.organization}</span>
                    </h3>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {item.period} · {item.location}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>
                  <ul className="mt-2 space-y-1.5 pl-4">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="list-disc text-xs leading-relaxed text-ink-secondary"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Products */}
          <div className="mt-7 border-t border-rule pt-6">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
              Selected Products &amp; Systems Built
            </h2>
            <div className="mt-3 space-y-3">
              {CASE_STUDIES.map((project) => (
                <div key={project.slug} className="text-xs leading-relaxed">
                  <span className="font-semibold text-ink">{project.name}</span>{" "}
                  <span className="font-mono text-[10px] text-ink-muted">
                    [{project.stage}]
                  </span>{" "}
                  — <span className="text-ink-secondary">{project.tagline}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Capabilities */}
          <div className="mt-7 border-t border-rule pt-6">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
              Core Capabilities &amp; Technical Stack
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CAPABILITY_PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <div className="text-xs font-semibold text-ink">{pillar.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {pillar.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
