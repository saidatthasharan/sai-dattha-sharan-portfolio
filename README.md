# Sai Dattha Sharan I S V — Executive Product & AI Portfolio

Personal portfolio for **Sai Dattha Sharan I S V** — Product Manager, AI Product Builder, B2B SaaS & Enterprise Leader, Founder-Operator, and Technical Program Manager.

## Architecture & Stack

- **Framework**: Next.js 16 (App Router, Static Export via `output: "export"`)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4 + Premium Editorial Minimalism design system
- **Motion**: Framer Motion (`prefers-reduced-motion` aware)
- **Icons**: Lucide React
- **Hosting**: Zero-backend static export configured for Netlify (`netlify.toml` → `out/`)

## Included Routes & Interactive Modules

- `/` — Executive homepage: Hero + Custom Modular Product Operating System signature, Realized vs. Projected Proof Ledger, About narrative, Interactive MyMark Business Ecosystem diagram, filterable 7-Case-Study index, full Career Experience timeline (Chrysalis → Bosch India 3-step progression → Loyalty Juggernaut → Independent AI Products), 4-Audience Hiring Team Lens switcher + Five Operating Principles, Interactive System Architecture Blueprints, 6 Verified Skill Categories, Bosch Recognitions & Education, and Contact + Resume.
- `/work/bosch-india` — Bosch India Enterprise Product Delivery, CCB Governance & Supply Continuity (with Engineering Change Lifecycle, Realized €1.5M vs. Projected ~€10M comparison, and 4-week insolvency recovery)
- `/work/urbana` — Urbana / SocietyIQ Governance Intelligence SaaS (with interactive A–F Governance Scoring Model & 5 Pillars / 12 Factors)
- `/work/procureiq` — ProcureIQ AI Procurement Intelligence (with Quote Normalization Matrix preview & 5-stage Hybrid RAG / 26-RLS-table blueprint)
- `/work/mymark-erp-ops` — MyMark ERP Ops accessible SMB HR & multi-vertical operations software
- `/work/revops-iq` — RevOps IQ / RevPilot AI 4-agent workflow & AWS `ap-south-1` + Cloudflare mTLS Terraform review package
- `/work/ai-lms` — MyMark AI LMS / UPSC Learning Platform (10 product blueprint documents)
- `/work/mymark` — MyMark Business Ecosystem parent brand, Conversation Intelligence, Market Intelligence & CRM
- `/resume` — Print-ready executive resume sheet + 1-page A4 downloadable PDF (`/Sai-Dattha-Sharan-Resume.pdf`)

## Development & Verification

```bash
npm install
npm run dev      # Local development server
npm run lint     # ESLint checks
npx tsc --noEmit # TypeScript type checks
npm run build    # Production static export to out/
```

## Netlify Deployment

Connect `saidatthasharan/sai-dattha-sharan-portfolio` in Netlify. `netlify.toml` automatically sets:
- Build command: `npm run build`
- Publish directory: `out`
- Node version: `22`
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
