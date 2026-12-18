import { CAPABILITY_PILLARS } from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

export function CapabilitiesSection() {
  return (
    <SectionFrame
      id="capabilities"
      index="05"
      label="Skills & Capabilities"
      title="Cross-functional depth across product, AI, and enterprise systems."
      subtitle="Grounded in real production enterprise tools and hands-on modern AI software stacks."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CAPABILITY_PILLARS.map((pillar, idx) => (
          <EditorialReveal key={pillar.index} delay={idx * 0.05}>
            <div className="flex h-full flex-col justify-between border border-rule bg-surface p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-rule pb-3.5">
                  <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-accent">
                    Pillar {pillar.index}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {pillar.items.length} Core Areas
                  </span>
                </div>

                <h3 className="font-serif-editorial mt-4 text-2xl font-normal tracking-[-0.015em] text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {pillar.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-rule/80 pt-4">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-snug text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink-muted"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </EditorialReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
