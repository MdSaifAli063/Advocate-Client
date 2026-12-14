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
- **Email:** `rcmlawchambers33@gmail.com`

---

## Practice Areas & Capabilities

1. **16 Legal Specializations & Forums Overview:**
   Civil Law, Criminal Law, Cheque Cases (NI Act Sec. 138), Consumer Matters, Commercial Matters, Administrative Law, Labour Matters, Family & Matrimonial Cases, Cyber Crime Cases, MVC Cases (Motor Claims), Legal Opinion, Document Verification, GST & Income Tax Matters, Banking Matters, High Court Representation, and Trial Courts / KAT / All Tribunals.
2. **Pages & Interactive Features:**
   - `/` — Complete Advocate Portfolio, Courts & Forums Matrix, Digital Law Practice Capabilities, Experience Timeline, Client Perspectives, FAQ Accordion, Embedded K.S. Town Chamber Map & Confidential Consultation Request Form.
   - `/articles` — Searchable & category-filterable **Legal Articles & Case Briefings** with full-briefing reading modal (live-synced from Firestore).
   - `/track-enquiry` — **Case Enquiry Tracking & Procedural Docket** portal with live Firestore reference lookup, 5-stage procedural progress pipeline, print docket summary, and WhatsApp direct follow-up.
   - `/admin` — **RCM LAW CHAMBERS Admin Portal** protected by **Firebase Authentication** (`Email/Password`) & **Cloud Firestore** to review consultation bookings (with 1-click docket promotion), manage live case enquiry dockets, and publish/edit legal articles.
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

### Resend Consultation Email & Environment Variables
Consultation form submissions in **Book Appointment & Case Inquiry** post to the built-in Next.js API route `/api/consultation`, which sends formatted case intake emails via **Resend**.

Copy `env.local` to `.env.local` locally or set these in **Vercel Project Settings → Environment Variables**:

| Variable | Required | Description | Default |
| :--- | :--- | :--- | :--- |
| `RESEND_API_KEY` | **Yes** | API key from [Resend Dashboard](https://resend.com/api-keys) | *(Required to send emails)* |
| `RESEND_TO_EMAIL` | Optional | Destination chambers email inbox | `rcmlawchambers33@gmail.com` |
| `RESEND_FROM_EMAIL` | Optional | Sender address (`onboarding@resend.dev` for testing, or verified domain sender like `RCM LAW CHAMBERS <appointments@rcmlawchambers.com>`) | `RCM LAW CHAMBERS <onboarding@resend.dev>` |
| `RESEND_SEND_CLIENT_CONFIRMATION` | Optional | Set `true` after verifying a custom domain in Resend to also send receipt emails to clients | `false` |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | **Yes (Admin/DB)** | Firebase Web App API key from [Firebase Console](https://console.firebase.google.com) | *(Required for Admin & Firestore)* |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | **Yes (Admin/DB)** | Firebase Auth domain (`<project>.firebaseapp.com`) | *(Required for Admin & Firestore)* |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | **Yes (Admin/DB)** | Firebase Project ID | *(Required for Admin & Firestore)* |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Optional | Firebase Storage bucket | *(Optional)* |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Optional | Firebase Messaging sender ID | *(Optional)* |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | **Yes (Admin/DB)** | Firebase Web App ID | *(Required for Admin & Firestore)* |
| `NEXT_PUBLIC_ADMIN_EMAILS` | Optional | Comma-separated allowlist of Admin email addresses permitted in `/admin` | `rcmlawchambers33@gmail.com` |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional | Optional external form endpoint override | `/api/consultation` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | Direct WhatsApp number with country code (digits only) | `919035211338` |
| `NEXT_PUBLIC_SITE_URL` | Optional | Custom canonical domain for OpenGraph metadata (auto-uses `VERCEL_URL` on Vercel) | `https://www.rcmlawchambers.com` |

### Firebase Admin Portal Setup (`/admin`)
1. Open [Firebase Console](https://console.firebase.google.com), create a project, and add a **Web App**.
2. Enable **Authentication → Sign-in method → Email/Password**, and create the Advocate Admin user (`rcmlawchambers33@gmail.com`).
3. Create a **Cloud Firestore** database (Collections used automatically: `articles`, `enquiries`, `consultations`).
4. Paste the security rules from [`firestore.rules`](./firestore.rules) into **Firestore Database → Rules** and publish them.
5. Add the `NEXT_PUBLIC_FIREBASE_*` and `NEXT_PUBLIC_ADMIN_EMAILS` environment variables to `.env.local` (or Vercel Environment Variables).
6. Visit `/admin`, sign in, and create live case dockets or click **Seed Default Articles** if you want starter article briefings editable directly inside Firestore.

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
