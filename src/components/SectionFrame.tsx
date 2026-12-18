import { ReactNode } from "react";

interface SectionFrameProps {
  id: string;
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function SectionFrame({
  id,
  index,
  label,
  title,
  subtitle,
  children,
  className = "",
}: SectionFrameProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 border-t border-rule py-16 md:py-24 lg:py-28 ${className}`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Index Rail */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                <span className="text-accent">{index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-rule-strong" />
                <span>{label}</span>
              </div>
              <h2
                id={`${id}-heading`}
                className="font-serif-editorial mt-4 text-3xl leading-[1.12] font-normal tracking-[-0.02em] text-ink sm:text-[2.1rem]"
              >
                {title}
              </h2>
              {subtitle ? (
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {subtitle}
                </p>
              ) : null}
            </div>
          </div>

          {/* Right Content Canvas */}
          <div className="lg:col-span-9">{children}</div>
        </div>
      </div>
    </section>
  );
}
