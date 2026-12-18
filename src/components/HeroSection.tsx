import Link from "next/link";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { SITE_CONFIG, VERIFIED_METRICS } from "@/data/portfolio";
import { EditorialReveal } from "./MotionPrimitives";
import { ProductSystemSignature } from "./ProductSystemSignature";

function getClassificationBadge(cls: "Realized" | "Projected" | "Verified"): string {
  switch (cls) {
    case "Realized":
      return "border-emerald-700/30 bg-emerald-50 text-emerald-900";
    case "Projected":
      return "border-amber-700/30 bg-amber-50 text-amber-900";
    case "Verified":
      return "border-accent/25 bg-accent-soft text-accent";
  }
}

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="surface-paper relative overflow-hidden pb-16 pt-10 sm:pt-14 md:pb-24 lg:pt-18"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Bar */}
        <EditorialReveal y={8}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4 font-mono text-[11px] tracking-[0.11em] uppercase text-ink-muted">
            <span>{SITE_CONFIG.primaryPositioning}</span>
            <span className="text-ink-secondary">
              {SITE_CONFIG.location} · Open to Relocation
            </span>
          </div>
        </EditorialReveal>

        {/* Main Editorial Split */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.04}>
              <p className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-accent">
                {SITE_CONFIG.name}
              </p>
              <h1
                id="hero-heading"
                className="font-serif-editorial mt-3 text-[2.55rem] leading-[1.06] font-normal tracking-[-0.025em] text-ink sm:text-[3.4rem] lg:text-[4.15rem]"
              >
                I turn complex business problems into{" "}
                <span className="italic text-accent">products that work</span>.
              </h1>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-base leading-[1.72] text-ink-secondary sm:text-[1.06rem]">
                Product Manager and AI Product Builder with{" "}
                <strong className="font-semibold text-ink">5.5–6 years</strong> translating
                enterprise customer needs into shipped engineering changes at{" "}
                <strong className="font-medium text-ink">Bosch India</strong>, enterprise AI
                SaaS implementations at{" "}
                <strong className="font-medium text-ink">Loyalty Juggernaut</strong>, and
                independently architecting AI-enabled B2B SaaS products across{" "}
                <strong className="font-medium text-ink">MyMark</strong> and{" "}
                <strong className="font-medium text-ink">Urbana</strong>.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.13}>
              <p className="mt-3 font-mono text-[11px] tracking-[0.04em] text-ink-muted">
                {SITE_CONFIG.secondaryPositioning}
              </p>
            </EditorialReveal>

            {/* Primary Action Controls */}
            <EditorialReveal delay={0.16}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/#work"
                  id="hero-explore-work"
                  className="inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-[13px] font-medium text-canvas transition-colors hover:bg-accent"
                >
                  <span>Explore Case Studies</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={SITE_CONFIG.resumePdfPath}
                  download
                  id="hero-download-resume"
                  className="inline-flex items-center gap-2 border border-ink/80 bg-surface px-5 py-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-recessed"
                >
                  <Download className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <Link
                  href="/#contact"
                  id="hero-contact-cta"
                  className="inline-flex items-center gap-1.5 border border-rule-strong bg-transparent px-4 py-3.5 text-[13px] font-medium text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact</span>
                </Link>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Custom Visual Signature */}
          <div className="lg:col-span-5">
            <EditorialReveal delay={0.18}>
              <ProductSystemSignature />
            </EditorialReveal>
          </div>
        </div>

        {/* Verified Proof Ledger (Realized vs Projected strictly demarcated) */}
        <EditorialReveal delay={0.22}>
          <div className="mt-14 border-y border-rule bg-surface/90">
            <div className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {VERIFIED_METRICS.map((item) => (
                <div key={item.label} className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`border px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.08em] uppercase ${getClassificationBadge(
                          item.classification
                        )}`}
                      >
                        {item.classification}
                      </span>
                    </div>
                    <div className="font-serif-editorial tabular-nums mt-3 text-3xl font-normal tracking-[-0.02em] text-ink sm:text-[2.1rem]">
                      {item.value}
                    </div>
                    <div className="mt-1.5 text-[13px] font-semibold text-ink">
                      {item.label}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {item.context}
                    </p>
                  </div>
                  <div className="mt-3 font-mono text-[10px] tracking-[0.06em] uppercase text-ink-muted">
                    {item.source}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
