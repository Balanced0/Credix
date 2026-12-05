# Credix

Peer-to-peer financing for Bangladeshi small-business borrowers and everyday individual lenders, built around consented cash-flow assessment, fractional funding in BDT (৳), and Qard Hasan (0% interest) transparency.

Small-business owners in Bangladesh often lack formal collateral or credit bureau histories required by banks, delaying working capital for inventory and equipment. At the same time, everyday savers who want to back real local businesses lack a transparent, risk-structured way to lend directly in small amounts.

---

## Links

- **Live demo:** [`\[VERCEL_URL\]`](https://credix-lovat.vercel.app/)
- **Video pitch:** `[YOUTUBE_URL]`
- **Pitch deck:** `[DRIVE_URL]`

---

## Demo Routes (Static Frontend)

| Route | Description |
| --- | --- |
| `/` | Landing page covering the credit gap, borrower and lender workflows, explainable AI safeguards, Qard Hasan and Shield Fund terms, and SDG alignment. |
| `/borrower` | Interactive 4-step borrower flow: local-only NID/selfie filename KYC check, consent-based financial assessment, Qard Hasan loan application, and repayment dashboard. |
| `/lender` | Lender marketplace and simulated portfolio view with search/region/status filters, consented borrower inspection modal, and fractional BDT commitment controls. |
| `/borrowers` | Directory of 8 simulated Bangladeshi small-business borrowers across Dhaka and district towns with consented cash-flow breakdowns. |
| `/risk-protection` | Voluntary Trust Ladder limits (Levels 1 to 4: `৳1,000` to `৳20,000`), conditional Shield Fund reserve breakdown, and Islamic finance structure notes. |
| `/admin` | Administrator review dashboard featuring a local-state KYC verification queue, human-reviewed AI fraud alerts (no auto-ban), Shield Fund reserve tracking, and Recharts repayment/funding charts. |

---

## Round 1 Scope

**Round 1 = static frontend mockup only.**

- All borrowers, loan requests, KYC results, financial assessments, Shield Fund balances, and repayment charts come strictly from typed local mock files in `src/mock/`.
- Zero API routes, zero server actions, zero middleware, zero database connections, zero authentication libraries, zero `.env` secrets, and zero runtime external network calls (fonts are self-hosted via `@fontsource` packages at build time), per competition rules.
- Full backend, database, KYC provider, and ML pipeline implementation starts **December 11, 2026**.

---

## Planned Architecture (Build Phase)

### Target Stack

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS deployed on Vercel.
- **AI & Risk Service:** Separate Python FastAPI microservice dedicated to document OCR, cash-flow modeling, fraud scoring, and loan matching.
- **Database:** PostgreSQL for transactional loan ledgers, repayment schedules, audit logs, and custody reconciliation.

### Platform Modules (from [PRODUCT.md](PRODUCT.md) Section 14)

1. **User Management:** Borrower and lender registration, authentication, and profiles.
2. **Identity Verification:** Document processing, authorized KYC provider integration, and verification status tracking.
3. **AI Services:** Document extraction, financial analysis, fraud detection, loan matching, and scoped support assistance.
4. **Loan Management:** Applications, eligibility checks, loan listings, and legally reviewed agreements.
5. **Lender Management:** Fractional funding contributions, preferences, and auto-diversification.
6. **Payment Management:** Approved payment-partner disbursements, repayments, receipts, and reconciliation.
7. **Risk Management:** Repayment monitoring, guarantors, conditional Shield Fund administration, and alerts.
8. **Notification System:** Installment reminders, application updates, and payment confirmations.
9. **Admin Dashboard:** Verification queue, fraud alert triage, dispute resolution, and reserve reporting.

### Purpose-Built AI Pipeline (Not a ChatGPT Wrapper)

Credix's AI layer is an independent domain pipeline built to assist human decisions with inspectable evidence:

- **Document Verification:** OCR field extraction paired with deterministic cross-document consistency rules (name, DOB, and address checks) before authorized KYC partner liveness verification.
- **Financial Assessment:** Cash-flow-based repayment capacity model computing net capacity from consented income, regular expenses, and existing obligations with positive and negative factor explanations (no opaque single score).
- **Fraud Monitoring:** Rule and ML anomaly scoring for shared devices, duplicate identities, and altered statements that routes cases to `"Flagged for review"` without automatic bans.
- **Loan Matching:** Constraint-based fractional matching across lender balance, Trust Ladder limits, duration, and diversification preferences.

---

## SDG Alignment

- **Primary target: SDG 8.10** (Expand access to financial services) by lowering entry barriers for unbanked small businesses and enabling everyday individuals to participate from `৳1,000`.
- **Secondary target: SDG 8.3** (Support productive entrepreneurship and MSME growth) by directing working capital toward inventory, equipment, and neighborhood trade across Dhaka and district towns.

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
