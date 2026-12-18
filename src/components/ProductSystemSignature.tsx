"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface SystemNode {
  id: string;
  step: string;
  label: string;
  metric: string;
  summary: string;
}

const SYSTEM_NODES: SystemNode[] = [
  {
    id: "problem",
    step: "01",
    label: "Business Problem",
    metric: "3 OEMs · ₹100–500 Cr",
    summary: "Diagnosing high-stakes operational, procurement, and governance friction from first principles.",
  },
  {
    id: "discovery",
    step: "02",
    label: "Product Discovery",
    metric: "32 Stories · 10 RWAs",
    summary: "Field interviews, PRDs, 12-entity data models, and 95% requirement traceability.",
  },
  {
    id: "systems",
    step: "03",
    label: "Systems & Governance",
    metric: "45+ CCB · 26 RLS Tables",
    summary: "Change Control Board discipline, Forced RLS isolation, and Terraform release gates.",
  },
  {
    id: "ai",
    step: "04",
    label: "Engineering & AI",
    metric: "57/57 Tests · 60 Evals",
    summary: "Deterministic commercial logic paired with Claude/Gemini APIs, RAG, and human approvals.",
  },
  {
    id: "impact",
    step: "05",
    label: "Enterprise Impact",
    metric: "€1.5M Realized · 100% OTD",
    summary: "€1.5M realized savings, ~€10M projected platform proposal, and zero-stoppage continuity.",
  },
];

export function ProductSystemSignature() {
  const [activeId, setActiveId] = useState<string>(SYSTEM_NODES[0].id);
  const active = SYSTEM_NODES.find((n) => n.id === activeId) ?? SYSTEM_NODES[0];

  return (
    <aside
      aria-label="Interactive modular product operating system"
      className="border border-rule-blueprint bg-blueprint text-slate-100"
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-rule-blueprint px-5 py-3.5 font-mono text-[10px] tracking-[0.14em] uppercase">
        <span className="text-slate-400">OPERATING SYSTEM · 01→05</span>
        <span className="text-sky-300">INTERACTIVE MODEL</span>
      </div>

      {/* Modular Node Chain */}
      <div className="p-5">
        <div
          role="listbox"
          aria-label="Product execution system stages"
          className="space-y-2"
        >
          {SYSTEM_NODES.map((node) => {
            const isSelected = node.id === active.id;
            return (
              <button
                key={node.id}
                type="button"
                role="option"
                id={`hero-system-node-${node.id}`}
                aria-selected={isSelected}
                onClick={() => setActiveId(node.id)}
                className={`flex w-full items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition-colors ${
                  isSelected
                    ? "border-sky-400 bg-blueprint-elevated text-white"
                    : "border-rule-blueprint bg-blueprint/60 text-slate-300 hover:border-slate-500 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono text-[10px] font-semibold ${
                      isSelected ? "text-sky-300" : "text-slate-300"
                    }`}
                  >
                    {node.step}
                  </span>
                  <span className="text-xs font-medium">{node.label}</span>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-slate-400">
                  {node.metric}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Readout */}
        <div
          aria-live="polite"
          className="mt-4 border-t border-rule-blueprint pt-4"
        >
          <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-sky-300">
            Stage {active.step} · {active.label}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            {active.summary}
          </p>
        </div>

        {/* Verified Direct Links */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule-blueprint pt-3.5 font-mono text-[11px]">
          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-linkedin-link"
              className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-sky-300"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-github-link"
              className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-sky-300"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
          <span className="text-[10px] text-slate-400">Open to Relocation</span>
        </div>
      </div>
    </aside>
  );
}
