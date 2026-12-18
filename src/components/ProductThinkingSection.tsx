"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HIRING_LENSES, OPERATING_PRINCIPLES } from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

export function ProductThinkingSection() {
  const [activeLensId, setActiveLensId] = useState<string>(HIRING_LENSES[0].id);
  const activeLens = HIRING_LENSES.find((l) => l.id === activeLensId) ?? HIRING_LENSES[0];

  return (
    <SectionFrame
      id="thinking"
      index="04"
      label="Product Thinking"
      title="Evidence over adjectives."
      subtitle="Switch perspective below to inspect verified proof tailored to your hiring or leadership lens."
    >
      <div className="space-y-12">
        {/* Multi-Audience Hiring Lens Switcher */}
        <EditorialReveal>
          <div className="border border-rule bg-surface">
            <div className="border-b border-rule bg-canvas/70 px-5 py-3.5 sm:px-6">
              <div className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-ink-muted">
                HIRING TEAM PERSPECTIVE — SELECT YOUR LENS
              </div>
              <div
                role="tablist"
                aria-label="Select hiring perspective"
                className="mt-3 flex flex-wrap gap-2"
              >
                {HIRING_LENSES.map((lens) => {
                  const selected = lens.id === activeLens.id;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      role="tab"
                      id={`hiring-lens-${lens.id}`}
                      aria-selected={selected}
                      onClick={() => setActiveLensId(lens.id)}
                      className={`px-3.5 py-2 font-mono text-[11px] tracking-[0.04em] transition-colors ${
                        selected
                          ? "bg-ink text-canvas"
                          : "border border-rule bg-surface text-ink-secondary hover:border-ink hover:text-ink"
                      }`}
                    >
                      {lens.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div aria-live="polite" className="p-6 sm:p-7">
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-accent">
                For {activeLens.audience}
              </div>
              <h3 className="font-serif-editorial mt-2 text-2xl font-normal text-ink sm:text-[1.75rem]">
                {activeLens.headline}
              </h3>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-ink-secondary">
                {activeLens.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {activeLens.evidence.map((item) => (
                  <div
                    key={item.signal}
                    className="flex flex-col justify-between border border-rule bg-canvas/50 p-4"
                  >
                    <div>
                      <div className="text-xs font-semibold text-ink">{item.signal}</div>
                      <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                        {item.proof}
                      </p>
                    </div>
                    <Link
                      href={item.href}
                      prefetch={false}
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-accent hover:underline"
                    >
                      <span>Inspect Evidence</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* Five Operating Principles */}
        <EditorialReveal delay={0.08}>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-ink-muted">
                HOW I WORK — FIVE OPERATING PRINCIPLES
              </h3>
              <span className="font-mono text-[11px] text-ink-muted">
                Discovery → Spec → Slice → Govern → Verify
              </span>
            </div>

            <div className="mt-4 divide-y divide-rule border-y border-rule bg-surface">
              {OPERATING_PRINCIPLES.map((principle) => (
                <div
                  key={principle.number}
                  className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-6"
                >
                  <div className="font-mono text-xs font-medium text-accent sm:col-span-1">
                    {principle.number}
                  </div>
                  <div className="text-sm font-semibold text-ink sm:col-span-4">
                    {principle.title}
                  </div>
                  <div className="text-sm leading-relaxed text-ink-secondary sm:col-span-7">
                    {principle.body}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </SectionFrame>
  );
}
