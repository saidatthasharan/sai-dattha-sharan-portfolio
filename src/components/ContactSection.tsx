"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState("Product / AI Leadership Role");
  const [message, setMessage] = useState("");
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setFormStatus(`Email: ${SITE_CONFIG.email}`);
    }
  };

  const buildFormattedBrief = () => {
    const sender = name.trim() || "Prospective Contact";
    const org = organization.trim() ? ` (${organization.trim()})` : "";
    const body = message.trim() || "I would like to connect regarding an opportunity.";
    return {
      subject: `[Portfolio Inquiry] ${topic} — ${sender}${org}`,
      body: `Hi Sai Dattha Sharan,\n\n${body}\n\nBest regards,\n${sender}${org}`,
    };
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFormStatus("Please enter your name and a brief message before opening email.");
      return;
    }
    const { subject, body } = buildFormattedBrief();
    const mailto = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setFormStatus(
      "Draft prepared for your default email client. You can also copy the structured note below."
    );
  };

  const handleCopyBrief = async () => {
    if (!name.trim() && !message.trim()) {
      setFormStatus("Add your name or note first to copy a formatted message.");
      return;
    }
    const { subject, body } = buildFormattedBrief();
    try {
      await navigator.clipboard.writeText(`To: ${SITE_CONFIG.email}\nSubject: ${subject}\n\n${body}`);
      setCopiedBrief(true);
      setFormStatus("Formatted inquiry copied to clipboard.");
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      setFormStatus(`Please email ${SITE_CONFIG.email} directly.`);
    }
  };

  return (
    <SectionFrame
      id="contact"
      index="08"
      label="Contact & Resume"
      title="Let's build products that matter."
      subtitle="Hyderabad, India · Open to relocation · Immediate joiner (subject to latest verified status)."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Channels & Resume Card */}
        <EditorialReveal className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between border border-rule bg-surface p-6 sm:p-7">
            <div>
              <div className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-accent">
                DIRECT CHANNELS
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Based in <strong className="font-medium text-ink">{SITE_CONFIG.location}</strong>{" "}
                and open to relocation. Reach out for Product Manager, AI Product, Technical
                Program Management, or Enterprise Transformation roles.
              </p>

              {/* Email Copy Box */}
              <div className="mt-6 border border-rule bg-canvas p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-ink-muted">
                    Direct Email
                  </span>
                  <button
                    type="button"
                    id="copy-email-btn"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 border border-rule-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-ink transition-colors hover:border-ink"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-2 block break-all font-mono text-xs font-medium text-ink hover:text-accent sm:text-[13px]"
                >
                  {SITE_CONFIG.email}
                </a>
                <div className="mt-2 border-t border-rule/80 pt-2 font-mono text-[11px] text-ink-secondary">
                  Phone:{" "}
                  <a href={`tel:${SITE_CONFIG.phone}`} className="text-ink hover:text-accent">
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              </div>

              {/* Verified Social Links */}
              <div className="mt-5 divide-y divide-rule border-y border-rule">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-linkedin-link"
                  className="flex items-center justify-between py-3.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <span>LinkedIn — /in/saidatthasharan</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-github-link"
                  className="flex items-center justify-between py-3.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <span>GitHub — @saidatthasharan</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.urbanaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-urbana-link"
                  className="flex items-center justify-between py-3.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <span>Urbana — urbanatech.in</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Resume Actions */}
            <div className="mt-7 space-y-2.5">
              <a
                href={SITE_CONFIG.resumePdfPath}
                download
                id="contact-download-resume"
                className="flex w-full items-center justify-center gap-2 bg-ink px-4 py-3 text-xs font-medium text-canvas transition-colors hover:bg-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Executive Resume (PDF)</span>
              </a>
              <Link
                href="/resume"
                id="contact-view-resume"
                className="flex w-full items-center justify-center gap-2 border border-rule-strong bg-canvas px-4 py-3 text-xs font-medium text-ink transition-colors hover:border-ink"
              >
                <FileText className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                <span>View Printable Web Resume</span>
              </Link>
            </div>
          </div>
        </EditorialReveal>

        {/* Zero-Backend Structured Inquiry Composer */}
        <EditorialReveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-rule bg-surface p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-4">
              <div>
                <div className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-ink-muted">
                  STRUCTURED INQUIRY COMPOSER
                </div>
                <h3 className="font-serif-editorial mt-1 text-2xl font-normal text-ink">
                  Send a direct note
                </h3>
              </div>
              <Mail className="h-5 w-5 text-ink-muted" aria-hidden="true" />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary"
                >
                  Your Name *
                </label>
                <input
                  id="inquiry-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full border border-rule-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-org"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary"
                >
                  Company / Role
                </label>
                <input
                  id="inquiry-org"
                  name="organization"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="VP Product · Acme"
                  className="mt-1.5 w-full border border-rule-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="inquiry-topic"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary"
              >
                Conversation Topic
              </label>
              <select
                id="inquiry-topic"
                name="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 w-full border border-rule-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              >
                <option value="Product / AI Leadership Role">
                  Product / AI Leadership Role
                </option>
                <option value="Enterprise Transformation Program">
                  Enterprise Transformation Program
                </option>
                <option value="MyMark or Urbana Collaboration">
                  MyMark or Urbana Collaboration
                </option>
                <option value="Advisory / Architecture Review">
                  Advisory / Architecture Review
                </option>
              </select>
            </div>

            <div className="mt-4">
              <label
                htmlFor="inquiry-message"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary"
              >
                Context &amp; Message *
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share brief context on the role, product problem, or initiative..."
                className="mt-1.5 w-full resize-y border border-rule-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
              />
            </div>

            {formStatus ? (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 border-l-2 border-accent bg-accent-soft/60 px-3.5 py-2.5 text-xs text-ink"
              >
                {formStatus}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                id="inquiry-submit-btn"
                className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-medium text-canvas transition-colors hover:bg-accent"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compose in Email Client</span>
              </button>

              <button
                type="button"
                id="inquiry-copy-btn"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-2 border border-rule-strong bg-canvas px-4 py-3 text-xs font-medium text-ink transition-colors hover:border-ink"
              >
                {copiedBrief ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Copied Brief</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Formatted Message</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 font-mono text-[10px] text-ink-muted">
              Privacy-first static form: opens your email app directly or copies locally without third-party form tracking.
            </p>
          </form>
        </EditorialReveal>
      </div>
    </SectionFrame>
  );
}
