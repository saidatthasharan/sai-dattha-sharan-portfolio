"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  ARCHITECTURE_BLUEPRINTS,
  ArchitectureBlueprint,
  ArchitectureNode,
} from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

function getLayerLabel(layer: ArchitectureNode["layer"]): string {
  switch (layer) {
    case "ingress":
      return "INGRESS & EDGE";
    case "processing":
      return "INTELLIGENCE LAYER";
    case "governance":
      return "GOVERNANCE & GATES";
    case "storage":
      return "ISOLATED PERSISTENCE";
  }
}

function getLayerAccentClass(layer: ArchitectureNode["layer"]): string {
  switch (layer) {
    case "ingress":
      return "text-sky-300 border-sky-400/30 bg-sky-400/10";
    case "processing":
      return "text-amber-200 border-amber-300/30 bg-amber-300/10";
    case "governance":
      return "text-emerald-300 border-emerald-400/30 bg-emerald-400/10";
    case "storage":
      return "text-slate-200 border-slate-400/30 bg-slate-400/10";
  }
}

interface BlueprintViewerProps {
  blueprint: ArchitectureBlueprint;
  showCaseStudyLink?: boolean;
}

export function BlueprintViewer({
  blueprint,
  showCaseStudyLink = true,
}: BlueprintViewerProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(blueprint.nodes[0].id);

  const activeNode =
    blueprint.nodes.find((n) => n.id === selectedNodeId) ?? blueprint.nodes[0];

  return (
    <div className="border border-rule-blueprint bg-blueprint text-slate-100">
      {/* Blueprint Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule-blueprint px-6 py-5 sm:px-7">
        <div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.14em] uppercase text-slate-400">
            <span>SYSTEM TOPOLOGY</span>
            <span aria-hidden="true">·</span>
            <span className="text-sky-300">{blueprint.statusLabel}</span>
          </div>
          <h3 className="font-serif-editorial mt-1.5 text-2xl font-normal text-white">
            {blueprint.name}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {blueprint.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {showCaseStudyLink ? (
            <Link
              href={`/work/${blueprint.projectSlug}`}
              prefetch={false}
              className="inline-flex items-center gap-1.5 border border-slate-600 px-3 py-1.5 font-mono text-[11px] text-slate-100 transition-colors hover:border-white hover:bg-white/5"
            >
              <span>Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
          {blueprint.repoUrl ? (
            <a
              href={blueprint.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-blueprint transition-colors hover:bg-slate-200"
            >
              <span>Inspect Source</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>

      {/* Interactive Node Pipeline */}
      <div className="p-6 sm:p-7">
        <p className="max-w-3xl text-xs leading-relaxed text-slate-300 sm:text-sm">
          {blueprint.summary}
        </p>

        <div className="mt-5 font-mono text-[10px] tracking-[0.12em] uppercase text-slate-400">
          Select any architectural stage below to inspect controls &amp; boundaries
        </div>

        {/* Connected Pipeline Nodes */}
        <div
          role="listbox"
          aria-label={`${blueprint.name} architecture stages`}
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blueprint.nodes.map((node, index) => {
            const isSelected = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                role="option"
                id={`arch-node-${blueprint.id}-${node.id}`}
                aria-selected={isSelected}
                onClick={() => setSelectedNodeId(node.id)}
                className={`group relative flex flex-col justify-between border p-4 text-left transition-all ${
                  isSelected
                    ? "border-sky-400 bg-blueprint-elevated shadow-[inset_0_0_0_1px_rgba(56,189,248,0.35)]"
                    : "border-rule-blueprint bg-blueprint/70 hover:border-slate-500 hover:bg-blueprint-elevated/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-sky-300">
                      {node.step}
                    </span>
                    <span
                      className={`border px-1.5 py-0.5 font-mono text-[9px] tracking-[0.08em] uppercase ${getLayerAccentClass(
                        node.layer
                      )}`}
                    >
                      {getLayerLabel(node.layer)}
                    </span>
                  </div>
                  <div className="mt-3 text-sm font-semibold text-white">{node.title}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                    {node.subtitle}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-rule-blueprint/80 pt-2.5 font-mono text-[10px] text-slate-400">
                  <span>
                    {index < blueprint.nodes.length - 1
                      ? `Feeds → ${blueprint.nodes[index + 1].step}`
                      : "Terminal Sink"}
                  </span>
                  <span className={isSelected ? "text-sky-300" : "text-slate-500"}>
                    {isSelected ? "Inspecting" : "Inspect"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Node Specification Inspector */}
        <div
          aria-live="polite"
          className="mt-6 border border-rule-blueprint bg-blueprint-elevated p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.14em] uppercase text-sky-300">
                <span>STAGE {activeNode.step} SPECIFICATION</span>
                <span aria-hidden="true">·</span>
                <span>{getLayerLabel(activeNode.layer)}</span>
              </div>
              <h4 className="mt-2 text-lg font-semibold text-white">
                {activeNode.title} —{" "}
                <span className="font-normal text-slate-300">{activeNode.subtitle}</span>
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {activeNode.details}
              </p>
            </div>

            <div className="border-t border-rule-blueprint pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verified Engineering Controls</span>
              </div>
              <ul className="mt-3 space-y-2">
                {activeNode.controls.map((control) => (
                  <li
                    key={control}
                    className="flex items-center gap-2 font-mono text-xs text-slate-200"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{control}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Guarantees */}
        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-rule-blueprint pt-5 md:grid-cols-3">
          {blueprint.guarantees.map((guarantee) => (
            <div
              key={guarantee}
              className="border-l-2 border-sky-400/50 pl-3 text-xs leading-relaxed text-slate-300"
            >
              {guarantee}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ArchitectureSection() {
  const [selectedBlueprintId, setSelectedBlueprintId] = useState<string>(
    ARCHITECTURE_BLUEPRINTS[0].id
  );

  const activeBlueprint =
    ARCHITECTURE_BLUEPRINTS.find((b) => b.id === selectedBlueprintId) ??
    ARCHITECTURE_BLUEPRINTS[0];

  return (
    <SectionFrame
      id="architecture"
      index="04"
      label="System Architecture"
      title="Built for governance, isolation, and auditability."
      subtitle="Interactive technical blueprints drawn directly from repository architecture docs and Terraform modules."
    >
      <EditorialReveal>
        {/* Blueprint Switcher */}
        <div
          role="tablist"
          aria-label="Select product architecture blueprint"
          className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ARCHITECTURE_BLUEPRINTS.map((bp, idx) => {
            const active = bp.id === activeBlueprint.id;
            return (
              <button
                key={bp.id}
                type="button"
                role="tab"
                id={`blueprint-tab-${bp.id}`}
                aria-selected={active}
                onClick={() => setSelectedBlueprintId(bp.id)}
                className={`border px-4 py-3 text-left transition-colors ${
                  active
                    ? "border-blueprint bg-blueprint text-white"
                    : "border-rule bg-surface text-ink-secondary hover:border-ink hover:text-ink"
                }`}
              >
                <div
                  className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                    active ? "text-sky-300" : "text-ink-muted"
                  }`}
                >
                  Blueprint 0{idx + 1}
                </div>
                <div className="mt-1 text-xs font-semibold leading-snug">{bp.name}</div>
              </button>
            );
          })}
        </div>

        {/* Active Blueprint Canvas */}
        <BlueprintViewer key={activeBlueprint.id} blueprint={activeBlueprint} />
      </EditorialReveal>
    </SectionFrame>
  );
}
