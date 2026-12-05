# Credix

Peer-to-peer financing for Bangladeshi small-business borrowers and everyday individual lenders, built around consented cash-flow assessment, risk-based simple interest, fractional funding in BDT (৳), and a separate 2% platform fee.

Small-business owners in Bangladesh often lack formal collateral or credit bureau histories required by banks, delaying working capital for inventory and equipment. At the same time, everyday savers who want to back real local businesses lack a transparent, risk-structured way to lend directly in small amounts and earn interest.

---

## Links

- **Live demo:** [`\[VERCEL_URL\]`](https://credix-lovat.vercel.app/)
- **Video pitch:** [`\[YOUTUBE_URL\]`](https://youtu.be/uicrfq-ofSw?si=hVTP2zZ6NNCDhJXV)
- **Pitch deck:** [`\[DRIVE_URL\]`](https://drive.google.com/file/d/1UhXakoYWHQGple76IYHe1TRExY4CbELb/view?usp=sharing)

---

## Demo Routes (Static Frontend)

| Route | Description |
| --- | --- |
| `/` | Landing page covering the credit gap, borrower and lender workflows, explainable AI safeguards, conventional interest and Shield Fund terms, and SDG alignment. |
| `/borrower` | Interactive 4-step borrower flow: local-only NID/selfie filename KYC check, consent-based financial assessment, risk-based simple-interest loan application (separate 2% platform fee), and principal/interest repayment dashboard. |
| `/lender` | Lender marketplace, active portfolio ledger (interest earned, expected returns, proportional ownership %), auto-diversify blended return preview, and fractional BDT commitment modal. |
| `/borrowers` | Directory of 8 simulated Bangladeshi small-business borrowers across Dhaka and district towns with consented cash-flow breakdowns. |
| `/risk-protection` | Voluntary Trust Ladder limits (Levels 1 to 4: `৳1,000` to `৳20,000`), conditional Shield Fund reserve breakdown, and conventional pricing/legal structure notes. |
| `/admin` | Administrator review dashboard featuring a local-state KYC verification queue, human-reviewed AI fraud alerts (no auto-ban), Shield Fund reserve tracking, and Recharts repayment/funding charts. |

---

## Business Model (Conventional P2P)

- **Lenders earn risk-based simple interest:** The AI assessment recommends a borrower's annual simple interest rate (for example, 10% to 16%/yr) with explicit cash-flow and tenure factors. Monthly installment = `(principal + simple interest) / months`.
- **Credix earns a separate 2% platform fee:** Shown as its own line item (for example, `৳400` on a `৳20,000` loan) and never hidden inside borrower interest installments.
- **Conditional Shield Fund:** Funded from an allocated portion of platform revenue to offer partial, rule-based reserve coverage; it can run out of funds and is never guaranteed protection.

---

## Round 1 Scope

**Round 1 = static frontend mockup only.**

- All borrowers, loan requests, KYC results, financial assessments, interest calculations, Shield Fund balances, and repayment charts come strictly from typed local mock files in `src/mock/`.
- Zero API routes, zero server actions, zero middleware, zero database connections, zero authentication libraries, zero `.env` secrets, and zero runtime external network calls (fonts are self-hosted via `@fontsource` packages at build time), per competition rules.
- Full backend, database, KYC provider, and ML pipeline implementation starts **December 11, 2026**.

---

## Planned Architecture (Build Phase)

### Target Stack

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS deployed on Vercel.
- **AI & Risk Service:** Separate Python FastAPI microservice dedicated to document OCR, cash-flow modeling, risk pricing, fraud scoring, and loan matching.
- **Database:** PostgreSQL for transactional loan ledgers, repayment schedules, audit logs, and custody reconciliation.

### Platform Modules (from [PRODUCT.md](PRODUCT.md) Section 14)

1. **User Management:** Borrower and lender registration, authentication, and profiles.
2. **Identity Verification:** Document processing, authorized KYC provider integration, and verification status tracking.
3. **AI Services:** Document extraction, financial analysis, risk-based rate recommendation, fraud detection, and loan matching.
4. **Loan Management:** Applications, eligibility checks, loan listings, and legally reviewed agreements.
5. **Lender Management:** Fractional funding contributions, preferences, and auto-diversification.
6. **Payment Management:** Approved payment-partner disbursements, repayments, receipts, and reconciliation.
7. **Risk Management:** Repayment monitoring, guarantors, conditional Shield Fund administration, and alerts.
8. **Notification System:** Installment reminders, application updates, and payment confirmations.
9. **Admin Dashboard:** Verification queue, fraud alert triage, dispute resolution, and reserve reporting.

### Purpose-Built AI Pipeline (Not a ChatGPT Wrapper)

Credix's AI layer is an independent domain pipeline built to assist human decisions with inspectable evidence:

- **Document Verification:** OCR field extraction paired with deterministic cross-document consistency rules (name, DOB, and address checks) before authorized KYC partner liveness verification.
- **Financial Assessment & Pricing:** Cash-flow-based repayment capacity model computing net capacity and recommending a risk-based simple-interest rate from consented income, regular expenses, and existing obligations with positive and negative factor explanations (no opaque single score).
- **Fraud Monitoring:** Rule and ML anomaly scoring for shared devices, duplicate identities, and altered statements that routes cases to `"Flagged for review"` without automatic bans.
- **Loan Matching:** Constraint-based fractional matching across lender balance, Trust Ladder limits, duration, and diversification preferences.

---

## SDG Alignment

- **Primary target: SDG 8.10** (Expand access to financial services) by lowering entry barriers for unbanked small businesses and enabling everyday individuals to participate from `৳1,000`.
- **Secondary target: SDG 8.3** (Support productive entrepreneurship and MSME growth) by directing working capital toward inventory, equipment, and neighborhood trade across Dhaka and district towns.
- **Secondary target: SDG 9.3** (Access to credit for small-scale enterprises) by giving informal micro and small businesses without collateral or bank history a path to working-capital loans funded by many small lenders.

---

## Team

- MD. Alvi Chowdhury
- Ishfak Mahbub Samin
- Naimur Mostafiz Nuder
- Monoranjan Rajbongshi

---

## AI Tools Used (Rule 7.2)

- **Google Antigravity:** Used for code generation, refactoring, and static verification workflows.
- **OpenAI Codex:** Used for code generation assistance.
- **antislop (`miqdadbadjuber/anti-slop`):** Used to enforce UI quality, contrast, accessibility, and anti-placeholder copy rules.

---

## Running Locally

```bash
npm install
npm run dev
```

To build the static export (`out/`):

```bash
npm run build
```

---

## License

[MIT](LICENSE)
