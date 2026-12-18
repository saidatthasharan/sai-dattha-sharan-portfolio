# Sai Dattha Sharan I S V — Executive Portfolio

Personal portfolio for **Sai Dattha Sharan I S V** — Founder-Operator, AI Product & Transformation Leader, and Enterprise Technology Program Manager.

## Architecture & Stack

- **Framework**: Next.js 16 (App Router, Static Export via `output: "export"`)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4 + Swiss Editorial Monograph design tokens
- **Motion**: Framer Motion (reduced-motion aware)
- **Icons**: Lucide React
- **Hosting**: Zero-backend static export configured for Netlify (`netlify.toml` → `out/`)

## Included Sections & Routes

- `/` — Flagship executive portfolio (Hero + Verified Proof Ledger, Executive Profile & Operating Principles, Experience Timeline & Verified Achievements, 5 Featured Case Studies, Interactive System Architecture Inspector, Capabilities Matrix, Contact & Structured Inquiry Composer)
- `/work/mymark` — MyMark Business Technology & AI SaaS Ecosystem
- `/work/urbana` — Urbana Residential Society Governance Intelligence Platform
- `/work/procureiq` — ProcureIQ AI-Assisted Procurement Intelligence
- `/work/revops-iq` — RevOps IQ (RevPilot AI) Revenue Operations & AWS Terraform IaC
- `/work/mymark-erp-ops` — MyMark ERP Ops SMB Operations & Workforce Software
- `/resume` — Print-ready Swiss editorial executive resume + downloadable PDF (`/Sai-Dattha-Sharan-Resume.pdf`)

## Development & Verification

```bash
npm install
npm run dev      # Local development server
npm run lint     # ESLint checks
npx tsc --noEmit # TypeScript type checks
npm run build    # Production static export to out/
```

## Netlify Deployment

Connect this GitHub repository in Netlify. `netlify.toml` automatically sets:
- Build command: `npm run build`
- Publish directory: `out`
- Node version: `22`
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
