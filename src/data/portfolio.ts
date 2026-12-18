export interface VerifiedMetric {
  value: string;
  label: string;
  context: string;
  source: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  domain: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ArchitectureNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  layer: "ingress" | "processing" | "governance" | "storage";
  details: string;
  controls: string[];
}

export interface ArchitectureBlueprint {
  id: string;
  projectSlug: string;
  name: string;
  tagline: string;
  statusLabel: string;
  repoUrl?: string;
  summary: string;
  nodes: ArchitectureNode[];
  guarantees: string[];
}

export interface CaseStudy {
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  stage: string;
  stageTone: "active" | "prelaunch" | "prototype" | "internal" | "staging";
  role: string;
  tagline: string;
  summary: string;
  problem: string;
  approach: string[];
  architectureSummary: string;
  verifiedArtifacts: string[];
  honestBoundaries: string[];
  stack: string[];
  links: {
    label: string;
    href: string;
    type: "github" | "live";
  }[];
  blueprintId?: string;
}

export interface CapabilityPillar {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export const SITE_CONFIG = {
  name: "Sai Dattha Sharan I S V",
  shortName: "Sai Dattha Sharan",
  monogram: "SDS",
  headlineRole:
    "Founder-Operator · AI Product & Transformation Leader · Enterprise Technology Program Manager",
  location: "Hyderabad, India",
  email: "sds.inaganti@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/saidatthasharan/",
  githubUrl: "https://github.com/saidatthasharan",
  urbanaUrl: "https://urbanatech.in",
  resumePdfPath: "/Sai-Dattha-Sharan-Resume.pdf",
  siteUrl: "https://saidatthasharan.netlify.app",
  availability: "Open to Senior Product Manager, AI Product Leadership & Transformation Roles",
};

export const VERIFIED_METRICS: VerifiedMetric[] = [
  {
    value: "6 Yrs",
    label: "Enterprise & Product Experience",
    context: "Enterprise engineering, OEM customer project management, AI SaaS, and independent product building.",
    source: "Bosch India · Loyalty Juggernaut · MyMark",
  },
  {
    value: "₹100–500 Cr",
    label: "3 Major OEM Accounts",
    context: "Managed three high-value OEM customer accounts end-to-end across engineering and delivery milestones.",
    source: "Bosch India",
  },
  {
    value: "45+",
    label: "Engineering Changes Delivered",
    context: "Translated complex enterprise customer requirements into shipped technical and operational changes.",
    source: "Bosch India",
  },
  {
    value: "€1.5M",
    label: "Realised Savings Contributed",
    context: "Delivered measurable cost and operational efficiency outcomes through customer program execution.",
    source: "Bosch India",
  },
];

export const OPERATING_PRINCIPLES = [
  {
    number: "01",
    title: "Diagnose the real operational bottleneck",
    body: "Start with customer workflows, commercial constraints, and edge cases before choosing technology or model architecture.",
  },
  {
    number: "02",
    title: "Convert ambiguity into crisp specifications",
    body: "Translate messy domain problems into structured PRDs, explicit entity data models, and unambiguous acceptance criteria.",
  },
  {
    number: "03",
    title: "Build verifiable vertical slices",
    body: "Ship working software early, compare variants empirically with A/B tests, and instrument usage with Mixpanel and PostHog.",
  },
  {
    number: "04",
    title: "Keep humans in control of AI actions",
    body: "Design tiered governance where AI extracts, correlates, and drafts with evidence—while humans approve consequential execution.",
  },
  {
    number: "05",
    title: "Treat security and release gates as product features",
    body: "Enforce tenant isolation, PII redaction, synthetic staging safety, and automated evaluation suites before production sign-off.",
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "mymark-founder",
    role: "Independent Founder & Product Builder",
    organization: "MyMark Product Ecosystem & Urbana",
    domain: "AI Products · Governance Platforms · Enterprise Operations",
    period: "Aug 2026 – Present",
    location: "Hyderabad, India",
    summary:
      "Architecting and building a portfolio of AI-native business technology and governance products end-to-end—owning customer discovery, PRDs, UX, full-stack software, AI governance frameworks, and infrastructure-as-code review packages.",
    highlights: [
      "Built the MyMark multi-module ecosystem covering post-interaction multilingual Conversation Intelligence (9 modules, 4-tier action governance), 6-agent Market Intelligence, lightweight AI CRM, and SMB ERP/HR operations.",
      "Defined Urbana ('the CIBIL score for society governance') with a 32-user-story PRD, 8 epics, and 12-entity data model, reviewed directly with 10 Residential Welfare Associations (RWAs) in Hyderabad.",
      "Built ProcureIQ in 24 hours for a PM hiring challenge and extended it into a deterministic procurement engine with 5-stage Hybrid RAG, SHA-256 decision fingerprinting, and 6 logical storage boundaries.",
      "Engineered RevPilot AI (RevOps IQ) with a 4-agent approval-gated workflow, 60-case evaluation suite, and AWS ap-south-1 + Cloudflare mTLS Terraform infrastructure review package.",
    ],
    tags: ["Claude API", "Gemini API", "Next.js", "TypeScript", "PostgreSQL", "Terraform", "AI Governance"],
  },
  {
    id: "loyalty-juggernaut",
    role: "Senior Product Specialist",
    organization: "Loyalty Juggernaut",
    domain: "Enterprise AI SaaS · Loyalty Technology (GRAVTY®)",
    period: "Prior Enterprise Tenure",
    location: "Hyderabad, India",
    summary:
      "Operated at the intersection of enterprise customer solutions and AI-powered SaaS product delivery on the GRAVTY® loyalty technology platform.",
    highlights: [
      "Worked across enterprise AI SaaS loyalty programs, translating complex commercial program structures into scalable platform configurations and product workflows.",
      "Partnered with enterprise clients and cross-functional engineering teams to bridge customer requirements, solution architecture, and product delivery.",
      "Strengthened product discovery, SaaS workflow modeling, and stakeholder alignment across enterprise deployments.",
    ],
    tags: ["GRAVTY® AI SaaS", "Enterprise Loyalty", "Customer Solutions", "Product Delivery", "SaaS"],
  },
  {
    id: "bosch-india",
    role: "Assistant Manager / Senior Engineer — Customer Project Management",
    organization: "Bosch India",
    domain: "Enterprise Engineering · Automotive OEM Programs",
    period: "Prior Enterprise Tenure · 5.5+ Yrs Combined Enterprise",
    location: "India",
    summary:
      "Led customer project management and technical change execution for major automotive OEM accounts, coordinating engineering, commercial, and manufacturing stakeholders under high-stakes enterprise standards.",
    highlights: [
      "Managed 3 major OEM customer accounts valued at ₹100–500 Cr each, aligning cross-functional engineering and delivery commitments.",
      "Delivered 45+ engineering changes end-to-end—converting customer requirements into validated, production-released modifications.",
      "Contributed to €1.5M in realised savings through structured project management, technical change execution, and disciplined program governance.",
    ],
    tags: ["OEM Account Management", "Engineering Change Management", "SAP ERP", "Program Governance", "Cross-Functional Leadership"],
  },
];

export const VERIFIED_ACHIEVEMENTS = [
  {
    metric: "€1.5M",
    title: "Realised Enterprise Savings",
    detail: "Contributed to €1.5M in realised savings at Bosch India through disciplined customer project management and engineering execution.",
    category: "Enterprise Impact",
  },
  {
    metric: "3 OEMs",
    title: "₹100–500 Cr Account Stewardship",
    detail: "Managed three high-value OEM accounts end-to-end at Bosch India, balancing technical rigor, timelines, and executive stakeholder alignment.",
    category: "Program Scale",
  },
  {
    metric: "45+ Changes",
    title: "Shipped Engineering Changes",
    detail: "Translated enterprise customer needs into more than 45 shipped engineering changes across cross-functional engineering teams.",
    category: "Delivery Rigor",
  },
  {
    metric: "10 RWAs",
    title: "Field Discovery & 32-Story PRD",
    detail: "Scoped Urbana with 32 user stories, 8 epics, and a 12-entity data model, validated through direct governance reviews with 10 RWAs in Hyderabad.",
    category: "Product Discovery",
  },
  {
    metric: "60 Cases",
    title: "AI Evaluation & IaC Governance",
    detail: "Designed RevPilot AI with a 60-case evaluation suite, 4 approval-gated agents, and enforced Terraform deployment gates prior to cloud provisioning.",
    category: "AI Quality & Safety",
  },
  {
    metric: "24 Hours",
    title: "Rapid 0-to-1 Product Execution",
    detail: "Built ProcureIQ's initial AI procurement quote-comparison prototype in 24 hours, then expanded it into a multi-phase RLS-isolated architecture.",
    category: "Builder Velocity",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "mymark",
    index: "01",
    name: "MyMark",
    subtitle: "Business Technology & AI SaaS Product Ecosystem",
    category: "Multi-Product AI SaaS Suite",
    stage: "Active Multi-Module Ecosystem",
    stageTone: "active",
    role: "Founder & Principal Product Architect",
    tagline:
      "An integrated suite of governance-first AI operational tools spanning post-interaction intelligence, market intelligence, lightweight CRM, and SMB operations.",
    summary:
      "MyMark is a cohesive product ecosystem built around a single architectural conviction: enterprise AI only earns trust when evidence is immutable, policies are explicitly versioned, and consequential write-backs require human approval.",
    problem:
      "Mid-market and enterprise teams frequently deploy isolated AI tools that hallucinate customer context, overwrite raw interaction records, ignore policy effective dates, or execute unapproved CRM/ERP actions—creating compliance exposure rather than operational leverage.",
    approach: [
      "Architected MyMark Conversation Intelligence as a downstream post-interaction layer—processing completed multilingual and code-mixed (Telugu-English, Hinglish) transcripts without overwriting original evidence.",
      "Built a 4-tier action governance model (Read-Only, Low-Risk, Approval-Required, Restricted) with mandatory human approval for Tier 3 CRM write-backs and hard-blocks on Tier 4 restricted actions.",
      "Designed MyMark Market Intelligence as a 6-agent industrial competitive intelligence engine benchmarked around Bosch Power Tools, combining World Bank Open Data, RSS/webhook monitoring, and strict separation of Observed Feedback vs. Inferred Conclusions.",
      "Paired both intelligence engines with MyMark CRM (lightweight AI-native CRM) and MyMark ERP Ops to form a unified, tenant-isolated operational backbone.",
    ],
    architectureSummary:
      "Multi-tenant Express + React/TypeScript services with dual Express/Netlify Functions parity, SHA-256 idempotent ingestion, PII redaction before LLM inference, XML-delimited prompt isolation, and explicit separation of active Sandbox connectors vs. Not Connected enterprise integrations.",
    verifiedArtifacts: [
      "MyMark Conversation Intelligence: 9 functional modules including split Original/Redacted/Normalized transcript viewer, policy conflict detection, and cohort-safe Customer Pulse suppression.",
      "MyMark Market Intelligence: 6 core modules with SQLite persistence, HMAC-SHA256 webhook verification, and Verified Fact / Estimate / Forecast / AI Interpretation labeling.",
      "MyMark CRM: Lightweight venture CRM operating system with structured customer and opportunity tracking.",
      "Automated Vitest test suites, TypeScript static checks, and Firebase security-rules linting.",
    ],
    honestBoundaries: [
      "Sandbox CRM and Sandbox ERP connectors are operational for verification; live enterprise connectors (MyMark ERP, RevOps, ProcureIQ, SalesOps IQ) are explicitly marked Not Connected.",
      "Multi-tenant Firestore rules are authored and tested locally on feature branches and intentionally held back from production deployment pending explicit release approval.",
      "No fabricated customer counts, ARR figures, or external customer testimonials are claimed.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Node.js / Express",
      "Gemini & Claude APIs",
      "SQLite / Firestore Rules",
      "HMAC-SHA256 Webhooks",
      "Vitest",
    ],
    links: [
      {
        label: "Conversation Intelligence Repo",
        href: "https://github.com/saidatthasharan/MyMark_SalesAgent_AI",
        type: "github",
      },
      {
        label: "Market Intelligence Repo",
        href: "https://github.com/saidatthasharan/MyMark_Market_Intelligence",
        type: "github",
      },
      {
        label: "MyMark CRM Repo",
        href: "https://github.com/saidatthasharan/MyMark_CRM",
        type: "github",
      },
    ],
    blueprintId: "mymark-ci",
  },
  {
    slug: "urbana",
    index: "02",
    name: "Urbana",
    subtitle: "Residential Society Governance Intelligence Platform",
    category: "Civic & PropTech Governance SaaS",
    stage: "Pre-Launch Site & Validated PRD",
    stageTone: "prelaunch",
    role: "Founder & Product Manager",
    tagline:
      "Positioned as 'the CIBIL score for society governance'—bringing transparent auditing, structured accountability, and standardized governance rankings to India's housing societies (RWAs).",
    summary:
      "Urbana addresses the structural opacity in how residential housing societies manage maintenance funds, vendor contracts, compliance filings, and resident grievances—translating fragmented RWA records into an auditable governance score.",
    problem:
      "Millions of urban residents in India rely on volunteer-run Residential Welfare Associations (RWAs) managing substantial budgets without standardized governance benchmarks, transparent audit trails, or objective comparisons for prospective buyers and tenants.",
    approach: [
      "Conducted direct ground-level discovery and governance framework reviews with 10 RWAs in Hyderabad to identify real committee workflows, friction points, and transparency gaps.",
      "Authored a comprehensive product specification covering 32 user stories across 8 functional epics and a normalized 12-entity relational data model.",
      "Designed multi-tenant product surfaces separating society administration, tenant-scoped governance environments, and resident-facing visibility screens.",
      "Launched the pre-launch web presence at urbanatech.in to test positioning and collect structured market feedback ahead of pilot onboarding.",
    ],
    architectureSummary:
      "Multi-tenant governance platform architecture structured across 12 core domain entities, isolating each housing society tenant while normalizing governance audit dimensions into comparable scoring criteria.",
    verifiedArtifacts: [
      "Complete Product Requirements Document (PRD): 32 user stories, 8 epics, and 12-entity data model.",
      "Field validation: Concept and governance model reviewed with 10 RWAs in Hyderabad.",
      "Multi-repository implementation workstreams spanning core platform, resident user screens, and isolated tenant demo environments.",
      "Live pre-launch site published at urbanatech.in.",
    ],
    honestBoundaries: [
      "Currently in pre-launch stage; no live paying society count, active resident metrics, or production SLA claims are stated.",
      "Core application repositories are maintained privately while pilot readiness and governance scoring standards are finalized.",
    ],
    stack: [
      "Product Discovery & PRD",
      "12-Entity Data Modeling",
      "Multi-Tenant Architecture",
      "React / TypeScript",
      "Mobile & Web Prototypes",
    ],
    links: [
      {
        label: "Visit urbanatech.in",
        href: "https://urbanatech.in",
        type: "live",
      },
    ],
    blueprintId: "urbana-gov",
  },
  {
    slug: "procureiq",
    index: "03",
    name: "ProcureIQ",
    subtitle: "AI-Assisted Procurement Intelligence & Quotation Comparison",
    category: "Enterprise Procurement AI",
    stage: "Working Prototype (Multi-Phase)",
    stageTone: "prototype",
    role: "Creator & Full-Stack Product Builder",
    tagline:
      "Originally built in 24 hours for a PM hiring challenge and extended into a deterministic procurement platform with hybrid RAG, UoM/FX normalization, and cryptographic decision fingerprinting.",
    summary:
      "ProcureIQ automates the most error-prone step in enterprise sourcing: normalizing inconsistent multi-format supplier quotes, applying mandatory compliance gates, simulating split/single award scenarios, and generating evidence-backed award recommendations.",
    problem:
      "Procurement teams compare vendor bids submitted across disparate PDFs, spreadsheets, currencies, and units of measure—leading to spreadsheet errors, non-comparable totals, missed quality/SLA gates, and weak audit trails during award approvals.",
    approach: [
      "Separated deterministic commercial math from LLM synthesis: unit-of-measure (UoM) and FX normalization, mandatory quality/SLA gates, and award allocations execute deterministically.",
      "Implemented SHA-256 v2 decision fingerprinting and sequential 3-stage approval reconciliation so every award recommendation is reproducible and tamper-evident.",
      "Built a 5-stage Hybrid RAG AI Intelligence Lab alongside a dedicated Procurement Sandbox that resets cleanly without contaminating operational procurement records.",
      "Designed 6 logical storage boundaries (B1–B6) backed by repository-decoupled adapters supporting both local ephemeral preview and Supabase PostgreSQL with Forced Row-Level Security (RLS).",
    ],
    architectureSummary:
      "React 19 + Tailwind CSS v4 SPA communicating with an Express API isolation layer, backed by a deterministic procurement engine, 5-stage Hybrid RAG service, and 6 logical storage boundaries (Operational Store B1, Immutable Document Vault B2, through Sandbox and Audit isolation).",
    verifiedArtifacts: [
      "Public GitHub repository with full architecture, API contract, database schema, security review, and phased readiness reports (Phases A–F3).",
      "Deterministic engine covering UoM/FX normalization, split/single award simulation, and SHA-256 v2 decision fingerprinting.",
      "Supabase SQL migrations (0001 & 0002) with Forced RLS by org_id and environment_scope separation.",
      "Automated backend test suite (Node test runner + TSX) and TypeScript static verification.",
    ],
    honestBoundaries: [
      "Explicitly classified as a working prototype: local/preview mode runs on an explicitly labeled in-memory adapter until Supabase PostgreSQL credentials and migrations are provisioned.",
      "No commercial procurement savings or live enterprise customer deployments are claimed.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Express",
      "PostgreSQL / Supabase RLS",
      "Gemini API",
      "5-Stage Hybrid RAG",
    ],
    links: [
      {
        label: "View ProcureIQ on GitHub",
        href: "https://github.com/saidatthasharan/ProcureIQ",
        type: "github",
      },
    ],
    blueprintId: "procureiq-engine",
  },
  {
    slug: "revops-iq",
    index: "04",
    name: "RevOps IQ (RevPilot AI)",
    subtitle: "AI Revenue Operations Intelligence & Cloud Infrastructure",
    category: "Agentic RevOps & Cloud IaC",
    stage: "Internal Demo & IaC Review Package",
    stageTone: "internal",
    role: "Product Architect & Infrastructure Designer",
    tagline:
      "A 4-agent revenue operations system that detects stalled deals, explains pipeline risk with evidence, drafts follow-ups, and executes strictly under manager approval—paired with AWS + Cloudflare mTLS Terraform IaC.",
    summary:
      "RevOps IQ (RevPilot AI) pairs human-gated agentic deal intelligence with production-disciplined cloud engineering, proving that AI workflow products can ship with rigorous evaluation suites and zero-trust infrastructure from day one.",
    problem:
      "Revenue teams struggle to catch silently stalling pipeline opportunities early—yet autonomous sales AI agents that email customers or mutate CRM records without verifiable evidence and manager approval introduce unacceptable brand and data-integrity risk.",
    approach: [
      "Designed a 4-agent architecture that surfaces stalled deals, constructs evidence-backed risk explanations, drafts contextual follow-ups, and blocks external action until a manager approves.",
      "Built a 60-case evaluation suite and complete audit trail to test agent accuracy, hallucination boundaries, and approval enforcement on synthetic datasets.",
      "Authored a comprehensive Terraform IaC review package targeting AWS ap-south-1 (Mumbai) with Cloudflare WAF + Authenticated Origin Pulls (mTLS), private ECS Fargate tasks, isolated RDS PostgreSQL 16, and KMS encryption.",
      "Encoded hard Terraform deployment gates that fail plans automatically if staging attempts non-synthetic data, demo mode leaks into production, or origin mTLS is disabled.",
    ],
    architectureSummary:
      "Cloudflare edge (DNS, WAF, rate limits, origin-pull mTLS) → AWS ALB (Cloudflare IP restriction + mTLS verify) → Private ECS Fargate (same-origin Express + React) → Isolated RDS PostgreSQL 16 (forced TLS + KMS), validated locally via mocked terraform test, Checkov, secret scans, and cost-model sync checks.",
    verifiedArtifacts: [
      "4-agent RevPilot AI application workflow with immutable audit trail and 60-case evaluation suite.",
      "Public Terraform IaC review package (RevOps_AI_Pilot) with Founder Decisions D1–D8, security review, ADR reconciliation, runbook, and line-by-line monthly cost model (scripts/cost_model.py).",
      "Automated local validation script (scripts/validate.sh) running terraform fmt/validate/test, Checkov, secret scanning, and mTLS functional verification.",
    ],
    honestBoundaries: [
      "Application runs as an internal demo strictly on synthetic data.",
      "Terraform infrastructure package is explicitly in review status (Task 03): nothing has been provisioned to AWS or Cloudflare, and production release gates remain enforced pending sign-off.",
    ],
    stack: [
      "Multi-Agent AI (4 Agents)",
      "60-Case Eval Suite",
      "Terraform (AWS ap-south-1)",
      "Cloudflare WAF & mTLS",
      "ECS Fargate & RDS PostgreSQL 16",
      "Checkov & Secret Scanning",
    ],
    links: [
      {
        label: "View Terraform IaC Repo",
        href: "https://github.com/saidatthasharan/RevOps_AI_Pilot",
        type: "github",
      },
    ],
    blueprintId: "revops-iac",
  },
  {
    slug: "mymark-erp-ops",
    index: "05",
    name: "MyMark ERP Ops",
    subtitle: "Enterprise Operations & Workforce Management Software",
    category: "SMB ERP & Workforce Operations",
    stage: "Staging Preview",
    stageTone: "staging",
    role: "Founder & Product Designer",
    tagline:
      "Low-cost ERP, operational tracking, and HR workforce management purpose-built for small businesses in India's tier-2 and tier-3 cities—designed from first principles for low-literacy accessibility.",
    summary:
      "MyMark ERP Ops brings structured workforce coordination, HR operations, and day-to-day business execution to underserved small enterprises where legacy ERPs like SAP or Dynamics are prohibitively expensive and cognitively overwhelming.",
    problem:
      "Small businesses in tier-2 and tier-3 Indian markets run critical workforce attendance, payroll inputs, and daily operational tracking on paper registers or ad-hoc chat threads because enterprise ERPs assume English fluency, desktop workflows, and dedicated IT administrators.",
    approach: [
      "Designed simplified, low-cognitive-load operational workflows tailored for low-literacy and mobile-first users rather than shrinking desktop ERP tables.",
      "Structured modular capabilities across MyMark ERP Ops, MyMark HR Ops, and Karya-HR to cover lightweight workforce records, operational workflows, and portal administration without enterprise bloat.",
      "Engineered for predictable, low operating overhead so software unit economics remain viable for tier-2/tier-3 SMBs.",
      "Applied lessons from enterprise SAP ERP and Microsoft Dynamics 365 exposure—keeping core operational discipline while stripping away bureaucratic complexity.",
    ],
    architectureSummary:
      "Modular web application suite separating the ERP operational portal and lightweight HR operations modules, optimized for low-bandwidth responsiveness, clear visual hierarchy, and straightforward role permissions.",
    verifiedArtifacts: [
      "Staging preview portal built across dedicated private repositories (mymark-showcase, MyMark-HR-Ops, Karya-HR).",
      "Focused workflow design prioritizing accessibility, simplicity, and low operating cost for tier-2/tier-3 SMB teams.",
    ],
    honestBoundaries: [
      "Currently in staging preview; repositories remain private and no live SMB adoption counts or revenue numbers are claimed.",
    ],
    stack: [
      "React / TypeScript",
      "Low-Literacy UX Design",
      "SMB Operations Modeling",
      "HR & Workforce Workflows",
      "Modular Web Portal",
    ],
    links: [],
  },
];

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: "mymark-ci",
    projectSlug: "mymark",
    name: "MyMark Conversation Intelligence",
    tagline: "Post-Interaction Multilingual Evidence & 4-Tier Action Governance",
    statusLabel: "MVP Vertical Slice · Sandbox Verified",
    repoUrl: "https://github.com/saidatthasharan/MyMark_SalesAgent_AI",
    summary:
      "Processes completed multilingual/code-mixed transcripts downstream of human or AI callers—preserving immutable original evidence while enforcing strict policy validity and human approval before CRM write-back.",
    nodes: [
      {
        id: "ingest",
        step: "01",
        title: "Idempotent Ingestion",
        subtitle: "HMAC-SHA256 & Firebase JWT",
        layer: "ingress",
        details:
          "Accepts webhook or manual transcripts with timing-safe HMAC-SHA256 verification, 5-minute timestamp replay protection, 100 KB payload limits, and SHA-256 deduplication keys.",
        controls: ["crypto.timingSafeEqual", "5-min replay window", "Tenant RBAC scoping"],
      },
      {
        id: "mmi",
        step: "02",
        title: "MMI v2 & PII Redaction",
        subtitle: "Original · Redacted · Normalized",
        layer: "processing",
        details:
          "Parses Telugu-English and Hinglish transcripts into three immutable tracks. Redacts OTPs, PINs, PAN, Aadhaar, and payment cards before any LLM call while preserving original evidence.",
        controls: ["Immutable originalText", "Pre-LLM PII redaction", "XML prompt-injection isolation"],
      },
      {
        id: "correlate",
        step: "03",
        title: "Verified-ID Correlation",
        subtitle: "Sandbox CRM / ERP Lookup",
        layer: "processing",
        details:
          "Matches records strictly via verified customerId, applicationId, phone, or email. Name-only matches are deterministically flagged as ambiguous_needs_review rather than guessed.",
        controls: ["Strict verified-ID match", "Ambiguity triage flag", "Explicit isSandbox boundary"],
      },
      {
        id: "policy",
        step: "04",
        title: "Approved Policy Engine",
        subtitle: "Effective-Date Enforcement",
        layer: "governance",
        details:
          "Retrieves only policies where approvalStatus === 'approved' and effectiveDate <= now <= expiryDate, skipping drafts/expired docs and surfacing policy conflicts automatically.",
        controls: ["Draft & expiry exclusion", "Conflict detection", "Citation verification gate"],
      },
      {
        id: "actions",
        step: "05",
        title: "4-Tier Action Governance",
        subtitle: "Human Approval & Audit Ledger",
        layer: "governance",
        details:
          "Routes 7-layer structured findings to department queues. Tier 3 CRM write-backs require explicit human approval; Tier 4 Restricted actions (e.g., billing refunds) are hard-blocked.",
        controls: ["Tier 3 human approval gate", "Tier 4 hard-block guard", "Append-only execution ledger"],
      },
      {
        id: "pulse",
        step: "06",
        title: "Cohort-Safe Customer Pulse",
        subtitle: "Threshold Suppression & QA",
        layer: "storage",
        details:
          "Aggregates tenant-scoped insights with sample sizes, denominators, minimum cohort suppression to prevent re-identification, and separate automated vs. human QA benchmarks.",
        controls: ["Minimum cohort threshold", "Multi-tenant isolation", "Explicit coverage limitations"],
      },
    ],
    guarantees: [
      "Original interaction transcript is never overwritten by normalization or redaction",
      "Live enterprise connectors remain explicitly labeled Not Connected until authenticated",
      "Express and Netlify Functions share identical security-enforced dispatchers",
    ],
  },
  {
    id: "procureiq-engine",
    projectSlug: "procureiq",
    name: "ProcureIQ Platform",
    tagline: "Deterministic Bid Engine + 5-Stage Hybrid RAG + Forced RLS Boundaries",
    statusLabel: "Working Prototype · Multi-Phase",
    repoUrl: "https://github.com/saidatthasharan/ProcureIQ",
    summary:
      "Decouples deterministic commercial normalization and cryptographic award fingerprinting from AI document extraction, enforcing hard separation between operational procurement data and sandbox simulations.",
    nodes: [
      {
        id: "spa",
        step: "01",
        title: "React 19 Procurement SPA",
        subtitle: "Workspace · Sandbox · AI Lab",
        layer: "ingress",
        details:
          "Three cleanly demarcated user surfaces: Operational Procurement Workspace, isolated Procurement Sandbox for what-if testing, and the AI Intelligence Lab.",
        controls: ["Tailwind CSS v4 UI", "Explicit sandbox indicators", "Side-by-side bid matrix"],
      },
      {
        id: "express",
        step: "02",
        title: "Express Isolation Layer",
        subtitle: "Identity & Security Headers",
        layer: "ingress",
        details:
          "Enforces X-Content-Type-Options, X-Frame-Options, Referrer-Policy, request identity isolation middleware, and structured JSON validation boundaries.",
        controls: ["isolationMiddleware.ts", "Structured JSON error boundary", "Environment-scope headers"],
      },
      {
        id: "rag",
        step: "03",
        title: "5-Stage Hybrid RAG Engine",
        subtitle: "Multi-Format Quote Extraction",
        layer: "processing",
        details:
          "Extracts supplier quotations and exception flags across disparate vendor documents while linking every AI-derived observation back to source document hashes.",
        controls: ["SHA-256 document hashing", "Extraction exception queue", "Vendor clarification loop"],
      },
      {
        id: "deterministic",
        step: "04",
        title: "Deterministic Bid Engine",
        subtitle: "UoM/FX · SLA Gates · SHA-256 v2",
        layer: "governance",
        details:
          "Runs reproducible unit-of-measure and FX conversions, enforces mandatory quality/SLA gates, simulates single/split award splits, and stamps SHA-256 v2 decision fingerprints.",
        controls: ["Zero LLM arithmetic", "SHA-256 v2 fingerprinting", "3-stage approval reconciliation"],
      },
      {
        id: "boundaries",
        step: "05",
        title: "6 Storage Boundaries (B1–B6)",
        subtitle: "Repository-Decoupled Adapters",
        layer: "storage",
        details:
          "Segregates Operational Store (B1), Immutable Document Vault (B2), and Sandbox/Audit layers behind repository interfaces so sandbox resets never pollute operational tables.",
        controls: ["Supabase Forced RLS (org_id)", "environment_scope isolation", "Explicit preview vs. DB mode"],
      },
    ],
    guarantees: [
      "Deterministic commercial math eliminates LLM calculation drift on vendor bids",
      "Forced Row-Level Security (RLS) isolates tenants and prevents sandbox-to-operational bleed",
      "Every supplier document version is hashed with SHA-256 inside tenant-prefixed vault paths",
    ],
  },
  {
    id: "revops-iac",
    projectSlug: "revops-iq",
    name: "RevOps IQ (RevPilot AI) Cloud IaC",
    tagline: "Zero-Trust Cloudflare mTLS + AWS ap-south-1 Terraform Architecture",
    statusLabel: "IaC Review Package · Nothing Provisioned",
    repoUrl: "https://github.com/saidatthasharan/RevOps_AI_Pilot",
    summary:
      "Production-grade Terraform topology for a 4-agent approval-gated RevOps platform, combining mutual TLS origin authentication, private compute/database subnets, and compile-time Terraform deployment gates.",
    nodes: [
      {
        id: "cf",
        step: "01",
        title: "Cloudflare Edge & WAF",
        subtitle: "DNS · Rate Limits · Origin mTLS",
        layer: "ingress",
        details:
          "Proxies browser and Atlassian Jira OAuth/webhook traffic, enforces WAF and rate limits, caches only /assets/*, and presents RevPilot's Authenticated Origin Pull client certificate.",
        controls: ["Full (Strict) TLS", "Per-hostname AOP client cert", "Static asset-only caching"],
      },
      {
        id: "alb",
        step: "02",
        title: "AWS ALB (:443 mTLS)",
        subtitle: "Cloudflare IPs & Host Verification",
        layer: "ingress",
        details:
          "Public subnet Application Load Balancer restricted exclusively to Cloudflare IP ranges, verifying client mTLS certificates and returning 404 for any unapproved Host header.",
        controls: ["TLS 1.2/1.3 + mTLS verify", "Cloudflare SG allowlist", "Strict Host-header routing"],
      },
      {
        id: "ecs",
        step: "03",
        title: "Private ECS Fargate",
        subtitle: "4-Agent Express API + React App",
        layer: "processing",
        details:
          "Runs same-origin Node/Express API and React bundle in private subnets with zero public IPs, immutable Git-SHA ECR images, Secrets Manager injection, and outbound NAT for Gemini/Clerk/Atlassian.",
        controls: ["No public IPs", "Immutable Git-SHA images", "60-case eval & approval gates"],
      },
      {
        id: "rds",
        step: "04",
        title: "Isolated RDS PostgreSQL 16",
        subtitle: "Private DB Subnets + KMS",
        layer: "storage",
        details:
          "Encrypted PostgreSQL 16 in database subnets with no internet route, forced TLS on port 5432, dedicated per-environment KMS keys, automated backups, and one-off migration tasks.",
        controls: ["No internet route", "Forced TLS 5432", "Environment-scoped KMS keys"],
      },
      {
        id: "gates",
        step: "05",
        title: "Terraform Deployment Gates",
        subtitle: "Pre-Provisioning Safety Checks",
        layer: "governance",
        details:
          "terraform_data.deployment_gates blocks plan execution if staging uses non-synthetic data, demo mode is enabled in production, or origin mTLS / release gates are unconfirmed.",
        controls: ["Synthetic staging enforcement", "Checkov + secret scan", "Cost-model sync verification"],
      },
    ],
    guarantees: [
      "Staging and Production run identical Terraform module code enforced by scripts/check_consistency.py",
      "Origin mTLS prevents direct ALB bypass even if the load balancer DNS name is discovered",
      "Zero cloud resources provisioned prior to formal founder sign-off on decisions D1–D8",
    ],
  },
  {
    id: "urbana-gov",
    projectSlug: "urbana",
    name: "Urbana Society Governance Model",
    tagline: "Multi-Tenant RWA Auditing, 12-Entity Schema & Governance Scoring",
    statusLabel: "Pre-Launch · Validated with 10 RWAs",
    repoUrl: "https://urbanatech.in",
    summary:
      "Structured multi-tenant product architecture designed from a 32-user-story PRD and 8 epics to standardize residential society transparency, compliance tracking, and governance scoring.",
    nodes: [
      {
        id: "surfaces",
        step: "01",
        title: "Role-Scoped Surfaces",
        subtitle: "Committee Portal & Resident App",
        layer: "ingress",
        details:
          "Separates RWA management workflows (minutes, vendor logs, budgets, compliance) from resident visibility screens so transparency does not add friction to committee volunteers.",
        controls: ["Committee vs. Resident RBAC", "Mobile-accessible resident view", "Tenant-isolated portal"],
      },
      {
        id: "schema",
        step: "02",
        title: "12-Entity Governance Model",
        subtitle: "8 Epics · 32 User Stories",
        layer: "processing",
        details:
          "Normalized relational domain covering societies, committees, finances, vendor contracts, maintenance audits, grievance SLAs, and compliance milestones.",
        controls: ["12 normalized entities", "8 functional epics", "32 traceable user stories"],
      },
      {
        id: "scoring",
        step: "03",
        title: "Audit & Governance Index",
        subtitle: "Standardized Society Ranking",
        layer: "governance",
        details:
          "Translates verified governance artifacts into structured, explainable criteria—giving residents, committees, and homebuyers an objective governance benchmark.",
        controls: ["Evidence-backed scoring criteria", "Field-reviewed with 10 RWAs", "Explainable factor breakdown"],
      },
      {
        id: "tenant",
        step: "04",
        title: "Isolated Society Tenants",
        subtitle: "Multi-Society Environment Separation",
        layer: "storage",
        details:
          "Ensures each housing society's financial and grievance records remain strictly tenant-scoped while anonymized benchmark norms inform comparative scoring.",
        controls: ["Strict society tenant boundary", "Dedicated demo tenant sandbox", "Audit log readiness"],
      },
    ],
    guarantees: [
      "Grounded in direct discovery reviews with 10 Hyderabad Residential Welfare Associations",
      "Every screen traces back to one of 8 defined epics and 32 user stories",
      "Separates private society operational records from public-facing governance benchmarks",
    ],
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    index: "01",
    title: "Product Strategy & Discovery",
    description:
      "End-to-end product leadership from field discovery and commercial scoping through structured PRDs, experimentation, and behavioral telemetry.",
    items: [
      "Customer Discovery & Problem Framing",
      "PRDs, Epics, User Stories & Data Modeling",
      "A/B Testing & Multi-Variant Releases",
      "Product Analytics (Mixpanel & PostHog)",
      "UX Prototyping & Design Systems (Figma)",
      "Zero-to-One Product Positioning",
    ],
  },
  {
    index: "02",
    title: "AI Product & Agentic Governance",
    description:
      "Hands-on execution of LLM and multi-agent workflows engineered for enterprise reliability, explainability, and human-in-the-loop safety.",
    items: [
      "Claude API, Claude Code & Gemini API",
      "Multi-Agent Orchestration & Hybrid RAG",
      "Tiered Human-in-the-Loop Action Governance",
      "PII Redaction & Prompt-Injection Isolation",
      "Structured AI Evaluation Suites (60+ Cases)",
      "Multilingual / Code-Mixed Transcript Intelligence",
    ],
  },
  {
    index: "03",
    title: "Enterprise Transformation & Programs",
    description:
      "Proven stewardship of high-value enterprise OEM accounts, cross-functional engineering delivery, and SaaS operational modernization.",
    items: [
      "Enterprise OEM Account Management (₹100–500 Cr)",
      "Engineering Change Management (45+ Shipped)",
      "Enterprise AI SaaS & Loyalty (GRAVTY®)",
      "SAP ERP & Microsoft Dynamics 365",
      "Executive Reporting & Power BI",
      "Cross-Functional Delivery & Jira Governance",
    ],
  },
  {
    index: "04",
    title: "Full-Stack & Cloud Architecture",
    description:
      "Direct technical fluency across modern web stacks, relational isolation, and infrastructure-as-code review standards.",
    items: [
      "Next.js, React 19, TypeScript & Node.js",
      "PostgreSQL & Supabase Forced RLS",
      "AWS Cloud (ECS Fargate, RDS, ALB, KMS)",
      "Terraform IaC & Deployment Gate Design",
      "Cloudflare WAF & Authenticated Origin Pulls (mTLS)",
      "Cursor, Replit & Automated CI Validation",
    ],
  },
];
