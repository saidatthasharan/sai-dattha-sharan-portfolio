export interface VerifiedMetric {
  value: string;
  label: string;
  classification: "Realized" | "Projected" | "Verified";
  context: string;
  source: string;
}

export interface CareerProgressionStep {
  title: string;
  date: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  domain: string;
  period: string;
  location: string;
  progression?: CareerProgressionStep[];
  summary: string;
  highlights: string[];
  honestyNote?: string;
  caseStudySlug?: string;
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

export interface ProductPersona {
  role: string;
  pain: string;
  outcome: string;
}

export interface ProductTradeoff {
  decision: string;
  rationale: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  group: "independent" | "enterprise";
  stage: string;
  stageTone: "active" | "prelaunch" | "prototype" | "internal" | "staging" | "concept" | "enterprise";
  role: string;
  period: string;
  vision: string;
  tagline: string;
  summary: string;
  problem: string;
  targetAudience: string;
  personas: ProductPersona[];
  discovery: string;
  requirementsSummary: string;
  designPhilosophy: string;
  workflows: string[];
  approach: string[];
  architectureSummary: string;
  tradeoffs: ProductTradeoff[];
  roadmap: string[];
  verifiedArtifacts: string[];
  honestBoundaries: string[];
  stack: string[];
  demoStatus: string;
  links: {
    label: string;
    href: string;
    type: "github" | "live";
  }[];
  blueprintId?: string;
  specialVisual?: "urbana-scoring" | "procureiq-matrix" | "bosch-lifecycle" | "mymark-ecosystem";
}

export interface SkillCategory {
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  field: string;
  note: string;
}

export interface RecognitionItem {
  year: string;
  title: string;
  issuer: string;
  detail: string;
}

export interface HiringLens {
  id: string;
  audience: string;
  shortLabel: string;
  headline: string;
  summary: string;
  evidence: {
    signal: string;
    proof: string;
    href: string;
  }[];
}

export interface EcosystemNode {
  id: string;
  slug: string;
  name: string;
  category: string;
  stage: string;
  summary: string;
  capability: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "Sai Dattha Sharan I S V",
  shortName: "Sai Dattha Sharan",
  monogram: "SDS",
  primaryPositioning: "Product Manager · AI Product Builder · B2B SaaS & Enterprise",
  secondaryPositioning:
    "Founder-Operator · Technical Program Management · Enterprise Product Transformation",
  location: "Hyderabad, India",
  availability: "Open to relocation · Immediate joiner (subject to latest verified status)",
  email: "sds.inaganti@gmail.com",
  phone: "+91-7680010672",
  linkedinUrl: "https://www.linkedin.com/in/saidatthasharan/",
  githubUrl: "https://github.com/saidatthasharan",
  urbanaUrl: "https://urbanatech.in",
  resumePdfPath: "/Sai-Dattha-Sharan-Resume.pdf",
  siteUrl: "https://saidatthasharan.netlify.app",
};

export const VERIFIED_METRICS: VerifiedMetric[] = [
  {
    value: "€1.5M",
    label: "Realized Cost Savings",
    classification: "Realized",
    context: "Delivered realized savings for Bosch India on an OEM customer account through change execution.",
    source: "Bosch India · Jun 2021 – May 2026",
  },
  {
    value: "~€10M",
    label: "Projected Platform Savings",
    classification: "Projected",
    context: "CCB-approved common base-software platform proposal across CEV & OHW engine programs.",
    source: "Bosch India · CCB Approved Proposal",
  },
  {
    value: "45+ / 100%",
    label: "CCB Changes & On-Time Releases",
    classification: "Verified",
    context: "45+ customer-driven engineering changes across 3 OEM accounts (₹100–500 Cr each); 100% on-time high-impact releases.",
    source: "Bosch India · 95% Traceability",
  },
  {
    value: "4 Weeks",
    label: "Zero-Stoppage Supplier Recovery",
    classification: "Verified",
    context: "Qualified a replacement fuel-pump casting supplier within 4 weeks of insolvency with zero line stoppage.",
    source: "Bosch India · Supply Continuity",
  },
];

export const OPERATING_PRINCIPLES = [
  {
    number: "01",
    title: "Diagnose the operational bottleneck first",
    body: "Ground every initiative in real commercial constraints, stakeholder friction, and failure modes before picking tools or models.",
  },
  {
    number: "02",
    title: "Convert ambiguity into verifiable specifications",
    body: "Translate messy business workflows into crisp PRDs, entity data models, user stories, and 95%+ traceable acceptance criteria.",
  },
  {
    number: "03",
    title: "Build small, empirically tested slices",
    body: "Ship working prototypes early, run structured experiments, and instrument behavior with Mixpanel, Power BI, and automated test suites.",
  },
  {
    number: "04",
    title: "Keep humans in control of consequential AI actions",
    body: "Use deterministic logic for math and compliance gates, let AI extract and draft with citations, and enforce human approval before external writes.",
  },
  {
    number: "05",
    title: "Treat governance, security, and release readiness as features",
    body: "Design tenant isolation, Forced RLS, CCB-style change discipline, and synthetic staging gates from day one—never as afterthoughts.",
  },
];

export const HIRING_LENSES: HiringLens[] = [
  {
    id: "pm",
    audience: "Product Management Leaders",
    shortLabel: "Product Management",
    headline: "Discovery discipline paired with full-lifecycle product ownership.",
    summary:
      "Demonstrated ability to conduct field discovery, author structured PRDs and relational schemas, prioritize across competing constraints, and ship measurable customer outcomes.",
    evidence: [
      {
        signal: "Field Discovery → Structured PRD",
        proof: "Scoped Urbana with 32 user stories, 8 epics, and a 12-entity data model; validated governance framework with 10 Hyderabad RWAs.",
        href: "/work/urbana",
      },
      {
        signal: "95% Requirement Traceability",
        proof: "Maintained 95% requirement traceability across 45+ customer-driven engineering changes at Bosch India.",
        href: "/work/bosch-india",
      },
      {
        signal: "0-to-1 Multi-Vertical Scoping",
        proof: "Defined 10 product blueprint documents for MyMark AI LMS and accessible SMB workflows for MyMark ERP Ops.",
        href: "/work/ai-lms",
      },
    ],
  },
  {
    id: "tpm",
    audience: "Technical Program Management Leaders",
    shortLabel: "Technical Program Mgmt",
    headline: "High-stakes cross-functional execution under strict change governance.",
    summary:
      "Proven stewardship of multi-hundred-crore OEM programs, hardware/software dependency coordination, Change Control Board governance, and crisis supplier continuity.",
    evidence: [
      {
        signal: "₹100–500 Cr Account Stewardship",
        proof: "Managed 3 major OEM accounts at Bosch India, leading 8–10 SMEs with ~30% faster delivery predictability and change turnaround.",
        href: "/work/bosch-india",
      },
      {
        signal: "Zero-Stoppage Insolvency Recovery",
        proof: "Qualified a replacement fuel-pump casting supplier in 4 weeks and planned semiconductor stock 3–6 months ahead.",
        href: "/work/bosch-india",
      },
      {
        signal: "Release Gates & Infrastructure Discipline",
        proof: "Designed Terraform deployment gates in RevPilot AI blocking production runs without mTLS, synthetic staging isolation, and sign-off.",
        href: "/work/revops-iq",
      },
    ],
  },
  {
    id: "ai",
    audience: "AI Product & Engineering Teams",
    shortLabel: "AI Product Teams",
    headline: "Hands-on AI systems fluency with deterministic guardrails and evaluations.",
    summary:
      "Builds end-to-end with Claude API, Gemini API, RAG pipelines, and PostgreSQL—pairing agentic workflows with human approval gates and automated evaluation suites.",
    evidence: [
      {
        signal: "Deterministic + 5-Stage Hybrid RAG",
        proof: "ProcureIQ separates deterministic UoM/FX bid math and SHA-256 v2 fingerprinting from LLM extraction; 57/57 mocked tests passing across 26 RLS tables.",
        href: "/work/procureiq",
      },
      {
        signal: "4-Tier Action Governance & Evals",
        proof: "Built 4-tier approval-gated workflows in MyMark Conversation Intelligence and a 60-case evaluation suite across 4 agents in RevPilot AI.",
        href: "/work/mymark",
      },
      {
        signal: "API & Integration Verification",
        proof: "Verified enterprise SaaS integration payloads via Postman on Loyalty Juggernaut's GRAVTY® platform and HMAC-SHA256 webhooks in MyMark.",
        href: "/#experience",
      },
    ],
  },
  {
    id: "exec",
    audience: "Founders & Enterprise Executives",
    shortLabel: "Founders & Executives",
    headline: "Commercial judgment, platform reuse thinking, and relentless ownership.",
    summary:
      "Thinks in unit economics, platform leverage, and executive clarity—combining enterprise cost-transformation impact with founder-speed zero-to-one execution.",
    evidence: [
      {
        signal: "€1.5M Realized + ~€10M Platform Reuse",
        proof: "Delivered €1.5M realized savings and won CCB approval for a common CEV/OHW base-software platform (~€10M projected lifetime savings).",
        href: "/work/bosch-india",
      },
      {
        signal: "Cohesive Ecosystem Architecture",
        proof: "Structured MyMark as an integrated portfolio spanning SMB ERP, procurement AI, RevOps, society governance, and EdTech rather than one-off demos.",
        href: "/work/mymark",
      },
      {
        signal: "Radical Stage Honesty",
        proof: "Explicitly distinguishes realized vs. projected savings, sandbox vs. live connectors, and prototype vs. production readiness across every project.",
        href: "/work/revops-iq",
      },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "mymark-founder",
    role: "Founder & Product Manager",
    organization: "Independent AI Products — MyMark Ecosystem & Urbana",
    domain: "AI SaaS · Governance Intelligence · Enterprise Operations",
    period: "Aug 2026 – Present",
    location: "Hyderabad, India",
    summary:
      "Independently defining, architecting, and building a portfolio of AI-enabled B2B SaaS and civic governance products—owning customer discovery, PRDs, UX, full-stack TypeScript/PostgreSQL builds, AI governance, and cloud IaC review packages.",
    highlights: [
      "Urbana / SocietyIQ (urbanatech.in): Defined 'the CIBIL score for society governance' with 5 pillars, 12 factors, A–F grading concept, 32 user stories, 8 epics, and 12-entity schema; reviewed directly with 10 Hyderabad RWAs.",
      "ProcureIQ: Built working AI quote-comparison prototype in ~24 hours for a procurement-AI hiring challenge (+ Loom walkthrough), then extended it into 58 automated tests (57 passing, 1 opt-in live Nhost skip), 26 RLS tables, and 5-stage Hybrid RAG.",
      "MyMark Business Ecosystem: Built 9-module post-interaction multilingual Conversation Intelligence (4-tier action governance), 6-agent Market Intelligence, lightweight CRM, MyMark ERP Ops staging preview, RevPilot AI (4 agents, 60-case eval, AWS mTLS IaC), and 10 blueprint docs for MyMark AI LMS.",
    ],
    caseStudySlug: "mymark",
    tags: ["Claude API", "Claude Code", "Next.js", "PostgreSQL", "Supabase", "AWS", "Terraform", "Mixpanel"],
  },
  {
    id: "loyalty-juggernaut",
    role: "Senior Product Specialist",
    organization: "Loyalty Juggernaut",
    domain: "GRAVTY® — AI-Powered Enterprise Loyalty SaaS",
    period: "May 2026 – Aug 2026",
    location: "Hyderabad, India",
    summary:
      "Focused on enterprise loyalty SaaS capabilities, API integration verification, and client solutioning on the GRAVTY® platform.",
    highlights: [
      "Studied GRAVTY® enterprise loyalty platform capabilities and API documentation to bridge client business requirements with platform integration mechanics.",
      "Tested, pushed, and verified enterprise API integration payloads using Postman.",
      "Proposed Loyalty-as-a-Service implementation concepts and supported enterprise client integration understanding.",
      "Assigned to support onboarding for an enterprise client in Vietnam.",
    ],
    honestyNote:
      "Role focus was product specialization, API payload verification, and onboarding support during a 3-month tenure—not platform architecture ownership.",
    tags: ["GRAVTY® AI SaaS", "API Documentation", "Postman", "Loyalty-as-a-Service", "Client Onboarding"],
  },
  {
    id: "bosch-india",
    role: "Assistant Manager — Customer Project Management",
    organization: "Bosch India",
    domain: "Automotive Powertrain · Fuel Injection Equipment, ECUs & Sensors",
    period: "Jun 2021 – May 2026",
    location: "Bengaluru, India",
    progression: [
      { title: "Program Management Executive", date: "Jun 2021" },
      { title: "Senior Engineer", date: "Sep 2022" },
      { title: "Assistant Manager", date: "Jan 2025" },
    ],
    summary:
      "Led enterprise customer project management, engineering change governance, and hardware/software delivery across three major automotive OEM accounts—earning two promotions and six management recognitions.",
    highlights: [
      "Managed 3 major OEM accounts (~₹100–500 Cr annual revenue each), leading 8–10 cross-functional SMEs across feasibility, commercial inputs, engineering delivery, and SLA governance.",
      "Drove 45+ customer-driven engineering changes through the Change Control Board (CCB), achieving 95% requirement traceability, ~30% improvement in delivery predictability and change turnaround, and 100% on-time high-impact releases.",
      "Delivered €1.5M in realized cost savings for Bosch on one OEM account; proposed a CCB-approved common base-software platform across CEV and OHW engines with ~€10M in projected lifetime savings.",
      "Qualified a replacement fuel-pump casting supplier within 4 weeks of supplier insolvency with zero production-line stoppage; navigated semiconductor shortages via alternate supplier onboarding and 3–6 month advance stock planning.",
      "Promoted twice; Certified Change Manager L1; 6 recognitions including Dronacharya (2023), Peer Leader (2024), and Target Achiever (2025).",
    ],
    caseStudySlug: "bosch-india",
    tags: ["OEM Accounts", "Change Control Board", "PLM", "Power BI", "SAP", "Agile & Waterfall", "Certified Change Manager L1"],
  },
  {
    id: "chrysalis-ezvidya",
    role: "Consultant – Product & Support",
    organization: "Chrysalis / EZ Vidya",
    domain: "EdTech LMS · 500+ Schools & 100,000+ Students",
    period: "Sep 2020 – Mar 2021",
    location: "Chennai, India",
    summary:
      "Early-career product foundation translating school and educator feedback into actionable backlog items for a scaled K-12 learning management platform.",
    highlights: [
      "Translated frontline customer and educator feedback into structured Jira user stories for engineering teams.",
      "Contributed to product backlog prioritization across an LMS serving 500+ schools and 100,000+ students.",
    ],
    tags: ["Jira", "User Stories", "Backlog Prioritization", "EdTech LMS", "Customer Feedback"],
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "urbana",
    slug: "urbana",
    name: "Urbana / SocietyIQ",
    category: "Civic & PropTech Governance",
    stage: "Pre-Launch · urbanatech.in",
    summary: "Audits and ranks India's residential societies across 5 pillars, 12 factors, and an A–F governance grading framework.",
    capability: "32 stories · 8 epics · 12-entity schema · 10 Hyderabad RWAs",
    href: "/work/urbana",
  },
  {
    id: "erp-ops",
    slug: "mymark-erp-ops",
    name: "MyMark ERP Ops",
    category: "SMB HR & Operations",
    stage: "Staging Preview",
    summary: "Accessible, low-cost HR & operational ERP for Tier 2/3 Indian SMBs with varying digital literacy and a planned in-app AI agent.",
    capability: "HR · Schools · Hospitality · Retail · Garages · Manufacturing",
    href: "/work/mymark-erp-ops",
  },
  {
    id: "procureiq",
    slug: "procureiq",
    name: "ProcureIQ",
    category: "Procurement Intelligence",
    stage: "Working Prototype",
    summary: "'Kill the Quote Spreadsheet' — deterministic UoM/FX bid comparison, 5-stage Hybrid RAG, and SHA-256 v2 decision fingerprinting.",
    capability: "24h build → 58 tests · 26 RLS tables · 50 policies",
    href: "/work/procureiq",
  },
  {
    id: "revops",
    slug: "revops-iq",
    name: "RevOps IQ / RevPilot AI",
    category: "Revenue Operations AI",
    stage: "Internal Demo & IaC Review",
    summary: "4-agent stalled-deal intelligence with manager approval gates, 60-case evaluation suite, and AWS ap-south-1 + Cloudflare mTLS IaC.",
    capability: "4 agents · 60-case eval · Terraform deployment gates",
    href: "/work/revops-iq",
  },
  {
    id: "ai-lms",
    slug: "ai-lms",
    name: "MyMark AI LMS (UPSC)",
    category: "AI EdTech Platform",
    stage: "Concept · 10 Blueprint Docs",
    summary: "AI-first digital preparation platform for UPSC Civil Services aspirants spanning learning, practice, exam workflows, and AI mentoring.",
    capability: "10 product blueprint docs · Claude & Cursor scoping",
    href: "/work/ai-lms",
  },
  {
    id: "mymark-core",
    slug: "mymark",
    name: "MyMark Intelligence Core",
    category: "Conversation, Market & CRM",
    stage: "Active Multi-Module Builds",
    summary: "Shared intelligence layer spanning 9-module multilingual Conversation Intelligence (4-tier governance), 6-agent Market Intelligence, and MyMark CRM.",
    capability: "PII redaction · HMAC webhooks · 4-tier governance",
    href: "/work/mymark",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "bosch-india",
    index: "01",
    name: "Bosch India — Enterprise Delivery & Transformation",
    subtitle: "Enterprise Product Delivery, CCB Governance & Supply Continuity",
    category: "Enterprise Program Leadership",
    group: "enterprise",
    stage: "Production Enterprise Tenure (5 Yrs)",
    stageTone: "enterprise",
    role: "Program Management Executive → Senior Engineer → Assistant Manager",
    period: "Jun 2021 – May 2026 · Bengaluru",
    vision: "Deliver complex automotive powertrain changes with zero-compromise traceability, cost discipline, and uninterrupted OEM production.",
    tagline:
      "Led three ₹100–500 Cr OEM accounts across fuel injection equipment, ECUs, and sensors—driving 45+ CCB engineering changes, €1.5M in realized savings, a ~€10M projected base-software reuse proposal, and a 4-week zero-stoppage supplier insolvency recovery.",
    summary:
      "Over nearly five years at Bosch India, I operated at the core of high-stakes automotive powertrain programs—bridging OEM customer requirements, hardware/software engineering feasibility, Change Control Board governance, commercial inputs, and global supply-chain continuity.",
    problem:
      "Automotive OEM programs involve stringent safety/compliance cycles, intertwined hardware-software dependencies (FIE, ECUs, sensors), commercial margin pressure, and acute supplier/semiconductor volatility where a single missed change or supplier failure halts an entire OEM production line.",
    targetAudience: "Automotive OEM Engineering & Purchasing Leadership, Bosch Cross-Functional SMEs, and Change Control Board Stakeholders.",
    personas: [
      {
        role: "OEM Program Director",
        pain: "Late engineering changes and unclear feasibility timelines jeopardize vehicle launch milestones.",
        outcome: "100% on-time high-impact releases with 95% requirement traceability.",
      },
      {
        role: "Bosch Powertrain SME (HW/SW/Manufacturing)",
        pain: "Ambiguous customer change requests create rework across ECU, FIE, and testing teams.",
        outcome: "Structured CCB intake and ~30% faster change turnaround and delivery predictability.",
      },
      {
        role: "Plant & Supply Chain Lead",
        pain: "Supplier insolvency or semiconductor shortages threaten immediate line stoppages.",
        outcome: "4-week casting supplier qualification with zero stoppage; 3–6 month stock horizons.",
      },
    ],
    discovery:
      "Conducted continuous technical and commercial alignment across OEM customer teams and 8–10 internal SMEs to surface platform redundancies across CEV and OHW engine variants and uncover single-source supplier vulnerabilities early.",
    requirementsSummary:
      "Maintained 95% end-to-end requirement traceability across 45+ customer-driven engineering changes through Change Control Board (CCB) governance, integrating Agile and Waterfall milestones with Power BI SLA visibility.",
    designPhilosophy:
      "Treat change control not as bureaucracy, but as a high-clarity operating system: explicit feasibility gates, transparent risk escalations, platform reuse over bespoke one-offs, and quantified commercial rigor.",
    workflows: [
      "Customer Requirement Intake & Feasibility Assessment (Hardware, ECU Software, Commercial Pricing)",
      "Change Control Board (CCB) Review & Impact Sign-Off (Certified Change Manager L1)",
      "Cross-Functional Execution across 8–10 SMEs with Agile/Waterfall Tracking & Power BI Dashboards",
      "Crisis Supply Continuity Playbook (4-Week Alternate Supplier Qualification & 3–6 Month Stock Buffering)",
      "Verified Release Handover (100% On-Time Delivery on High-Impact Releases)",
    ],
    approach: [
      "Established disciplined CCB governance and requirement traceability (95%), cutting change turnaround and boosting delivery predictability by ~30%.",
      "Identified duplicated base-software effort across CEV and OHW engine families and authored a common base-software platform reuse proposal that passed CCB approval (~€10M projected lifetime savings).",
      "Executed commercial and engineering cost optimizations contributing €1.5M in realized savings on an OEM account.",
      "Led an urgent 4-week qualification of an alternate fuel-pump casting supplier following supplier insolvency—preventing any OEM production-line stoppage—and coordinated 3–6 month advance semiconductor stock planning.",
    ],
    architectureSummary:
      "Enterprise Program Governance Architecture uniting OEM customer intake, SAP/Power BI SLA telemetry, Change Control Board decision gates, cross-functional HW/SW SME pods, and multi-tier supplier risk controls.",
    tradeoffs: [
      {
        decision: "Common Base-Software Platform (CEV/OHW) vs. Per-Variant Customization",
        rationale: "Accepted higher upfront architectural alignment through CCB to unlock ~€10M in projected lifetime maintenance and calibration leverage.",
      },
      {
        decision: "Strict Feasibility & Traceability Gates vs. Ad-Hoc Fast-Tracking",
        rationale: "Front-loaded requirement clarity (95% traceability) to eliminate downstream rework—producing ~30% faster overall turnaround and 100% on-time high-impact releases.",
      },
    ],
    roadmap: [
      "Career progression completed: Program Management Executive (Jun 2021) → Senior Engineer (Sep 2022) → Assistant Manager (Jan 2025).",
      "Applied Bosch change-governance, traceability, and release-gate rigor directly into independent AI product systems (ProcureIQ, RevPilot AI, MyMark).",
    ],
    verifiedArtifacts: [
      "Realized Impact: €1.5M cost savings realized for Bosch on one OEM account.",
      "Projected Platform Impact: CCB-approved common base-software platform across CEV & OHW engines (~€10M projected lifetime savings).",
      "Delivery Metrics: 3 OEM accounts (~₹100–500 Cr each), 45+ CCB changes, 95% traceability, ~30% predictability & turnaround gains, 100% on-time high-impact releases.",
      "Resilience & Recognition: 4-week insolvency supplier turnaround (zero line stoppage); Certified Change Manager L1; 2 promotions; 6 recognitions (Dronacharya 2023, Peer Leader 2024, Target Achiever 2025).",
    ],
    honestBoundaries: [
      "Realized savings (€1.5M) and projected lifetime savings (~€10M on the CCB-approved platform proposal) are strictly distinguished and never combined.",
      "Confidential OEM customer identities, internal Bosch documents, and proprietary technical specifications are intentionally withheld.",
    ],
    stack: [
      "Change Control Board (CCB)",
      "Power BI",
      "SAP ERP",
      "Agile & Waterfall Delivery",
      "PLM & SLA Governance",
      "Fuel Injection, ECUs & Sensors",
    ],
    demoStatus: "Completed 5-year enterprise tenure (Jun 2021 – May 2026); confidential OEM details omitted.",
    links: [],
    specialVisual: "bosch-lifecycle",
  },
  {
    slug: "urbana",
    index: "02",
    name: "Urbana / SocietyIQ",
    subtitle: "Residential Society Governance Intelligence Platform",
    category: "Governance Intelligence SaaS",
    group: "independent",
    stage: "Pre-Launch Site · RWA Validated PRD",
    stageTone: "prelaunch",
    role: "Founder & Product Manager",
    period: "Aug 2026 – Present",
    vision: "The CIBIL score for residential society governance.",
    tagline:
      "Auditing and ranking India's residential welfare associations (RWAs) through 5 governance pillars, 12 evidence-backed criteria, and an A–F grading framework—backed by a 32-story PRD reviewed with 10 Hyderabad RWAs.",
    summary:
      "Urbana brings transparent, standardized, evidence-driven governance assessment to Indian housing societies—giving residents, managing committees, and prospective homebuyers an objective way to evaluate how well a community is governed.",
    problem:
      "Indian residential societies manage crores in maintenance funds, vendor contracts, statutory compliance, and resident grievances without standardized governance benchmarks, auditable records, or comparable accountability.",
    targetAudience: "Residential Welfare Association (RWA) Managing Committees, Residents/Homeowners, Prospective Homebuyers, and Facility Auditors in urban India.",
    personas: [
      {
        role: "RWA Committee Treasurer / Secretary",
        pain: "Constant resident skepticism despite volunteer effort, with compliance and audit artifacts scattered across PDFs and chat groups.",
        outcome: "Structured evidence repository and transparent governance scorecard.",
      },
      {
        role: "Resident / Homeowner",
        pain: "Zero visibility into whether complaints, maintenance budgets, or committee promises are actually honored.",
        outcome: "Clear A–F society rating, complaint SLAs, and tracked governance promises.",
      },
      {
        role: "Prospective Buyer / Tenant",
        pain: "No reliable diligence signal on society governance health before signing a lease or purchase.",
        outcome: "Comparable multi-pillar governance intelligence benchmark.",
      },
    ],
    discovery:
      "Conducted direct concept and governance framework reviews with 10 Residential Welfare Associations (RWAs) in Hyderabad to pressure-test scoring fairness, evidence collection burden, and resident transparency expectations.",
    requirementsSummary:
      "Authored a full Product Requirements Document containing 32 user stories across 8 functional epics and a normalized 12-entity relational data model covering audits, 12 governance factors, 5 pillars, complaint tracking, and governance promises.",
    designPhilosophy:
      "Evidence before opinion: every grade band (A–F) must decompose into transparent, verifiable compliance and operational criteria so committees see exactly how to improve rather than feeling arbitrarily judged.",
    workflows: [
      "Society Onboarding & Tenant Environment Setup",
      "Evidence Submission across 5 Governance Pillars & 12 Factors",
      "Structured Audit Verification & Evidence-Driven Scoring (A–F Banding)",
      "Complaint Tracking & Governance Promise Accountability Log",
      "Resident Transparency Dashboard & Comparative Benchmark View",
    ],
    approach: [
      "Structured governance quality into 5 core pillars and 12 auditable criteria yielding an understandable A–F grade.",
      "Designed a 12-entity relational model isolating society records while normalizing scoring outputs.",
      "Published the live pre-launch positioning site at urbanatech.in with usage tracking and A/B messaging experiments referenced in product discovery.",
      "Scoped multi-repository workstreams across tenant environments, resident screens, and core governance services.",
    ],
    architectureSummary:
      "Planned & prototyped multi-tenant Next.js + Node.js + PostgreSQL + AWS architecture integrating Claude API for structured audit document parsing and Mixpanel for behavioral analytics.",
    tradeoffs: [
      {
        decision: "Evidence-Backed 12-Factor Rubric vs. Open Crowdsourced Reviews",
        rationale: "Crowdsourced star ratings devolve into polarized resident disputes; structured 12-factor evidence keeps scoring defensible and constructive for RWAs.",
      },
      {
        decision: "Pre-Launch Positioning Validation Before Full Multi-Society Rollout",
        rationale: "Validated core scoring rubric with 10 Hyderabad RWAs and launched urbanatech.in before committing to heavy operational onboarding infrastructure.",
      },
    ],
    roadmap: [
      "Complete guided onboarding audit flow for initial Hyderabad RWA pilot cohort.",
      "Automate statutory compliance document verification using Claude API extraction with human auditor sign-off.",
      "Publish standardized A–F society report cards for participating communities.",
    ],
    verifiedArtifacts: [
      "Live pre-launch landing site verified online (HTTP 200) at urbanatech.in.",
      "Complete PRD: 32 user stories, 8 epics, and 12-entity relational data model.",
      "Direct field validation: Governance framework reviewed with 10 RWAs in Hyderabad.",
      "5-pillar, 12-factor A–F scoring framework covering compliance, complaints, and governance promises.",
    ],
    honestBoundaries: [
      "Current live production footprint is the pre-launch landing site (urbanatech.in); full multi-society audit engine and resident apps remain in private pre-launch development.",
      "No paying RWA count, live scored society count, or production traffic claims are stated.",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "AWS", "Claude API", "Mixpanel"],
    demoStatus: "Live pre-launch site at urbanatech.in; application repositories private during pilot preparation.",
    links: [
      { label: "Visit urbanatech.in (Live)", href: "https://urbanatech.in", type: "live" },
    ],
    blueprintId: "urbana-gov",
    specialVisual: "urbana-scoring",
  },
  {
    slug: "procureiq",
    index: "03",
    name: "ProcureIQ",
    subtitle: "AI-Assisted Procurement Intelligence & Quotation Comparison",
    category: "AI Procurement Intelligence",
    group: "independent",
    stage: "Working Prototype · 57/57 Mock Tests Passing",
    stageTone: "prototype",
    role: "Creator & Full-Stack Product Builder",
    period: "2026 · Built in 24 Hours, Extended Multi-Phase",
    vision: "Kill the Quote Spreadsheet.",
    tagline:
      "Built in ~24 hours for a procurement-AI hiring challenge (+ Loom walkthrough) and extended into a deterministic bid-comparison platform with 5-stage Hybrid RAG, SHA-256 v2 decision fingerprinting, and 26 RLS-isolated PostgreSQL tables.",
    summary:
      "ProcureIQ eliminates manual vendor-quote spreadsheets by ingesting heterogeneous supplier bids, normalizing currencies and units of measure deterministically, enforcing mandatory quality/SLA gates, simulating split/single award scenarios, and generating auditable award recommendations.",
    problem:
      "Procurement teams waste hours manually transcribing multi-format vendor PDFs and Excel quotes into fragile spreadsheets—introducing unit conversion errors, hidden commercial exclusions, missed compliance gates, and weak audit trails during award reviews.",
    targetAudience: "Indirect & Direct Procurement Managers, Sourcing Analysts, and Commercial Approvers in mid-market and enterprise teams.",
    personas: [
      {
        role: "Sourcing Analyst",
        pain: "Spends days normalizing inconsistent vendor quote formats, currencies, and units of measure manually.",
        outcome: "Structured side-by-side commercial and specification matrix with automated exception flags.",
      },
      {
        role: "Category / Procurement Manager",
        pain: "Hard to compare single-vendor vs. split-award trade-offs while proving SLA compliance.",
        outcome: "Deterministic scenario simulation with tamper-evident SHA-256 v2 decision fingerprints.",
      },
    ],
    discovery:
      "Grounded directly in enterprise sourcing friction observed across industrial OEM procurement workflows and scoped initially under a 24-hour procurement-AI hiring challenge constraint.",
    requirementsSummary:
      "Defined API contracts, 26-table relational schema, 6 logical storage boundaries (B1–B6), sequential 3-stage approval reconciliation, and a strict 6-subsystem truthful /api/health contract.",
    designPhilosophy:
      "Never let an LLM do arithmetic or bypass compliance: AI extracts unstructured line items and surfaces clarifications, while a deterministic TypeScript engine owns UoM/FX math, SLA gates, and cryptographic award fingerprints.",
    workflows: [
      "RFx Creation & Multi-Format Vendor Document Upload (Immutable SHA-256 Vault)",
      "AI-Assisted Extraction & Structured Exception / Vendor Clarification Queue",
      "Deterministic UoM & FX Normalization + Mandatory Quality/SLA Gate Checks",
      "Side-by-Side Commercial & Specification Comparison + Split/Single Award Simulation",
      "SHA-256 v2 Decision Fingerprinting & Sequential 3-Stage Approval Reconciliation",
    ],
    approach: [
      "Built the initial working quote-comparison prototype in ~24 hours and delivered a Loom product walkthrough.",
      "Extended the codebase into a clean layered architecture: React 19 + Tailwind CSS v4 SPA, Express isolation layer, deterministic procurement engine, and 5-stage Hybrid RAG lab.",
      "Implemented 26 PostgreSQL tables with 26 Forced RLS tables, 50 RLS policies, and dual Supabase + Nhost private document storage adapters.",
      "Verified 58 automated tests (57 passing mocked/integration tests, 0 failing, 1 truthful opt-in live Nhost skip) and zero TypeScript errors.",
    ],
    architectureSummary:
      "React 19 SPA (Workspace / Sandbox / AI Lab) → Express Security & Isolation Layer → Deterministic Bid Engine + 5-Stage Hybrid RAG → 6 Logical Storage Boundaries (B1–B6) with repository-decoupled In-Memory Preview vs. PostgreSQL/Nhost/Supabase RLS adapters.",
    tradeoffs: [
      {
        decision: "Deterministic Commercial Engine vs. Pure LLM Bid Scoring",
        rationale: "Eliminates floating-point and hallucination risk in vendor pricing comparisons while keeping AI focused on unstructured document extraction and synthesis.",
      },
      {
        decision: "Explicit In-Memory Preview Labeling vs. Silent Fake Persistence",
        rationale: "/api/health truthfully reports 6 subsystem states (EPHEMERAL_IN_MEMORY vs. PERSISTENT_POSTGRES) so evaluators never mistake simulation for live production storage.",
      },
    ],
    roadmap: [
      "Production hardening path: provision managed Nhost/Supabase PostgreSQL credentials and execute the opt-in live database integration gate.",
      "Add ERP purchase-order handoff connectors (SAP / Dynamics) behind approval-gated write controls.",
      "Introduce OCR confidence calibration benchmarks across real multi-page supplier PDFs.",
    ],
    verifiedArtifacts: [
      "Public GitHub repository (saidatthasharan/ProcureIQ) with full API contract, architecture doc, security review, and readiness audits.",
      "58 automated tests verified in docs/ENGINEERING_STATUS.md (57 PASS, 0 FAIL, 1 opt-in live Nhost skip).",
      "26 PostgreSQL tables, 26 RLS-protected tables, 50 policies, 12 indexes, and 6-subsystem /api/health truth telemetry.",
      "Delivered initial working prototype + Loom walkthrough within ~24 hours.",
    ],
    honestBoundaries: [
      "Working prototype; local preview runs on an explicitly labeled in-memory adapter until live Nhost/Supabase runtime credentials are supplied.",
      "No real-world customer deployments or claimed procurement dollar savings; Loom link available on request.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Express",
      "PostgreSQL / Supabase / Nhost RLS",
      "Gemini API",
      "5-Stage Hybrid RAG",
    ],
    demoStatus: "Public source code on GitHub; local runnable prototype & 24h Loom walkthrough delivered (link on request).",
    links: [
      { label: "View ProcureIQ on GitHub", href: "https://github.com/saidatthasharan/ProcureIQ", type: "github" },
    ],
    blueprintId: "procureiq-engine",
    specialVisual: "procureiq-matrix",
  },
  {
    slug: "mymark-erp-ops",
    index: "04",
    name: "MyMark ERP Ops",
    subtitle: "Accessible HR & Business Operations Software for Tier 2/3 SMBs",
    category: "Business Operations / HR ERP",
    group: "independent",
    stage: "Staging Preview",
    stageTone: "staging",
    role: "Founder & Product Designer",
    period: "Aug 2026 – Present",
    vision: "Accessible, affordable business operations software built for Tier 2 and Tier 3 small businesses—not enterprise IT departments.",
    tagline:
      "An HR and operational ERP platform designed for varying digital literacy across small businesses, spanning people/HR, schools, hotels & restaurants, supermarkets, garages/auto workshops, and manufacturing—with a planned in-app AI operations agent.",
    summary:
      "MyMark ERP Ops reimagines daily workforce and business operations for small businesses in India's Tier 2 and Tier 3 markets, replacing paper registers and fragile chat threads with clean, intuitive, low-cost operational workflows.",
    problem:
      "Most ERP and HR tools assume desktop usage, strong English fluency, dedicated administrators, and enterprise SaaS budgets—leaving small business owners in retail, hospitality, workshops, schools, and light manufacturing stuck on manual registers.",
    targetAudience: "Small business owners, SME operations leads, HR coordinators, and frontline staff in Tier 2 and Tier 3 cities.",
    personas: [
      {
        role: "SME Owner (Workshop / Supermarket / Restaurant)",
        pain: "Tracks attendance, shift handovers, and staff payouts across notebooks and WhatsApp with frequent leakage.",
        outcome: "Single low-cost operational console with clear daily status and minimal setup.",
      },
      {
        role: "Frontline / Low-Digital-Literacy Operator",
        pain: "Intimidated by dense multi-tab ERP tables and jargon-heavy enterprise forms.",
        outcome: "High-clarity, guided workflows built around visual cues and minimal typing.",
      },
    ],
    discovery:
      "Synthesized operational patterns across Indian Tier 2/3 SMB verticals—identifying common HR/workforce core workflows alongside modular industry templates.",
    requirementsSummary:
      "Scoped core People & HR workflows alongside vertical operational templates for Schools, Hotels & Restaurants, Supermarkets, Garages & Auto Workshops, and Manufacturing Operations, plus a planned conversational in-app AI agent.",
    designPhilosophy:
      "Accessibility as core product strategy: strip away ERP bloat, favor unmistakable action hierarchies, minimize cognitive load for varying digital literacy, and keep hosting unit economics ultra-lean.",
    workflows: [
      "Guided Business & Vertical Template Selection (HR / School / Hospitality / Retail / Garage / Manufacturing)",
      "Simplified Workforce Onboarding, Attendance & Daily Operations Logging",
      "Owner Operations Snapshot & Exception Alerts",
      "Planned In-App AI Agent for Natural-Language Operational Queries & Routine Assistance",
    ],
    approach: [
      "Prototyped modular ERP and HR portal applications (mymark-showcase, MyMark-HR-Ops, Karya-HR) using Claude Code and Replit.",
      "Designed reusable People & HR primitives paired with sector-specific operational workflows across 6 SMB verticals.",
      "Applied lessons from enterprise SAP ERP exposure—retaining operational accountability while removing administrative friction.",
      "Scoped an in-app AI assistant concept to help owners query records and complete routine updates without navigating deep menus.",
    ],
    architectureSummary:
      "Modular web portal suite separating core HR operations and multi-vertical operational modules, built for low-bandwidth responsiveness and low-cost multi-tenant operation.",
    tradeoffs: [
      {
        decision: "Guided Vertical Workflows vs. Infinite Custom Field Builders",
        rationale: "Small business owners need sensible defaults out of the box rather than complex enterprise configuration screens.",
      },
      {
        decision: "Planned In-App AI Agent Scoped Post-Core Workflow Stability",
        rationale: "Core data hygiene and accessible CRUD reliability must work cleanly before layering conversational AI automation.",
      },
    ],
    roadmap: [
      "Consolidate MyMark ERP Ops and HR Ops staging modules into a unified tenant beta.",
      "Pilot usability testing with Tier 2/3 SMB operators to validate low-literacy navigation patterns.",
      "Implement read-first in-app AI operations assistant with confirmation before record updates.",
    ],
    verifiedArtifacts: [
      "Staging preview portals developed across dedicated private repositories (mymark-showcase, MyMark-HR-Ops, Karya-HR).",
      "Multi-vertical operational scope covering People/HR, Schools, Hotels & Restaurants, Supermarkets, Garages/Auto Workshops, and Manufacturing.",
      "AI-assisted build workflow utilizing Claude Code and Replit.",
    ],
    honestBoundaries: [
      "Currently in staging preview inside private repositories; in-app AI agent is a planned capability rather than a deployed production feature.",
      "No active SMB customer count, retention figures, or commercial revenue are claimed.",
    ],
    stack: ["Claude Code", "Replit", "React / TypeScript", "Low-Literacy UX", "Modular HR & ERP Workflows"],
    demoStatus: "Staging preview maintained in private repositories; walkthrough available on request.",
    links: [],
  },
  {
    slug: "revops-iq",
    index: "05",
    name: "RevOps IQ / RevPilot AI",
    subtitle: "Agentic Revenue Operations Intelligence & Cloud IaC",
    category: "Revenue Operations AI",
    group: "independent",
    stage: "Internal Demo (Synthetic Data) & IaC Review",
    stageTone: "internal",
    role: "Product Architect & Infrastructure Designer",
    period: "Aug 2026 – Present",
    vision: "Catch stalling deals early with evidence-backed AI intelligence while keeping managers firmly in control of every customer action.",
    tagline:
      "A 4-agent revenue operations system that surfaces stalled deals, explains risk with verifiable evidence, drafts follow-ups, and executes only after manager approval—paired with a 60-case evaluation suite and AWS ap-south-1 + Cloudflare mTLS Terraform review package.",
    summary:
      "RevOps IQ (RevPilot AI) demonstrates how agentic B2B SaaS should be engineered for enterprise trust: combining multi-agent pipeline diagnostics and automated evaluation benchmarks with zero-trust cloud infrastructure-as-code.",
    problem:
      "Sales leaders discover stalling deals too late in the quarter, yet handing autonomous outreach or CRM write access to unchecked AI agents creates serious brand, compliance, and pipeline-integrity risk.",
    targetAudience: "B2B Revenue Operations Managers, Sales Leaders, and Enterprise Account Executives.",
    personas: [
      {
        role: "Sales / RevOps Manager",
        pain: "Pipeline reviews rely on subjective rep updates rather than objective deal-velocity evidence.",
        outcome: "Automated stalled-deal risk briefs with citations and one-click approve/reject governance.",
      },
      {
        role: "Security & Cloud Reviewer",
        pain: "AI startup demos ignore environment isolation, origin security, and cost transparency.",
        outcome: "Auditable Terraform IaC package with enforced deployment gates, mTLS, and cost modeling.",
      },
    ],
    discovery:
      "Designed around the core enterprise adoption blocker for sales AI: managers want proactive risk detection and ready-to-send drafts, never unapproved outbound messages.",
    requirementsSummary:
      "Scoped 4 specialized agents, immutable action audit trail, 60-case evaluation suite, Founder Decisions D1–D8, ADR reconciliation, security review, runbook, and line-by-line monthly AWS/Cloudflare cost model.",
    designPhilosophy:
      "Human-in-the-loop by construction and security-by-gate: neither the AI agents nor the Terraform pipeline can bypass approval or safety boundaries.",
    workflows: [
      "CRM / Issue Signal Ingestion & Stalled-Deal Detection",
      "Multi-Agent Risk Analysis with Verifiable Evidence Citations",
      "Contextual Follow-Up Drafting & Manager Approval Queue",
      "Audit-Logged Execution Post-Approval & 60-Case Regression Evaluation",
    ],
    approach: [
      "Built the 4-agent RevPilot AI internal demo operating strictly on synthetic pipeline data with an immutable audit trail and 60-case evaluation suite.",
      "Authored the public Terraform infrastructure review package (RevOps_AI_Pilot) for AWS ap-south-1 (Mumbai) with Cloudflare WAF + Authenticated Origin Pulls (mTLS), private ECS Fargate, and isolated RDS PostgreSQL 16 with KMS encryption.",
      "Encoded hard terraform_data.deployment_gates that fail plans if staging attempts non-synthetic data, production enables demo mode, or origin mTLS is missing.",
      "Built scripts/validate.sh combining terraform fmt/validate/test, Checkov, secret scanning, mTLS verification, and cost-model sync checks.",
    ],
    architectureSummary:
      "Cloudflare Edge (DNS, WAF, rate limits, origin-pull mTLS) → AWS ALB (Cloudflare IP allowlist + mTLS verify) → Private ECS Fargate (same-origin Express + React, 4-agent service) → Isolated RDS PostgreSQL 16 (forced TLS + KMS).",
    tradeoffs: [
      {
        decision: "Strict Manager Approval Gate vs. Fully Autonomous Outreach",
        rationale: "Preserves human judgment on customer-facing communications while capturing ~80% of the diagnostic and drafting time savings.",
      },
      {
        decision: "Offline-Validated IaC Review Package Before Cloud Spend",
        rationale: "Enables full security, cost ($123/$200/$575 tiers), and architecture review before provisioning a single billable AWS resource.",
      },
    ],
    roadmap: [
      "Complete founder sign-off on decisions D1–D8 and app release gates (C1, C2, H1–H3).",
      "Provision synthetic-only staging environment with access controls before any production rollout.",
      "Expand CRM connectors beyond synthetic test fixtures once staging gates pass.",
    ],
    verifiedArtifacts: [
      "Public GitHub repository (saidatthasharan/RevOps_AI_Pilot) with Terraform modules, docs/decisions.md, cost-estimate.md, security-review.md, and scripts/validate.sh.",
      "4-agent application workflow with immutable audit trail and 60-case evaluation suite on synthetic data.",
      "Enforced Terraform deployment gates verifying synthetic staging, mTLS, and release-gate flags.",
    ],
    honestBoundaries: [
      "Application is an internal demo operating strictly on synthetic data.",
      "Terraform package is explicitly in review status (Task 03): zero AWS or Cloudflare resources have been provisioned.",
    ],
    stack: [
      "4-Agent AI Workflow",
      "60-Case Eval Suite",
      "Terraform (AWS ap-south-1)",
      "Cloudflare WAF & mTLS",
      "ECS Fargate & RDS PostgreSQL 16",
      "Checkov & Secret Scanning",
    ],
    demoStatus: "Internal synthetic-data demo; public Terraform IaC review package on GitHub (not provisioned).",
    links: [
      { label: "View Terraform IaC Repo", href: "https://github.com/saidatthasharan/RevOps_AI_Pilot", type: "github" },
    ],
    blueprintId: "revops-iac",
  },
  {
    slug: "ai-lms",
    index: "06",
    name: "MyMark AI LMS / UPSC Learning Platform",
    subtitle: "AI-First Digital Learning & Exam Preparation System",
    category: "AI-Powered EdTech / LMS",
    group: "independent",
    stage: "Concept · 10 Product Blueprint Documents",
    stageTone: "concept",
    role: "Founder & Product Strategist",
    period: "2026 · Blueprint & Concept Scoping",
    vision: "Structured, adaptive AI mentoring and examination readiness for India's UPSC Civil Services aspirants.",
    tagline:
      "An AI-first digital platform for UPSC Civil Services aspirants covering structured learning, adaptive practice, examination management, AI mentoring, community, and analytics—thoroughly scoped across 10 product blueprint documents.",
    summary:
      "Drawing from early-career EdTech LMS experience (Chrysalis / EZ Vidya serving 500+ schools and 100,000+ students) and modern AI tooling, MyMark AI LMS maps an end-to-end learning architecture for high-stakes Civil Services preparation.",
    problem:
      "UPSC aspirants juggle fragmented coaching notes, disconnected mock tests, delayed answer-writing feedback, and weak revision tracking across an enormous multi-year syllabus—creating burnout and poor feedback loops.",
    targetAudience: "UPSC Civil Services Examination (Prelims & Mains) aspirants across India, especially self-study candidates outside metro coaching hubs.",
    personas: [
      {
        role: "Self-Study UPSC Aspirant",
        pain: "Struggles to map daily current affairs to syllabus themes and lacks timely feedback on descriptive Mains answers.",
        outcome: "Structured study paths, practice workflows, and rubric-aligned AI mentoring.",
      },
      {
        role: "Repeat Attempt Candidate",
        pain: "Cannot pinpoint recurring conceptual gaps across mock tests and revision cycles.",
        outcome: "Granular topic mastery analytics and targeted revision loops.",
      },
    ],
    discovery:
      "Combined direct EdTech LMS domain familiarity with systematic decomposition of the UPSC Prelims/Mains preparation lifecycle into 10 dedicated blueprint specifications.",
    requirementsSummary:
      "Authored 10 product blueprint documents covering six core functional pillars: structured learning, practice drills, examination management, AI mentoring, peer community, and diagnostic analytics.",
    designPhilosophy:
      "Pedagogy over novelty: AI acts as a syllabus-anchored mentor and rubric-guided feedback partner rather than an unconstrained chat box that distracts from exam discipline.",
    workflows: [
      "Diagnostic Baseline & Syllabus-Mapped Study Plan Generation",
      "Structured Learning Modules & Current-Affairs Linkage",
      "Timed Prelims Practice & Mains Answer-Writing Evaluation Loop",
      "AI Mentoring Feedback, Peer Community & Mastery Analytics",
    ],
    approach: [
      "Scoped the complete product vision and functional boundaries across 10 structured product blueprint documents.",
      "Used Claude and Cursor for AI-assisted architectural prototyping and specification refinement (UPSC_Ready private repo).",
      "Kept scope rigorously staged at Concept/Blueprint level rather than rushing unvalidated content into production.",
    ],
    architectureSummary:
      "Blueprint-stage modular LMS design connecting syllabus taxonomy, timed exam/practice engine, rubric-grounded AI mentoring prompts, community discussion layer, and mastery telemetry.",
    tradeoffs: [
      {
        decision: "Deep Blueprint Scoping (10 Docs) Before Full Content Build",
        rationale: "EdTech platforms fail when technology outruns pedagogical structure; thorough blueprinting ensures clear MVP slicing before engineering investment.",
      },
    ],
    roadmap: [
      "Select a single high-signal vertical slice (e.g., Mains answer rubric feedback or Prelims weak-topic diagnostics) for initial aspirant pilot testing.",
      "Validate syllabus accuracy and rubric alignment with domain mentors prior to public release.",
    ],
    verifiedArtifacts: [
      "10 product blueprint documents defining learning, practice, examination management, AI mentoring, community, and analytics.",
      "AI-assisted scoping and initial prototyping workflow using Claude and Cursor (private UPSC_Ready repository).",
    ],
    honestBoundaries: [
      "Explicitly in Concept / Blueprint stage; no live aspirant users, pass-rate claims, or deployed production LMS are represented.",
    ],
    stack: ["Product Blueprinting (10 Docs)", "Claude", "Cursor", "AI Mentoring Workflows", "EdTech LMS Design"],
    demoStatus: "Concept & 10-document product blueprint stage (UPSC_Ready private repo).",
    links: [],
  },
  {
    slug: "mymark",
    index: "07",
    name: "MyMark Business Ecosystem",
    subtitle: "Parent Product Brand & Shared AI Intelligence Core",
    category: "Multi-Product AI SaaS Platform",
    group: "independent",
    stage: "Active Multi-Module Ecosystem",
    stageTone: "active",
    role: "Founder & Principal Product Architect",
    period: "Aug 2026 – Present",
    vision: "An interconnected suite of governance-first AI products where shared intelligence, immutable evidence, and human approval power every vertical.",
    tagline:
      "The parent brand uniting MyMark ERP Ops, Urbana, ProcureIQ, RevOps IQ, and AI LMS—anchored by live open-source builds for 9-module multilingual Conversation Intelligence, 6-agent Market Intelligence, and MyMark CRM.",
    summary:
      "Rather than treating each build as an isolated experiment, MyMark organizes vertical business applications around shared architectural principles: immutable evidence, policy-versioned AI extraction, tiered human governance, and clean tenant isolation.",
    problem:
      "Organizations adopting AI end up stitching together incompatible point tools with inconsistent privacy controls, no shared audit ledger, and zero guardrails over automated CRM or ERP updates.",
    targetAudience: "Mid-market and enterprise operations leaders, founders, and transformation teams seeking trustworthy AI workflows.",
    personas: [
      {
        role: "Operations & Compliance Head",
        pain: "Needs multilingual customer and market insights without leaking PII or triggering unapproved system changes.",
        outcome: "Pre-LLM PII redaction, 4-tier approval gates, and cohort-safe analytics.",
      },
      {
        role: "Strategy & Competitive Intelligence Lead",
        pain: "Market data mixes verified facts with ungrounded AI opinions.",
        outcome: "Strict labeling separating Verified Facts, Estimates, Forecasts, and AI Interpretations.",
      },
    ],
    discovery:
      "Distilled recurring governance and integration bottlenecks across enterprise operations into reusable intelligence primitives shared across MyMark products.",
    requirementsSummary:
      "Built 9 modules in MyMark Conversation Intelligence (MyMark_SalesAgent_AI), 6 core modules in MyMark Market Intelligence (MyMark_Market_Intelligence), and lightweight venture CRM (MyMark_CRM).",
    designPhilosophy:
      "Shared trust layer, domain-focused verticals: every MyMark product separates active Sandbox verification from Not Connected live enterprise connectors and preserves original evidence.",
    workflows: [
      "MyMark Conversation Intelligence: Completed Multilingual Transcript → PII Redaction → Verified-ID CRM Correlation → Approved Policy Engine → 4-Tier Action Governance → Cohort-Safe Customer Pulse",
      "MyMark Market Intelligence: World Bank Open Data + Live RSS/Webhooks → 6-Agent Synthesis → Fact vs. Interpretation Labeling → SQLite Reports",
      "MyMark CRM: Lightweight Venture Relationship & Opportunity Tracking",
    ],
    approach: [
      "Engineered MyMark Conversation Intelligence with immutable Original/Redacted/Normalized Telugu-English & Hinglish transcript tracks, HMAC-SHA256 webhooks, and hard-blocked Tier 4 actions.",
      "Built MyMark Market Intelligence benchmarked around Bosch Power Tools with 6 agents, World Bank Open Data integration, and Observed vs. Inferred sentiment separation.",
      "Published public repositories with automated Vitest suites, TypeScript verification, security specs, and Firestore security-rules linting.",
    ],
    architectureSummary:
      "Modular multi-tenant TypeScript/React/Express ecosystem with shared security patterns (timing-safe HMAC-SHA256, Firebase RSA-SHA256 JWT verification, XML prompt-injection isolation, and explicit sandbox boundaries).",
    tradeoffs: [
      {
        decision: "Post-Interaction Intelligence Layer vs. Live Autonomous Voice Bot",
        rationale: "Operating downstream of completed transcripts enables strict PII redaction, verified-ID CRM matching, and human approval before any state mutation.",
      },
    ],
    roadmap: [
      "Unify authentication and tenant RBAC metadata across MyMark Intelligence Core and vertical apps.",
      "Connect live ERP/CRM adapters progressively only behind verified release approvals.",
    ],
    verifiedArtifacts: [
      "MyMark_SalesAgent_AI (Public): 9-module post-interaction multilingual Conversation Intelligence with 4-tier governance and Vitest suite.",
      "MyMark_Market_Intelligence (Public): 6-agent industrial intelligence engine benchmarked around Bosch Power Tools with SQLite persistence.",
      "MyMark_CRM (Public): Lightweight AI-native CRM operating system for MyMark ventures.",
    ],
    honestBoundaries: [
      "Sandbox CRM and Sandbox ERP connectors are operational; enterprise connectors (MyMark ERP, RevOps, ProcureIQ, SalesOps IQ) remain explicitly marked Not Connected.",
      "Firestore rules are validated locally on feature branches and intentionally held back from production deployment.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Node.js / Express",
      "Gemini & Claude APIs",
      "SQLite / Firestore Rules",
      "HMAC-SHA256",
      "Vitest",
    ],
    demoStatus: "Three public repositories live on GitHub with local runnable demos & automated test suites.",
    links: [
      { label: "Conversation Intelligence Repo", href: "https://github.com/saidatthasharan/MyMark_SalesAgent_AI", type: "github" },
      { label: "Market Intelligence Repo", href: "https://github.com/saidatthasharan/MyMark_Market_Intelligence", type: "github" },
      { label: "MyMark CRM Repo", href: "https://github.com/saidatthasharan/MyMark_CRM", type: "github" },
    ],
    blueprintId: "mymark-ci",
    specialVisual: "mymark-ecosystem",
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
      "Processes completed multilingual/code-mixed transcripts downstream of external callers—preserving immutable original evidence while enforcing policy validity and human approval before CRM write-back.",
    nodes: [
      {
        id: "ingest",
        step: "01",
        title: "Idempotent Ingestion",
        subtitle: "HMAC-SHA256 & Firebase JWT",
        layer: "ingress",
        details:
          "Accepts webhook or manual transcripts with timing-safe HMAC-SHA256 verification, 5-minute replay protection, 100 KB payload limits, and SHA-256 deduplication keys.",
        controls: ["crypto.timingSafeEqual", "5-min replay window", "Tenant RBAC scoping"],
      },
      {
        id: "mmi",
        step: "02",
        title: "MMI v2 & PII Redaction",
        subtitle: "Original · Redacted · Normalized",
        layer: "processing",
        details:
          "Parses Telugu-English and Hinglish transcripts into three immutable tracks. Redacts OTPs, PINs, PAN, Aadhaar, and cards before LLM inference while preserving original evidence.",
        controls: ["Immutable originalText", "Pre-LLM PII redaction", "XML prompt-injection isolation"],
      },
      {
        id: "correlate",
        step: "03",
        title: "Verified-ID Correlation",
        subtitle: "Sandbox CRM / ERP Lookup",
        layer: "processing",
        details:
          "Matches records strictly via verified customerId, applicationId, phone, or email. Name-only matches route deterministically to ambiguous_needs_review.",
        controls: ["Strict verified-ID match", "Ambiguity triage flag", "Explicit isSandbox boundary"],
      },
      {
        id: "policy",
        step: "04",
        title: "Approved Policy Engine",
        subtitle: "Effective-Date Enforcement",
        layer: "governance",
        details:
          "Retrieves only policies where approvalStatus === 'approved' and effectiveDate <= now <= expiryDate, skipping drafts/expired docs and surfacing conflicts.",
        controls: ["Draft & expiry exclusion", "Conflict detection", "Citation verification gate"],
      },
      {
        id: "actions",
        step: "05",
        title: "4-Tier Action Governance",
        subtitle: "Human Approval & Audit Ledger",
        layer: "governance",
        details:
          "Routes 7-layer structured findings to department queues. Tier 3 CRM write-backs require human approval; Tier 4 Restricted actions are hard-blocked.",
        controls: ["Tier 3 human approval gate", "Tier 4 hard-block guard", "Append-only execution ledger"],
      },
      {
        id: "pulse",
        step: "06",
        title: "Cohort-Safe Customer Pulse",
        subtitle: "Threshold Suppression & QA",
        layer: "storage",
        details:
          "Aggregates tenant-scoped insights with sample sizes, denominators, minimum cohort suppression, and separated automated vs. human QA benchmarks.",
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
    tagline: "Deterministic Bid Engine + 5-Stage Hybrid RAG + 26 RLS Tables",
    statusLabel: "Working Prototype · 57/57 Mock Tests Pass",
    repoUrl: "https://github.com/saidatthasharan/ProcureIQ",
    summary:
      "Decouples deterministic commercial normalization and SHA-256 v2 decision fingerprinting from AI document extraction, enforcing Forced RLS across 26 PostgreSQL tables and 6-subsystem health telemetry.",
    nodes: [
      {
        id: "spa",
        step: "01",
        title: "React 19 Procurement SPA",
        subtitle: "Workspace · Sandbox · AI Lab",
        layer: "ingress",
        details:
          "Three cleanly demarcated surfaces: Operational Procurement Workspace, isolated Procurement Sandbox for what-if testing, and the AI Intelligence Lab.",
        controls: ["Tailwind CSS v4 UI", "Explicit sandbox indicators", "Side-by-side bid matrix"],
      },
      {
        id: "express",
        step: "02",
        title: "Express Isolation Layer",
        subtitle: "JWT RBAC & Security Headers",
        layer: "ingress",
        details:
          "Enforces HS256/RS256/ES256 JWT validation, blocks service_role tokens on client routes, verifies DB-backed org membership, and emits 6-subsystem /api/health truth telemetry.",
        controls: ["isolationGuard.ts", "403 service-role block", "6-subsystem /api/health"],
      },
      {
        id: "rag",
        step: "03",
        title: "5-Stage Hybrid RAG Engine",
        subtitle: "6-Format Quote Extraction",
        layer: "processing",
        details:
          "Extracts supplier quotations and exception flags across disparate vendor documents while binding observations to SHA-256 document version hashes.",
        controls: ["SHA-256 document hashing", "Extraction exception queue", "Vendor clarification loop"],
      },
      {
        id: "deterministic",
        step: "04",
        title: "Deterministic Bid Engine",
        subtitle: "UoM/FX · SLA Gates · SHA-256 v2",
        layer: "governance",
        details:
          "Executes reproducible UoM/FX conversions, mandatory quality/SLA gates, split/single award simulation, and SHA-256 v2 decision fingerprinting.",
        controls: ["Zero LLM arithmetic", "SHA-256 v2 fingerprinting", "3-stage approval reconciliation"],
      },
      {
        id: "boundaries",
        step: "05",
        title: "26 RLS Tables & Private Vault",
        subtitle: "Supabase / Nhost Compatible",
        layer: "storage",
        details:
          "Six logical storage boundaries (B1–B6) backed by 26 Forced RLS tables, 50 policies, 12 indexes, and zero-public-URL private document storage.",
        controls: ["26 Forced RLS tables", "50 RLS policies", "Zero public vault URLs"],
      },
    ],
    guarantees: [
      "57/57 mocked & integration tests pass with 1 truthful opt-in live Nhost skip",
      "Deterministic commercial math eliminates LLM calculation drift on vendor bids",
      "Every supplier document version is immutable and verified via SHA-256 pre/post transfer",
    ],
  },
  {
    id: "revops-iac",
    projectSlug: "revops-iq",
    name: "RevOps IQ (RevPilot AI) Cloud IaC",
    tagline: "Zero-Trust Cloudflare mTLS + AWS ap-south-1 Terraform Topology",
    statusLabel: "IaC Review Package · Nothing Provisioned",
    repoUrl: "https://github.com/saidatthasharan/RevOps_AI_Pilot",
    summary:
      "Production-grade Terraform topology for a 4-agent approval-gated RevOps platform, combining mutual TLS origin authentication, private compute/database subnets, and compile-time deployment gates.",
    nodes: [
      {
        id: "cf",
        step: "01",
        title: "Cloudflare Edge & WAF",
        subtitle: "DNS · Rate Limits · Origin mTLS",
        layer: "ingress",
        details:
          "Proxies browser and Atlassian Jira traffic, enforces WAF and rate limits, caches only /assets/*, and presents RevPilot's Authenticated Origin Pull client certificate.",
        controls: ["Full (Strict) TLS", "Per-hostname AOP client cert", "Static asset-only caching"],
      },
      {
        id: "alb",
        step: "02",
        title: "AWS ALB (:443 mTLS)",
        subtitle: "Cloudflare IPs & Host Verification",
        layer: "ingress",
        details:
          "Public subnet ALB restricted solely to Cloudflare IP ranges, verifying client mTLS certificates and returning 404 for any unapproved Host header.",
        controls: ["TLS 1.2/1.3 + mTLS verify", "Cloudflare SG allowlist", "Strict Host-header routing"],
      },
      {
        id: "ecs",
        step: "03",
        title: "Private ECS Fargate",
        subtitle: "4-Agent Express API + React App",
        layer: "processing",
        details:
          "Same-origin Express API and React bundle in private subnets with zero public IPs, immutable Git-SHA ECR images, Secrets Manager injection, and outbound NAT.",
        controls: ["No public IPs", "Immutable Git-SHA images", "60-case eval & approval gates"],
      },
      {
        id: "rds",
        step: "04",
        title: "Isolated RDS PostgreSQL 16",
        subtitle: "Private DB Subnets + KMS",
        layer: "storage",
        details:
          "Encrypted PostgreSQL 16 in isolated DB subnets with no internet route, forced TLS 5432, per-environment KMS keys, automated backups, and one-off migration tasks.",
        controls: ["No internet route", "Forced TLS 5432", "Environment-scoped KMS keys"],
      },
      {
        id: "gates",
        step: "05",
        title: "Terraform Deployment Gates",
        subtitle: "Pre-Provisioning Safety Checks",
        layer: "governance",
        details:
          "terraform_data.deployment_gates fails plan runs if staging uses non-synthetic data, demo mode is enabled in production, or origin mTLS / release gates are unconfirmed.",
        controls: ["Synthetic staging enforcement", "Checkov + secret scan", "Cost-model sync verification"],
      },
    ],
    guarantees: [
      "Staging and Production run identical Terraform module code verified by scripts/check_consistency.py",
      "Origin mTLS blocks direct ALB bypass even if the load balancer DNS name is discovered",
      "Zero cloud resources provisioned prior to formal founder sign-off on decisions D1–D8",
    ],
  },
  {
    id: "urbana-gov",
    projectSlug: "urbana",
    name: "Urbana Society Governance Model",
    tagline: "5 Governance Pillars · 12 Factors · A–F Scoring & 12-Entity Schema",
    statusLabel: "Pre-Launch · Validated with 10 Hyderabad RWAs",
    repoUrl: "https://urbanatech.in",
    summary:
      "Multi-tenant civic governance architecture built from a 32-user-story PRD and 8 epics to audit, score, and communicate residential society governance transparently.",
    nodes: [
      {
        id: "surfaces",
        step: "01",
        title: "Committee & Resident Surfaces",
        subtitle: "Next.js Multi-Tenant Web",
        layer: "ingress",
        details:
          "Separates RWA managing-committee workflows (evidence uploads, compliance filings, vendor logs) from resident visibility screens (ratings, complaints, governance promises).",
        controls: ["Committee vs. Resident RBAC", "Mixpanel telemetry", "A/B messaging validation"],
      },
      {
        id: "schema",
        step: "02",
        title: "12-Entity Governance Schema",
        subtitle: "PostgreSQL · 8 Epics · 32 Stories",
        layer: "processing",
        details:
          "Normalized relational data model spanning societies, committees, finances, statutory compliance, vendor records, audit evidence, complaints, and governance promises.",
        controls: ["12 normalized entities", "8 functional epics", "32 traceable user stories"],
      },
      {
        id: "scoring",
        step: "03",
        title: "5-Pillar / 12-Factor Engine",
        subtitle: "Evidence-Driven A–F Grading",
        layer: "governance",
        details:
          "Evaluates 12 verifiable governance criteria across 5 pillars—converting raw society evidence into explainable A–F grades with Claude API document assistance.",
        controls: ["5 pillars / 12 factors", "Explainable A–F rubric", "Reviewed with 10 RWAs"],
      },
      {
        id: "tenant",
        step: "04",
        title: "Isolated Society Tenants",
        subtitle: "AWS Cloud & Tenant Separation",
        layer: "storage",
        details:
          "Keeps each society's operational evidence strictly tenant-isolated while exposing standardized governance report cards to authorized stakeholders.",
        controls: ["Strict society isolation", "Evidence provenance trail", "Pilot-ready tenant model"],
      },
    ],
    guarantees: [
      "Validated directly with 10 Residential Welfare Associations in Hyderabad",
      "Every workflow traces back to 32 user stories across 8 functional epics",
      "Pre-launch scope strictly separated from future production society rollouts",
    ],
  },
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "Product Management",
    subtitle: "Discovery, specifications, governance & commercial framing",
    items: [
      "Product Discovery",
      "PRDs & Epics",
      "User Stories",
      "Acceptance Criteria",
      "Backlog Prioritization",
      "Stakeholder Management",
      "Product Lifecycle Management",
      "Change Control (CCB)",
      "Go-to-Market",
    ],
  },
  {
    index: "02",
    title: "Data & Product Analytics",
    subtitle: "Experimentation, telemetry & SLA visibility",
    items: [
      "Mixpanel",
      "A/B Experiments",
      "Power BI",
      "KPI Tracking",
      "SLA Tracking",
      "PostHog",
    ],
  },
  {
    index: "03",
    title: "APIs, Systems & Cloud",
    subtitle: "Full-stack product engineering & cloud infrastructure",
    items: [
      "API Documentation",
      "Postman",
      "Claude API",
      "PostgreSQL",
      "Supabase",
      "Next.js",
      "Node.js",
      "AWS & Terraform",
    ],
  },
  {
    index: "04",
    title: "AI & Automation",
    subtitle: "Agentic workflows, RAG pipelines & safe prototyping",
    items: [
      "Claude Code",
      "Cursor",
      "Replit",
      "Prompt Engineering",
      "RAG Concepts & Pipelines",
      "AI Prototyping",
      "Workflow Automation",
    ],
  },
  {
    index: "05",
    title: "Execution & Design",
    subtitle: "Enterprise delivery tooling & UX collaboration",
    items: [
      "Agile / Scrum",
      "Waterfall Delivery",
      "Sprint Planning",
      "Jira / Atlassian",
      "ClickUp",
      "Figma",
      "SAP",
      "Salesforce CRM",
    ],
  },
  {
    index: "06",
    title: "Domain Expertise",
    subtitle: "Industrial, enterprise SaaS & emerging AI verticals",
    items: [
      "Automotive Powertrain",
      "Fuel Injection Equipment",
      "ECUs & Sensors",
      "Supply Chain Resilience",
      "Enterprise SaaS",
      "Loyalty Platforms (GRAVTY®)",
      "Procurement Intelligence",
      "EdTech & Civic Governance",
    ],
  },
];

export const RECOGNITIONS_AND_CERTIFICATIONS: RecognitionItem[] = [
  {
    year: "2025",
    title: "Target Achiever & Promotion to Assistant Manager",
    issuer: "Bosch India",
    detail: "Promoted to Assistant Manager (Jan 2025) and recognized as Target Achiever for sustained OEM program execution.",
  },
  {
    year: "2024",
    title: "Peer Leader Award",
    issuer: "Bosch India",
    detail: "Recognized for cross-functional leadership across 8–10 engineering and manufacturing SMEs.",
  },
  {
    year: "2023",
    title: "Dronacharya Recognition",
    issuer: "Bosch India",
    detail: "Awarded among six total management recognitions for mentoring, process discipline, and stakeholder impact.",
  },
  {
    year: "Bosch L1",
    title: "Certified Change Manager L1",
    issuer: "Bosch India",
    detail: "Formal change-governance certification supporting 45+ CCB-approved engineering changes and 95% requirement traceability.",
  },
  {
    year: "2021–2025",
    title: "Two Promotions & Six Management Recognitions",
    issuer: "Bosch India",
    detail: "Progressed from Program Management Executive (Jun 2021) → Senior Engineer (Sep 2022) → Assistant Manager (Jan 2025).",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: "B.Tech in Mechanical Engineering",
    institution: "BIHER (Bharath Institute of Higher Education and Research)",
    field: "Core Engineering Foundation",
    note: "Undergraduate engineering foundation supporting powertrain systems, hardware/software coordination, and structured problem solving.",
  },
  {
    degree: "PGDBA (Post Graduate Diploma in Business Administration)",
    institution: "Symbiosis Centre for Distance Learning (SCDL)",
    field: "Business & Commercial Strategy",
    note: "Commercial and management foundation supporting enterprise account stewardship, pricing inputs, and P&L-aware product decisions.",
  },
  {
    degree: "PGP in Market Research",
    institution: "MIT-WPU",
    field: "Discovery & Market Intelligence",
    note: "Structured research methodology applied across customer discovery, RWA validation interviews, and competitive market intelligence.",
  },
];

export const URBANA_GOVERNANCE_PILLARS = [
  {
    pillar: "01 · Financial Transparency",
    weight: "Core Pillar",
    factors: ["Audited maintenance accounts", "Vendor procurement disclosure", "Reserve fund tracking"],
  },
  {
    pillar: "02 · Statutory Compliance",
    weight: "Core Pillar",
    factors: ["RWA registration & AGM cadence", "Fire, lift & safety certificates"],
  },
  {
    pillar: "03 · Grievance & SLA Resolution",
    weight: "Core Pillar",
    factors: ["Complaint turnaround visibility", "Escalation audit trail", "Resident satisfaction signals"],
  },
  {
    pillar: "04 · Committee Accountability",
    weight: "Core Pillar",
    factors: ["Published meeting minutes", "Tracked governance promises"],
  },
  {
    pillar: "05 · Operational & Asset Health",
    weight: "Core Pillar",
    factors: ["Preventive maintenance logs", "Utility & facility uptime records"],
  },
];
