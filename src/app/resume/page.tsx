import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import {
  CASE_STUDIES,
  EDUCATION_ITEMS,
  EXPERIENCE_TIMELINE,
  RECOGNITIONS_AND_CERTIFICATIONS,
  SITE_CONFIG,
  SKILLS_CATEGORIES,
  VERIFIED_METRICS,
} from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Executive Resume",
  description: `Verified executive resume of ${SITE_CONFIG.name} — ${SITE_CONFIG.primaryPositioning}.`,
};

export default function ResumePage() {
  const independentProducts = CASE_STUDIES.filter((c) => c.group === "independent");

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
              {SITE_CONFIG.primaryPositioning}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-ink-secondary">
              <span>{SITE_CONFIG.location} (Open to relocation)</span>
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-accent">
                {SITE_CONFIG.email}
              </a>
              <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-accent">
                {SITE_CONFIG.phone}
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
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Product Manager and AI Product Builder with 5.5–6 years of experience translating
              enterprise customer needs into shipped engineering changes, SaaS implementations,
              and independently built AI products. Progressed twice to Assistant Manager at Bosch
              India across three ₹100–500 Cr OEM accounts (€1.5M realized savings; ~€10M
              projected platform proposal; 45+ CCB changes), followed by enterprise AI loyalty
              SaaS at Loyalty Juggernaut (GRAVTY®) and founder-led product builds across Urbana,
              ProcureIQ, MyMark ERP Ops, RevOps IQ, and MyMark AI LMS.
            </p>
          </div>

          {/* Verified Highlights */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-y border-rule py-4 sm:grid-cols-4">
            {VERIFIED_METRICS.map((m) => (
              <div key={m.label}>
                <div className="font-mono text-[9px] uppercase tracking-[0.08em] text-accent">
                  {m.classification}
                </div>
                <div className="font-serif-editorial text-xl text-ink">{m.value}</div>
                <div className="text-[11px] font-medium text-ink-secondary">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="mt-6">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
              Professional Experience
            </h2>
            <div className="mt-4 space-y-5">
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
                  {item.progression ? (
                    <div className="mt-1 font-mono text-[10px] text-ink-muted">
                      Progression:{" "}
                      {item.progression.map((p) => `${p.title} (${p.date})`).join(" → ")}
                    </div>
                  ) : null}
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

          {/* Independent Products */}
          <div className="mt-6 border-t border-rule pt-5">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
              Independent Product Portfolio (Honest Maturity)
            </h2>
            <div className="mt-3 space-y-2.5">
              {independentProducts.map((project) => (
                <div key={project.slug} className="text-xs leading-relaxed">
                  <span className="font-semibold text-ink">{project.name}</span>{" "}
                  <span className="font-mono text-[10px] text-ink-muted">
                    [{project.stage}]
                  </span>{" "}
                  — <span className="text-ink-secondary">{project.vision}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recognitions & Education */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-rule pt-5 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
                Education
              </h2>
              <ul className="mt-2.5 space-y-2">
                {EDUCATION_ITEMS.map((edu) => (
                  <li key={edu.degree} className="text-xs leading-snug">
                    <div className="font-semibold text-ink">{edu.degree}</div>
                    <div className="text-ink-secondary">{edu.institution}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
                Recognitions &amp; Certification
              </h2>
              <ul className="mt-2.5 space-y-1.5">
                {RECOGNITIONS_AND_CERTIFICATIONS.slice(0, 4).map((r) => (
                  <li key={r.title} className="text-xs leading-snug text-ink-secondary">
                    <span className="font-semibold text-ink">{r.title}</span> ({r.year}) —{" "}
                    {r.issuer}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Capabilities */}
          <div className="mt-6 border-t border-rule pt-5">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
              Core Skills &amp; Technical Capabilities
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILLS_CATEGORIES.map((cat) => (
                <div key={cat.index} className="text-xs leading-relaxed">
                  <span className="font-semibold text-ink">{cat.title}:</span>{" "}
                  <span className="text-ink-secondary">{cat.items.join(" · ")}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
