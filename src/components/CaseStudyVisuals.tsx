"use client";

import { useState } from "react";
import { CheckCircle2, ShieldAlert, ArrowRight } from "lucide-react";
import { URBANA_GOVERNANCE_PILLARS } from "@/data/portfolio";

export function BoschLifecycleVisual() {
  const stages = [
    {
      step: "01",
      title: "OEM Discovery & Intake",
      detail: "3 OEM accounts (~₹100–500 Cr each); capture engineering, compliance, and commercial scope.",
    },
    {
      step: "02",
      title: "Feasibility & Pricing",
      detail: "Align 8–10 SMEs across FIE hardware, ECU software, calibration, and commercial inputs.",
    },
    {
      step: "03",
      title: "CCB Governance Gate",
      detail: "Certified Change Manager L1 oversight across 45+ engineering changes & CEV/OHW platform reuse.",
    },
    {
      step: "04",
      title: "Execution & Continuity",
      detail: "Agile/Waterfall tracking, Power BI SLAs, 4-week insolvency supplier recovery, 3–6 mo chip planning.",
    },
    {
      step: "05",
      title: "Verified OEM Release",
      detail: "100% on-time high-impact releases, 95% requirement traceability, ~30% faster turnaround.",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Engineering Change Lifecycle */}
      <div className="border border-rule-blueprint bg-blueprint p-6 text-slate-100 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule-blueprint pb-4">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-sky-300">
            BOSCH INDIA · ENGINEERING CHANGE LIFECYCLE &amp; CCB GOVERNANCE
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            Jun 2021 – May 2026 · Powertrain (FIE, ECUs, Sensors)
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-5">
          {stages.map((s) => (
            <div
              key={s.step}
              className="border border-rule-blueprint bg-blueprint-elevated p-4"
            >
              <div className="font-mono text-[11px] font-semibold text-sky-300">{s.step}</div>
              <div className="mt-2 text-xs font-semibold text-white">{s.title}</div>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-300">{s.detail}</p>
            </div>
          ))}
        </div>

        {/* Realized vs Projected Separation Box */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-rule-blueprint pt-5 md:grid-cols-2">
          <div className="border border-emerald-400/35 bg-emerald-400/5 p-4">
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-emerald-300">
              REALIZED COMMERCIAL IMPACT (VERIFIED)
            </div>
            <div className="font-serif-editorial mt-2 text-3xl text-white">€1.5M</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Realized cost savings delivered for Bosch India on an OEM customer account through
              structured change management and execution discipline.
            </p>
          </div>

          <div className="border border-amber-300/35 bg-amber-300/5 p-4">
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-amber-200">
              PROJECTED PLATFORM IMPACT (CCB-APPROVED PROPOSAL)
            </div>
            <div className="font-serif-editorial mt-2 text-3xl text-white">~€10M</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Projected lifetime savings associated with a CCB-approved common base-software
              platform proposal across CEV and OHW engine families. Explicitly separated from realized savings.
            </p>
          </div>
        </div>
      </div>

      {/* Supplier Resilience Story */}
      <div className="border border-rule bg-surface p-6">
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-accent">
          SUPPLIER RESILIENCE CASE — ZERO LINE STOPPAGE
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="border-l-2 border-signal pl-4">
            <div className="text-xs font-semibold text-ink">Trigger: Supplier Insolvency</div>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              Critical fuel-pump casting supplier entered insolvency, creating an acute OEM production stoppage risk.
            </p>
          </div>
          <div className="border-l-2 border-accent pl-4">
            <div className="text-xs font-semibold text-ink">Action: 4-Week Qualification</div>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              Coordinated rapid engineering validation, quality checks, and cross-functional SME approvals to qualify an alternate casting supplier inside 4 weeks.
            </p>
          </div>
          <div className="border-l-2 border-ink pl-4">
            <div className="text-xs font-semibold text-ink">Outcome: Uninterrupted Production</div>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              Zero OEM production-line stoppages—paired with 3–6 month advance semiconductor stock planning across ongoing supply constraints.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const GRADE_BANDS = [
  { grade: "A", label: "Benchmark Governance", desc: "Complete audited filings, verifiable compliance, strong SLA resolution, and fulfilled promises." },
  { grade: "B", label: "Structured & Transparent", desc: "Consistent documentation across core pillars with minor operational turnaround gaps." },
  { grade: "C", label: "Baseline Operational", desc: "Essential compliance present; inconsistent resident reporting or delayed grievance closures." },
  { grade: "D", label: "Elevated Governance Risk", desc: "Incomplete financial disclosures, overdue statutory renewals, or unresolved resident escalations." },
  { grade: "F", label: "Critical Transparency Deficit", desc: "Missing mandatory compliance artifacts and unverified financial/operational governance." },
];

export function UrbanaScoringVisual() {
  const [selectedGrade, setSelectedGrade] = useState("A");
  const activeBand = GRADE_BANDS.find((g) => g.grade === selectedGrade) ?? GRADE_BANDS[0];

  return (
    <div className="border border-rule-blueprint bg-blueprint p-6 text-slate-100 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule-blueprint pb-4">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-sky-300">
          URBANA GOVERNANCE SCORING FRAMEWORK (CONCEPTUAL MODEL)
        </span>
        <span className="font-mono text-[10px] text-slate-400">
          5 Pillars · 12 Criteria/Factors · A–F Grading · Reviewed with 10 Hyderabad RWAs
        </span>
      </div>

      {/* Interactive A-F Band Inspector */}
      <div className="mt-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
          Inspect A–F Governance Grade Criteria
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {GRADE_BANDS.map((band) => {
            const active = band.grade === activeBand.grade;
            return (
              <button
                key={band.grade}
                type="button"
                onClick={() => setSelectedGrade(band.grade)}
                className={`h-10 w-12 border font-mono text-sm font-semibold transition-colors ${
                  active
                    ? "border-sky-400 bg-sky-400/20 text-white"
                    : "border-rule-blueprint bg-blueprint-elevated text-slate-400 hover:border-slate-500 hover:text-white"
                }`}
              >
                {band.grade}
              </button>
            );
          })}
        </div>
        <div className="mt-3 border border-rule-blueprint bg-blueprint-elevated p-4">
          <div className="font-mono text-xs font-semibold text-sky-300">
            Grade {activeBand.grade} — {activeBand.label}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">{activeBand.desc}</p>
        </div>
      </div>

      {/* 5 Pillars / 12 Factors Grid */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {URBANA_GOVERNANCE_PILLARS.map((p) => (
          <div key={p.pillar} className="border border-rule-blueprint bg-blueprint-elevated/70 p-3.5">
            <div className="font-mono text-[10px] font-semibold text-sky-300">{p.pillar}</div>
            <ul className="mt-2.5 space-y-1.5">
              {p.factors.map((f) => (
                <li key={f} className="text-[11px] leading-snug text-slate-300">
                  · {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProcureIQMatrixVisual() {
  const rows = [
    {
      vendor: "Vendor A (Illustrative)",
      rawQuote: "USD 42 / box (10 units)",
      normalized: "INR 352.80 / unit",
      slaGate: "Pass",
      status: "Eligible · Rank #1",
      pass: true,
    },
    {
      vendor: "Vendor B (Illustrative)",
      rawQuote: "INR 365 / unit (Ex-Works)",
      normalized: "INR 386.90 / unit (Landed)",
      slaGate: "Pass",
      status: "Eligible · Split Option",
      pass: true,
    },
    {
      vendor: "Vendor C (Illustrative)",
      rawQuote: "INR 330 / unit (No ISO Cert)",
      normalized: "INR 330.00 / unit",
      slaGate: "Blocked",
      status: "Disqualified by Quality Gate",
      pass: false,
    },
  ];

  return (
    <div className="border border-rule-blueprint bg-blueprint p-6 text-slate-100 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule-blueprint pb-4">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-sky-300">
          PROCUREIQ · &ldquo;KILL THE QUOTE SPREADSHEET&rdquo; NORMALIZATION PREVIEW
        </span>
        <span className="font-mono text-[10px] text-slate-400">
          Illustrative Synthetic Schema · Deterministic Engine + SHA-256 v2 Fingerprint
        </span>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-rule-blueprint font-mono text-[10px] uppercase tracking-[0.08em] text-slate-400">
              <th className="py-2.5 pr-4">Supplier</th>
              <th className="py-2.5 pr-4">Raw Unstructured Quote</th>
              <th className="py-2.5 pr-4">Deterministic UoM/FX</th>
              <th className="py-2.5 pr-4">Mandatory Gate</th>
              <th className="py-2.5">Engine Decision</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule-blueprint/70">
            {rows.map((r) => (
              <tr key={r.vendor}>
                <td className="py-3 pr-4 font-medium text-white">{r.vendor}</td>
                <td className="py-3 pr-4 font-mono text-[11px] text-slate-300">{r.rawQuote}</td>
                <td className="py-3 pr-4 font-mono text-[11px] text-sky-300">{r.normalized}</td>
                <td className="py-3 pr-4">
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[10px] ${
                      r.pass ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    {r.pass ? (
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                    )}
                    {r.slaGate}
                  </span>
                </td>
                <td className="py-3 text-slate-200">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-rule-blueprint pt-4 font-mono text-[10px] text-slate-400">
        <span>Workflow: Multi-Format PDF/XLSX → 5-Stage Hybrid RAG → Deterministic Engine → SHA-256 v2 Award Approval</span>
        <span className="inline-flex items-center gap-1 text-emerald-300">
          <span>57/57 Mocked Tests Pass</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
