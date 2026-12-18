import { OPERATING_PRINCIPLES } from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

export function ProfileSection() {
  return (
    <SectionFrame
      id="profile"
      index="01"
      label="Executive Profile"
      title="Enterprise rigor, founder speed."
      subtitle="Positioned at the intersection of industrial-scale program leadership and hands-on AI systems execution."
    >
      <div className="space-y-12">
        {/* Narrative Columns */}
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4 text-[15px] leading-[1.78] text-ink-secondary">
              <p>
                Most organizations face a widening gap between{" "}
                <strong className="font-semibold text-ink">enterprise transformation leaders</strong>{" "}
                who understand commercial risk, customer governance, and multi-stakeholder delivery—and{" "}
                <strong className="font-semibold text-ink">hands-on AI product builders</strong> who
                can architect data models, evaluation suites, and working full-stack software.
              </p>
              <p>
                My career spans both halves of that divide. At{" "}
                <strong className="font-medium text-ink">Bosch India</strong>, I led customer project
                management across three ₹100–500 Cr OEM accounts—shepherding 45+ engineering changes
                and contributing to €1.5M in realised savings. At{" "}
                <strong className="font-medium text-ink">Loyalty Juggernaut</strong>, I worked inside
                enterprise AI SaaS (GRAVTY®), aligning complex loyalty architectures with customer
                outcomes.
              </p>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.78] text-ink-secondary">
              <p>
                Since August 2026, I have operated as an independent founder building the{" "}
                <strong className="font-medium text-ink">MyMark</strong> product suite and{" "}
                <strong className="font-medium text-ink">Urbana</strong> from first principles—owning
                field discovery, PRDs, relational schemas, UX, full-stack TypeScript/PostgreSQL
                builds, AI agent pipelines, and AWS Terraform infrastructure reviews.
              </p>
              <p>
                Every product I build reflects enterprise discipline: explicit separation between
                sandbox and production states, human approval gates over high-impact AI actions,
                deterministic commercial logic where LLMs should not guess, and honest stage reporting.
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Operating Ethos Ledger */}
        <EditorialReveal delay={0.08}>
          <div className="border-t border-rule pt-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-ink-muted">
                HOW I OPERATE — FIVE PRODUCT PRINCIPLES
              </h3>
              <span className="font-mono text-[11px] text-ink-muted">
                Discovery → Spec → Build → Govern → Verify
              </span>
            </div>

            <div className="mt-6 divide-y divide-rule border-y border-rule bg-surface">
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
