"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { CASE_STUDIES, CaseStudy } from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";
import { EcosystemDiagram } from "./EcosystemDiagram";

type FilterKey = "all" | "independent" | "enterprise";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Case Studies (7)" },
  { key: "independent", label: "Independent AI Products (6)" },
  { key: "enterprise", label: "Enterprise Delivery (1)" },
];

function matchesFilter(project: CaseStudy, filter: FilterKey): boolean {
  if (filter === "all") return true;
  return project.group === filter;
}

function getStageBadgeClass(tone: CaseStudy["stageTone"]): string {
  switch (tone) {
    case "enterprise":
      return "border-emerald-700/30 bg-emerald-50 text-emerald-900";
    case "active":
      return "border-accent/30 bg-accent-soft text-accent";
    case "prelaunch":
      return "border-ink/25 bg-recessed text-ink";
    default:
      return "border-rule-strong bg-canvas text-ink-secondary";
  }
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const filtered = CASE_STUDIES.filter((p) => matchesFilter(p, activeFilter));

  return (
    <SectionFrame
      id="work"
      index="02"
      label="Featured Case Studies"
      title="Enterprise delivery & six AI product builds."
      subtitle="Each case study links to a dedicated deep-dive page with problem framing, workflows, architecture, tradeoffs, and honest build maturity."
    >
      <div className="space-y-10">
        {/* Interactive MyMark Business Ecosystem Visual */}
        <EditorialReveal>
          <EcosystemDiagram />
        </EditorialReveal>

        {/* Filter Bar */}
        <div>
          <div
            role="tablist"
            aria-label="Filter case studies"
            className="mb-7 flex flex-wrap items-center gap-2 border-b border-rule pb-4"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  id={`filter-work-${filter.key}`}
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-3.5 py-2 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                    selected
                      ? "bg-ink text-canvas"
                      : "border border-rule bg-surface text-ink-secondary hover:border-ink hover:text-ink"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Case Study Index */}
          <div className="space-y-5">
            {filtered.map((project, idx) => (
              <EditorialReveal key={project.slug} delay={idx * 0.03}>
                <article
                  id={`case-study-${project.slug}`}
                  className="group border border-rule bg-surface transition-colors hover:border-ink/60"
                >
                  {/* Top Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-canvas/60 px-6 py-3">
                    <div className="flex items-center gap-3 font-mono text-[11px] text-ink-muted">
                      <span className="font-semibold text-accent">{project.index}</span>
                      <span aria-hidden="true">/</span>
                      <span className="uppercase tracking-[0.1em]">{project.category}</span>
                    </div>
                    <span
                      className={`border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase ${getStageBadgeClass(
                        project.stageTone
                      )}`}
                    >
                      {project.stage}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <h3 className="font-serif-editorial text-[1.75rem] leading-[1.15] font-normal tracking-[-0.02em] text-ink sm:text-[2rem]">
                          <Link
                            href={`/work/${project.slug}`}
                            prefetch={false}
                            className="transition-colors hover:text-accent"
                          >
                            {project.name}
                          </Link>
                        </h3>
                        <p className="mt-1 text-sm font-medium text-ink-muted">
                          {project.subtitle}
                        </p>
                        <p className="mt-3.5 text-[14.5px] leading-[1.7] text-ink-secondary">
                          {project.tagline}
                        </p>

                        <div className="mt-4 border-l-2 border-accent/60 pl-4">
                          <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                            Product Vision
                          </div>
                          <p className="mt-1 text-xs font-medium leading-relaxed text-ink">
                            {project.vision}
                          </p>
                        </div>
                      </div>

                      {/* Right Verified Artifacts */}
                      <div className="flex flex-col justify-between border-t border-rule pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-ink-muted">
                            <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                            <span>Verified Scope &amp; Evidence</span>
                          </div>
                          <ul className="mt-3 space-y-2">
                            {project.verifiedArtifacts.slice(0, 3).map((artifact) => (
                              <li
                                key={artifact}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1 w-1 shrink-0 bg-ink-muted"
                                />
                                <span>{artifact}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="border border-rule bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Links */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4">
                      <Link
                        href={`/work/${project.slug}`}
                        prefetch={false}
                        id={`read-case-study-${project.slug}`}
                        className="inline-flex items-center gap-2 text-[13px] font-semibold text-ink transition-colors hover:text-accent"
                      >
                        <span>Read Deep-Dive Case Study</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>

                      <div className="flex flex-wrap items-center gap-4">
                        {project.links.map((ext) => (
                          <a
                            key={ext.href}
                            href={ext.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:text-accent"
                          >
                            <span>{ext.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ))}
                        {project.links.length === 0 ? (
                          <span className="font-mono text-[11px] text-ink-muted">
                            {project.group === "enterprise"
                              ? "Enterprise Tenure · NDA Safe"
                              : "Private Repositories / Concept"}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
