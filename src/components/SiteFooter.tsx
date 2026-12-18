import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { CASE_STUDIES, SITE_CONFIG } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-rule bg-recessed/70">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Identity Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center bg-ink font-mono text-[10px] font-medium tracking-[0.08em] text-canvas">
                {SITE_CONFIG.monogram}
              </span>
              <span className="text-xs font-semibold tracking-[0.08em] uppercase text-ink">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
              Founder-Operator, AI Product &amp; Transformation Leader, and Enterprise Technology Program Manager based in {SITE_CONFIG.location}.
            </p>
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-ink-muted">
              Integrity note: All career outcomes, product stages, and architectural boundaries published on this site reflect verified facts without fabricated metrics or testimonials.
            </p>
          </div>

          {/* Case Studies Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-ink-muted">
              Case Studies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CASE_STUDIES.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    prefetch={false}
                    className="text-ink-secondary transition-colors hover:text-accent"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-ink-muted">
              Direct Channels
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
                >
                  <span>{SITE_CONFIG.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
                >
                  <span>GitHub (@saidatthasharan)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urbanaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
                >
                  <span>Urbana (urbanatech.in)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={SITE_CONFIG.resumePdfPath}
                  download
                  className="inline-flex items-center gap-2 border border-rule-strong bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Executive Resume (PDF)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-rule pt-6 font-mono text-[11px] text-ink-muted sm:flex-row sm:items-center">
          <span>© 2026 {SITE_CONFIG.name}. All rights reserved.</span>
          <span>Hyderabad, India · Built with Next.js, TypeScript &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
