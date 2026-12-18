import { Award, GraduationCap } from "lucide-react";
import {
  EDUCATION_ITEMS,
  RECOGNITIONS_AND_CERTIFICATIONS,
} from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

export function AchievementsEducationSection() {
  return (
    <SectionFrame
      id="achievements"
      index="07"
      label="Recognitions & Education"
      title="Verified honors, certifications & academic foundations."
      subtitle="Recognized across enterprise engineering programs and grounded in mechanical engineering, business administration, and market research."
    >
      <div className="space-y-12">
        {/* Recognitions & Certifications */}
        <EditorialReveal>
          <div>
            <div className="flex items-center gap-2 border-b border-rule pb-3 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-ink-muted">
              <Award className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>MANAGEMENT RECOGNITIONS &amp; CERTIFICATIONS</span>
            </div>

            <div className="mt-4 divide-y divide-rule border-y border-rule bg-surface">
              {RECOGNITIONS_AND_CERTIFICATIONS.map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-6"
                >
                  <div className="font-mono text-xs font-semibold text-accent sm:col-span-2">
                    {item.year}
                  </div>
                  <div className="sm:col-span-4">
                    <div className="text-sm font-semibold text-ink">{item.title}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                      {item.issuer}
                    </div>
                  </div>
                  <div className="text-sm leading-relaxed text-ink-secondary sm:col-span-6">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>

        {/* Education */}
        <EditorialReveal delay={0.08}>
          <div id="education" className="scroll-mt-24">
            <div className="flex items-center gap-2 border-b border-rule pb-3 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-ink-muted">
              <GraduationCap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>ACADEMIC EDUCATION</span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
              {EDUCATION_ITEMS.map((edu) => (
                <div key={edu.degree} className="border border-rule bg-surface p-6">
                  <div className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-accent">
                    {edu.field}
                  </div>
                  <h3 className="font-serif-editorial mt-2.5 text-xl leading-snug font-normal text-ink">
                    {edu.degree}
                  </h3>
                  <div className="mt-1.5 text-xs font-semibold text-ink-secondary">
                    {edu.institution}
                  </div>
                  <p className="mt-3 border-t border-rule/80 pt-3 text-xs leading-relaxed text-ink-secondary">
                    {edu.note}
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
