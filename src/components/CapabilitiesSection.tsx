import { SKILLS_CATEGORIES } from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

export function CapabilitiesSection() {
  return (
    <SectionFrame
      id="capabilities"
      index="06"
      label="Skills & Capabilities"
      title="Product judgment backed by technical & enterprise fluency."
      subtitle="Six verified capability areas—presented cleanly without synthetic skill percentages or arbitrary proficiency bars."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS_CATEGORIES.map((category, idx) => (
          <EditorialReveal key={category.index} delay={idx * 0.04}>
            <div className="flex h-full flex-col border border-rule bg-surface p-6">
              <div className="flex items-center justify-between border-b border-rule pb-3">
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-accent">
                  {category.index}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">
                  {category.items.length} Capabilities
                </span>
              </div>

              <h3 className="font-serif-editorial mt-4 text-[1.45rem] leading-tight font-normal text-ink">
                {category.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {category.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-rule/80 pt-4">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="border border-rule bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </EditorialReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
