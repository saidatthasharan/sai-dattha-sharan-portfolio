import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download, FileText } from "lucide-react";
import { SITE_CONFIG, VERIFIED_METRICS } from "@/data/portfolio";
import { EditorialReveal } from "./MotionPrimitives";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="surface-paper relative overflow-hidden pb-16 pt-12 sm:pt-16 md:pb-24 lg:pt-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Bar */}
        <EditorialReveal y={8}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-muted">
            <span>{SITE_CONFIG.headlineRole}</span>
            <span className="text-ink-secondary">{SITE_CONFIG.location}</span>
          </div>
        </EditorialReveal>

        {/* Main Editorial Split */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <EditorialReveal delay={0.05}>
              <h1
                id="hero-heading"
                className="font-serif-editorial text-[2.65rem] leading-[1.06] font-normal tracking-[-0.025em] text-ink sm:text-[3.5rem] lg:text-[4.35rem]"
              >
                Turning enterprise complexity into{" "}
                <span className="italic text-accent">shipped AI products</span>.
              </h1>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <p className="mt-7 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-[1.1rem]">
                I am <strong className="font-semibold text-ink">{SITE_CONFIG.name}</strong>—a
                product builder and enterprise program leader with 6 years across{" "}
                <strong className="font-medium text-ink">Bosch India</strong> (OEM customer project
                management),{" "}
                <strong className="font-medium text-ink">Loyalty Juggernaut</strong> (GRAVTY® AI
                SaaS), and independent founder-led builds across the{" "}
                <strong className="font-medium text-ink">MyMark</strong> and{" "}
                <strong className="font-medium text-ink">Urbana</strong> ecosystems.
              </p>
            </EditorialReveal>

            {/* Action Controls */}
            <EditorialReveal delay={0.15}>
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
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
                  <span>Download Resume (PDF)</span>
                </a>

                <Link
                  href="/resume"
                  id="hero-view-resume"
                  className="inline-flex items-center gap-1.5 border border-rule-strong bg-transparent px-4 py-3.5 text-[13px] font-medium text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Executive Sheet</span>
                </Link>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Executive Dossier Block */}
          <div className="lg:col-span-4">
            <EditorialReveal delay={0.18}>
              <aside
                aria-label="Executive dossier summary"
                className="border border-rule bg-surface p-6"
              >
                <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                  <span>EXECUTIVE DOSSIER</span>
                  <span className="text-accent">VERIFIED PROFILE</span>
                </div>

                <dl className="mt-4 space-y-3.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-rule/70 pb-3">
                    <dt className="shrink-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      Current
                    </dt>
                    <dd className="text-right font-medium text-ink">
                      Founder, MyMark &amp; Urbana
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-rule/70 pb-3">
                    <dt className="shrink-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      Prior
                    </dt>
                    <dd className="text-right font-medium text-ink">
                      Bosch India · Loyalty Juggernaut
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-rule/70 pb-3">
                    <dt className="shrink-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      Craft
                    </dt>
                    <dd className="text-right font-medium text-ink">
                      PRDs · Agentic AI · Governance
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="shrink-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      Mandate
                    </dt>
                    <dd className="text-right text-xs leading-snug text-ink-secondary">
                      Senior PM · AI Product · Transformation
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center gap-4 border-t border-rule pt-4 text-xs font-medium">
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="hero-linkedin-link"
                    className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true" className="text-rule-strong">
                    /
                  </span>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="hero-github-link"
                    className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true" className="text-rule-strong">
                    /
                  </span>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    id="hero-email-link"
                    className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
                  >
                    <span>Email</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </aside>
            </EditorialReveal>
          </div>
        </div>

        {/* Verified Proof Ledger */}
        <EditorialReveal delay={0.22}>
          <div className="mt-14 border-y border-rule bg-surface/80">
            <div className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {VERIFIED_METRICS.map((item) => (
                <div key={item.label} className="p-6">
                  <div className="font-serif-editorial tabular-nums text-3xl font-normal tracking-[-0.02em] text-ink sm:text-[2.15rem]">
                    {item.value}
                  </div>
                  <div className="mt-2 text-[13px] font-semibold text-ink">
                    {item.label}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {item.context}
                  </p>
                  <div className="mt-3 font-mono text-[10px] tracking-[0.08em] uppercase text-ink-muted">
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
