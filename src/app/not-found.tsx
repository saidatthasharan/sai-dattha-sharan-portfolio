import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[720px] flex-col justify-center px-5 py-20 sm:px-8">
      <div className="font-mono text-xs tracking-[0.14em] uppercase text-accent">
        404 / Page Not Found
      </div>
      <h1 className="font-serif-editorial mt-4 text-4xl font-normal tracking-[-0.02em] text-ink">
        This page could not be located.
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
        The requested route does not exist on this portfolio. Return to the main executive
        profile or explore the five product case studies.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-medium text-canvas transition-colors hover:bg-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </div>
  );
}
