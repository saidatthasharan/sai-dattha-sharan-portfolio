import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

export function ExperienceSection() {
  return (
    <SectionFrame
      id="experience"
      index="03"
      label="Career Experience"
      title="From OEM powertrain programs to AI SaaS & founder builds."
      subtitle="Exact verified chronology spanning Sep 2020 to Present across Chrysalis, Bosch India, Loyalty Juggernaut, and independent AI ventures."
    >
      <div className="space-y-6">
        {EXPERIENCE_TIMELINE.map((item, idx) => (
          <EditorialReveal key={item.id} delay={idx * 0.05}>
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

              {/* Career Progression Ladder (Bosch) */}
              {item.progression ? (
                <div className="mt-5 border border-rule bg-canvas/70 p-4">
                  <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                    Career Progression (Promoted Twice)
                  </div>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {item.progression.map((step, i) => (
                      <div key={step.title} className="border-l-2 border-accent/60 pl-3">
                        <div className="font-mono text-[10px] text-accent">
                          0{i + 1} · {step.date}
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-ink">{step.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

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

              {item.honestyNote ? (
                <div className="mt-5 flex items-start gap-2.5 border border-rule bg-recessed/60 p-3.5 text-xs leading-relaxed text-ink-secondary">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item.honestyNote}</span>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule/80 pt-5">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.caseStudySlug ? (
                  <Link
                    href={`/work/${item.caseStudySlug}`}
                    prefetch={false}
                    className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-accent hover:underline"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </article>
          </EditorialReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
