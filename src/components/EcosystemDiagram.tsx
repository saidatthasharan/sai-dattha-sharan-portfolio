"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { ECOSYSTEM_NODES } from "@/data/portfolio";

export function EcosystemDiagram() {
  const [selectedId, setSelectedId] = useState<string>(ECOSYSTEM_NODES[0].id);
  const active = ECOSYSTEM_NODES.find((n) => n.id === selectedId) ?? ECOSYSTEM_NODES[0];

  return (
    <div className="border border-rule-blueprint bg-blueprint text-slate-100">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-blueprint px-6 py-4">
        <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.14em] uppercase text-sky-300">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>MYMARK BUSINESS ECOSYSTEM ARCHITECTURE</span>
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          Parent Brand · 5 Vertical Products + Shared AI Core
        </span>
      </div>

      <div className="p-6 sm:p-7">
        {/* Shared Foundation Bar */}
        <div className="border border-sky-400/35 bg-blueprint-elevated px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-sky-300">
                PARENT PLATFORM LAYER — MYMARK
              </div>
              <div className="mt-1 text-sm font-semibold text-white">
                Shared Product Philosophy &amp; Governance Primitives
              </div>
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-[10px] text-slate-300">
              <span className="border border-rule-blueprint bg-blueprint px-2.5 py-1">
                Immutable Evidence
              </span>
              <span className="border border-rule-blueprint bg-blueprint px-2.5 py-1">
                Human Approval Gates
              </span>
              <span className="border border-rule-blueprint bg-blueprint px-2.5 py-1">
                Tenant &amp; RLS Isolation
              </span>
            </div>
          </div>
        </div>

        {/* Connector Line */}
        <div className="mx-auto h-6 w-px bg-sky-400/40" aria-hidden="true" />

        {/* Interactive Ecosystem Nodes */}
        <div
          role="listbox"
          aria-label="MyMark ecosystem products"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ECOSYSTEM_NODES.map((node) => {
            const selected = node.id === active.id;
            return (
              <button
                key={node.id}
                type="button"
                role="option"
                id={`ecosystem-node-${node.id}`}
                aria-selected={selected}
                onClick={() => setSelectedId(node.id)}
                className={`border p-4 text-left transition-colors ${
                  selected
                    ? "border-sky-400 bg-blueprint-elevated shadow-[inset_0_0_0_1px_rgba(56,189,248,0.3)]"
                    : "border-rule-blueprint bg-blueprint/60 hover:border-slate-500 hover:bg-blueprint-elevated/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[9px] tracking-[0.1em] uppercase">
                  <span className={selected ? "text-sky-300" : "text-slate-400"}>
                    {node.category}
                  </span>
                </div>
                <div className="mt-2 text-sm font-semibold text-white">{node.name}</div>
                <div className="mt-1 font-mono text-[10px] text-slate-400">{node.stage}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Node Executive Detail */}
        <div
          aria-live="polite"
          className="mt-5 flex flex-col justify-between gap-4 border border-rule-blueprint bg-blueprint-elevated p-5 sm:flex-row sm:items-center"
        >
          <div className="max-w-2xl">
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-sky-300">
              {active.name} · {active.stage}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{active.summary}</p>
            <div className="mt-2 font-mono text-[11px] text-slate-400">{active.capability}</div>
          </div>

          <Link
            href={active.href}
            prefetch={false}
            className="inline-flex shrink-0 items-center gap-2 bg-white px-4 py-2.5 font-mono text-[11px] font-semibold text-blueprint transition-colors hover:bg-slate-200"
          >
            <span>Open Case Study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
