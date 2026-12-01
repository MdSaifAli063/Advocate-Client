# RCM LAW CHAMBERS — Adv. R. Chidananda Murthy

A high-contrast **Black, White, Grey & Antique Gold** digital law practice platform built with Next.js 16 (App Router, Turbopack) for **Adv. R. Chidananda Murthy (B.A., LL.B., Advocate High Court)**, Founder of **RCM LAW CHAMBERS — Advocates & Legal Consultants**.

---

## Chambers Overview

- **Advocate:** Adv. R. Chidananda Murthy (`B.A., LL.B.`, Advocate High Court)
- **Law Firm:** RCM LAW CHAMBERS — Advocates & Legal Consultants
- **Experience:** 6–7 Years Practice
- **Courts & Forums:** All Trial Courts, All Tribunals, KAT (Karnataka Administrative & Appellate Tribunal), and High Court
- **Chambers Address:** 2nd Floor, Opp. Shrike Bus Stop, K.S. Town, Bengaluru – 560060
- **Phone / WhatsApp:** `+91 90352 11338`
- **Email:** `rclawchambers33@gmail.com`

---

## Practice Areas & Capabilities

1. **16 Legal Specializations & Forums Overview:**
   Civil Law, Criminal Law, Cheque Cases (NI Act Sec. 138), Consumer Matters, Commercial Matters, Administrative Law, Labour Matters, Family & Matrimonial Cases, Cyber Crime Cases, MVC Cases (Motor Claims), Legal Opinion, Document Verification, GST & Income Tax Matters, Banking Matters, High Court Representation, and Trial Courts / KAT / All Tribunals.
2. **Pages & Interactive Features:**
   - `/` — Complete Advocate Portfolio, Courts & Forums Matrix, Digital Law Practice Capabilities, Experience Timeline, Client Perspectives, FAQ Accordion, Embedded K.S. Town Chamber Map & Confidential Consultation Request Form.
   - `/articles` — Searchable & category-filterable **Legal Articles & Case Briefings** with full-briefing reading modal.
   - `/track-enquiry` — **Case Enquiry Tracking & Procedural Docket** portal with reference search (`RCM-2026-104`, `RCM-2026-119`, etc.), 5-stage procedural progress pipeline, print docket summary, and WhatsApp direct follow-up.
   - **Direct Contact Floating Widget** — Black, White & Gold quick WhatsApp contact action with *"Direct Contact with Advocate"* hover prompt.
3. **Compliance & SEO:** Bar Council of India compliant informational disclaimers, JSON-LD `LegalService` structured data, dynamic `metadataBase` for Vercel URLs, OpenGraph metadata, and custom RCM LAW CHAMBERS gold-crest favicons.

---

## Tech Stack

- **Framework:** Next.js `16.3.8` (App Router, Turbopack)
- **Language:** TypeScript (`strict: true`)
- **Styling & Icons:** Tailwind CSS v4, Lucide React, Framer Motion
- **Forms & Notifications:** React Hook Form, Zod, Sonner
- **Typography:** Cormorant Garamond & Inter via `next/font/google`

---

## Deploying to Vercel

This Next.js application lives inside the `client-server` directory.

### Option 1: Vercel Dashboard (Recommended)
1. Import the Git repository in the [Vercel Dashboard](https://vercel.com/new).
2. Under **Configure Project → Root Directory**, click **Edit** and select **`client-server`**.
3. Keep **Framework Preset** as **Next.js** (automatically detected via `vercel.json`).
4. Add any optional environment variables below, then click **Deploy**.

### Option 2: Vercel CLI
```bash
cd client-server
npx vercel        # Preview deployment
npx vercel --prod # Production deployment
```

### Optional Environment Variables
Set these in **Vercel Project Settings → Environment Variables** (or copy `env.local` to `.env.local` locally):

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional Formspree / Web3Forms / API URL for live email forwarding | *(Simulated chamber docket mode)* |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Direct WhatsApp number with country code (digits only) | `919035211338` |
| `NEXT_PUBLIC_SITE_URL` | Custom canonical domain for OpenGraph metadata (optional; auto-uses `VERCEL_URL` on Vercel) | `https://rcmlawchambers.in` |

---

## Local Development

```bash
cd client-server
pnpm install   # or: npm install
pnpm dev       # starts dev server at http://localhost:3000
pnpm lint      # runs ESLint & Next.js checks
pnpm build     # compiles production bundle & static routes
pnpm start     # serves production build locally
```
