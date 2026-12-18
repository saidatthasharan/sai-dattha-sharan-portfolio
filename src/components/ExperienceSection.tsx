import { EXPERIENCE_TIMELINE, VERIFIED_ACHIEVEMENTS } from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

export function ExperienceSection() {
  return (
    <SectionFrame
      id="experience"
      index="02"
      label="Experience & Impact"
      title="Six years from OEM scale to AI product building."
      subtitle="A verified progression from automotive OEM engineering programs to enterprise AI SaaS and independent founder execution."
    >
      <div className="space-y-14">
        {/* Experience Timeline */}
        <div className="space-y-6">
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.06}>
              <article className="border border-rule bg-surface p-6 transition-colors hover:border-rule-strong sm:p-8">
                <div className="flex flex-col justify-between gap-3 border-b border-rule pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-accent">
                      {item.organization}
                    </div>
                    <h3 className="font-serif-editorial mt-1.5 text-2xl font-normal tracking-[-0.015em] text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-ink-muted">{item.domain}</p>
                  </div>

                  <div className="shrink-0 font-mono text-[11px] text-ink-muted sm:text-right">
                    <div className="font-medium text-ink">{item.period}</div>
                    <div className="mt-0.5">{item.location}</div>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-[1.75] text-ink-secondary">{item.summary}</p>

                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-rule/80 pt-5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>

        {/* Verified Career Achievements Ledger */}
        <EditorialReveal delay={0.1}>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
              <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-ink-muted">
                VERIFIED CAREER ACHIEVEMENTS &amp; EXECUTION PROOF
              </h3>
              <span className="font-mono text-[11px] text-ink-muted">
                Zero fabricated metrics or estimates
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3 border border-rule">
              {VERIFIED_ACHIEVEMENTS.map((ach) => (
                <div key={ach.title} className="bg-surface p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                      {ach.category}
                    </span>
                  </div>
                  <div className="font-serif-editorial tabular-nums mt-3 text-[1.75rem] leading-none text-accent">
                    {ach.metric}
                  </div>
                  <div className="mt-2.5 text-sm font-semibold text-ink">{ach.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {ach.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </SectionFrame>
  );
}
