import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Info,
  Scale,
} from "lucide-react";
import {
  ARCHITECTURE_BLUEPRINTS,
  CASE_STUDIES,
  SITE_CONFIG,
} from "@/data/portfolio";
import { BlueprintViewer } from "@/components/ArchitectureSection";
import {
  BoschLifecycleVisual,
  ProcureIQMatrixVisual,
  UrbanaScoringVisual,
} from "@/components/CaseStudyVisuals";
import { EcosystemDiagram } from "@/components/EcosystemDiagram";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: `${study.name} — ${study.subtitle}`,
    description: study.tagline,
    openGraph: {
      title: `${study.name} · Case Study — ${SITE_CONFIG.shortName}`,
      description: study.tagline,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const currentIndex = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const study = CASE_STUDIES[currentIndex];
  const prevStudy =
    currentIndex > 0 ? CASE_STUDIES[currentIndex - 1] : CASE_STUDIES[CASE_STUDIES.length - 1];
  const nextStudy =
    currentIndex < CASE_STUDIES.length - 1 ? CASE_STUDIES[currentIndex + 1] : CASE_STUDIES[0];

  const blueprint = study.blueprintId
    ? ARCHITECTURE_BLUEPRINTS.find((b) => b.id === study.blueprintId)
    : undefined;

  return (
    <article className="pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Case Studies</span>
          </Link>

          <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-muted">
            Case Study {study.index} / 0{CASE_STUDIES.length}
          </span>
        </div>

        {/* Hero Block */}
        <header className="mt-10 border-b border-rule pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.1em] uppercase">
            <span className="text-accent">{study.category}</span>
            <span aria-hidden="true" className="text-rule-strong">
              ·
            </span>
            <span className="border border-rule-strong bg-surface px-2.5 py-0.5 text-ink">
              {study.stage}
            </span>
          </div>

          <h1 className="font-serif-editorial mt-4 text-4xl leading-[1.08] font-normal tracking-[-0.025em] text-ink sm:text-5xl">
            {study.name}
          </h1>
          <p className="mt-2 text-base font-medium text-ink-muted sm:text-lg">
            {study.subtitle}
          </p>

          <div className="mt-5 border-l-2 border-accent pl-4">
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
              Product Vision
            </div>
            <p className="font-serif-editorial mt-1 text-xl italic text-ink sm:text-2xl">
              &ldquo;{study.vision}&rdquo;
            </p>
          </div>

          <p className="mt-6 max-w-3xl text-base leading-[1.78] text-ink-secondary sm:text-[1.06rem]">
            {study.summary}
          </p>

          {/* Metadata Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 border border-rule bg-surface p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                Role
              </div>
              <div className="mt-1 text-xs font-semibold leading-snug text-ink">{study.role}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                Timeline
              </div>
              <div className="mt-1 text-xs font-semibold leading-snug text-ink">{study.period}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                Demo / Availability
              </div>
              <div className="mt-1 text-xs leading-snug text-ink-secondary">{study.demoStatus}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                Links &amp; Source
              </div>
              <div className="mt-1 flex flex-wrap gap-2.5">
                {study.links.length > 0 ? (
                  study.links.map((ext) => (
                    <a
                      key={ext.href}
                      href={ext.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                    >
                      <span>{ext.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))
                ) : (
                  <span className="text-xs text-ink-secondary">
                    {study.group === "enterprise"
                      ? "Enterprise Tenure · Confidential"
                      : "Private Repository / Blueprint"}
                  </span>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Body Content */}
        <div className="mt-12 space-y-14">
          {/* 01 Problem & Personas */}
          <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-accent">
                01 / Problem &amp; Personas
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Target audience: {study.targetAudience}
              </p>
            </div>
            <div className="space-y-6 lg:col-span-8">
              <p className="text-[15px] leading-[1.8] text-ink-secondary">{study.problem}</p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {study.personas.map((persona) => (
                  <div key={persona.role} className="border border-rule bg-surface p-5">
                    <div className="font-mono text-[10px] font-semibold tracking-[0.1em] uppercase text-accent">
                      Persona
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-ink">{persona.role}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      <strong className="font-medium text-ink">Pain:</strong> {persona.pain}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      <strong className="font-medium text-ink">Outcome:</strong> {persona.outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 02 Discovery, Requirements & Design Philosophy */}
          <section className="grid grid-cols-1 gap-8 border-t border-rule pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-accent">
                02 / Discovery &amp; Requirements
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-8">
              <div className="border border-rule bg-surface p-5">
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                  Product Discovery
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {study.discovery}
                </p>
              </div>
              <div className="border border-rule bg-surface p-5">
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                  PRD, Specifications &amp; Scope
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {study.requirementsSummary}
                </p>
              </div>
              <div className="border-l-2 border-accent bg-canvas/80 p-5">
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-accent">
                  Design Philosophy
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {study.designPhilosophy}
                </p>
              </div>
            </div>
          </section>

          {/* 03 Domain Visual Storytelling & Core Workflows */}
          <section className="border-t border-rule pt-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-accent">
                  03 / Core Workflows
                </h2>
              </div>
              <div className="lg:col-span-8">
                <ol className="space-y-2.5">
                  {study.workflows.map((wf, idx) => (
                    <li
                      key={wf}
                      className="flex items-start gap-3.5 border border-rule bg-surface px-4 py-3 text-sm text-ink"
                    >
                      <span className="font-mono text-xs font-semibold text-accent">
                        0{idx + 1}
                      </span>
                      <span>{wf}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Domain-Specific Interactive Visuals */}
            {study.specialVisual === "bosch-lifecycle" ? (
              <div className="mt-8">
                <BoschLifecycleVisual />
              </div>
            ) : null}
            {study.specialVisual === "urbana-scoring" ? (
              <div className="mt-8">
                <UrbanaScoringVisual />
              </div>
            ) : null}
            {study.specialVisual === "procureiq-matrix" ? (
              <div className="mt-8">
                <ProcureIQMatrixVisual />
              </div>
            ) : null}
            {study.specialVisual === "mymark-ecosystem" ? (
              <div className="mt-8">
                <EcosystemDiagram />
              </div>
            ) : null}
          </section>

          {/* 04 Product & Engineering Execution */}
          <section className="grid grid-cols-1 gap-8 border-t border-rule pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-accent">
                04 / Execution &amp; Architecture
              </h2>
            </div>
            <div className="space-y-6 lg:col-span-8">
              <ul className="space-y-3">
                {study.approach.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-4 border border-rule bg-surface p-4 text-sm leading-relaxed text-ink"
                  >
                    <span className="font-mono text-xs font-semibold text-accent">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <div>
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                  Architecture Overview &amp; Technical Stack
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {study.architectureSummary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-rule bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {blueprint ? (
              <div className="lg:col-span-12">
                <BlueprintViewer blueprint={blueprint} showCaseStudyLink={false} />
              </div>
            ) : null}
          </section>

          {/* 05 Decisions, Tradeoffs & Roadmap */}
          <section className="grid grid-cols-1 gap-8 border-t border-rule pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-accent">
                05 / Decisions, Tradeoffs &amp; Roadmap
              </h2>
            </div>
            <div className="space-y-6 lg:col-span-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                  <Scale className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Key Product Decisions &amp; Tradeoffs</span>
                </div>
                {study.tradeoffs.map((t) => (
                  <div key={t.decision} className="border border-rule bg-surface p-5">
                    <div className="text-sm font-semibold text-ink">{t.decision}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {t.rationale}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                  <Compass className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Product Roadmap / Path to Production</span>
                </div>
                <ul className="space-y-2 border border-rule bg-surface p-5">
                  {study.roadmap.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary"
                    >
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 06 Verified Artifacts */}
          <section className="grid grid-cols-1 gap-8 border-t border-rule pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-accent">
                06 / Verified Artifacts
              </h2>
            </div>
            <div className="lg:col-span-8">
              <ul className="space-y-3">
                {study.verifiedArtifacts.map((artifact) => (
                  <li
                    key={artifact}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{artifact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Honest Stage Boundaries */}
          <section className="border border-rule-strong bg-recessed/70 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-ink">
              <Info className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Honest Maturity &amp; Scope Boundaries</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {study.honestBoundaries.map((boundary) => (
                <li
                  key={boundary}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                >
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-ink-muted" />
                  <span>{boundary}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-rule pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/work/${prevStudy.slug}`}
            prefetch={false}
            className="group border border-rule bg-surface p-5 transition-colors hover:border-ink"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous Case Study</span>
            </div>
            <div className="font-serif-editorial mt-2 text-xl text-ink group-hover:text-accent">
              {prevStudy.name}
            </div>
            <div className="mt-0.5 text-xs text-ink-secondary">{prevStudy.subtitle}</div>
          </Link>

          <Link
            href={`/work/${nextStudy.slug}`}
            prefetch={false}
            className="group border border-rule bg-surface p-5 text-left transition-colors hover:border-ink sm:text-right"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted sm:justify-end">
              <span>Next Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <div className="font-serif-editorial mt-2 text-xl text-ink group-hover:text-accent">
              {nextStudy.name}
            </div>
            <div className="mt-0.5 text-xs text-ink-secondary">{nextStudy.subtitle}</div>
          </Link>
        </nav>
      </div>
    </article>
  );
}
