import Link from "next/link";
import { formatBDT } from "@/lib/format-bdt";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoIcon,
  ShieldCheckIcon,
} from "./Icons";

const BORROWER_STEPS = [
  {
    step: "1. Verify",
    detail:
      "Upload NID front/back and selfie for OCR extraction and authorized partner liveness checks.",
  },
  {
    step: "2. Assess",
    detail:
      "Consent to cash-flow analysis so Credix summarizes income, expenses, and repayment capacity.",
  },
  {
    step: "3. Apply",
    detail:
      "Request principal within assessed capacity, review your risk-based annual interest rate, and optionally add a guarantor.",
  },
  {
    step: "4. Repay",
    detail:
      "Receive funds via approved custody channels and follow a transparent monthly principal-plus-interest schedule.",
  },
];

const LENDER_STEPS = [
  {
    step: "1. Browse",
    detail:
      "Inspect verified borrower businesses, risk-based interest rates, consented capacity, and guarantor status.",
  },
  {
    step: "2. Contribute fractionally",
    detail:
      "Fund a portion of a loan (for example ৳5,000 of a ৳20,000 request) and preview expected interest return.",
  },
  {
    step: "3. Auto-diversify",
    detail:
      "Distribute funds across multiple borrowers within your voluntary Trust Ladder limit.",
  },
  {
    step: "4. Track",
    detail:
      "Follow funding progress, proportional ownership %, interest earned, and repayments on one ledger.",
  },
];

const AI_MODULES = [
  {
    title: "Verification",
    description:
      "Extracts NID fields with OCR and flags mismatched names, dates, or unclear images before authorized partner KYC.",
  },
  {
    title: "Assessment",
    description:
      "Summarizes consented income, expenses, and obligations and recommends a risk-based rate (10% to 16%) with explicit factors instead of an opaque score.",
  },
  {
    title: "Fraud monitoring",
    description:
      "Detects shared-device patterns or altered statements and marks cases Flagged for review by a human reviewer, with no automatic bans.",
  },
  {
    title: "Matching",
    description:
      "Suggests open requests aligned with each lender's available balance, target diversification, and Trust Ladder cap.",
  },
];

const TRUST_SAFEGUARDS = [
  {
    title: "KYC via authorized partners",
    detail:
      "Identity and selfie liveness verification run through authorized verification services, backed by human review for edge cases.",
    badge: "Partner verified (demo)",
  },
  {
    title: "Lender interest & separate 2% platform fee",
    detail:
      "Lenders earn interest; Credix earns a separate 2% platform fee. Borrowers see interest and the separate platform fee clearly before signing.",
    badge: "Transparent pricing",
  },
  {
    title: "Explainable risk-based pricing",
    detail:
      "Simple interest (for example 10% to 16% annually) is set with visible cash-flow and tenure factors, never hidden compounding charges.",
    badge: "Simple interest",
  },
  {
    title: "Shield Fund (partial, not guaranteed)",
    detail:
      "A conditional reserve may partially compensate eligible losses, but it can run out of money and is never guaranteed protection.",
    badge: "Conditional reserve",
  },
];

export function LandingPage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1) Hero */}
      <section aria-labelledby="hero-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
        <div className="lg:col-span-7 space-y-5">
          <h1
            id="hero-heading"
            className="display-headline"
            style={{ color: "var(--ink-primary)" }}
          >
            Peer-to-peer financing for Bangladeshi small businesses and everyday lenders.
          </h1>
          <p
            className="text-base sm:text-lg max-w-[65ch]"
            style={{ color: "var(--ink-secondary)" }}
          >
            Credix connects verified micro-merchants who lack formal collateral with everyday individual lenders who contribute fractionally from ৳1,000 and earn risk-based simple interest.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/borrower"
              className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium transition-colors"
              style={{
                backgroundColor: "var(--brand-primary)",
                color: "var(--brand-on-primary)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Try as Borrower
            </Link>
            <Link
              href="/lender"
              className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium border transition-colors"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Try as Lender
            </Link>
          </div>
        </div>

        {/* Worked Ledger Example */}
        <aside
          aria-label="Illustrative fractional loan example"
          className="lg:col-span-5 border p-5 space-y-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div
            className="flex items-center justify-between gap-2 pb-3 border-b"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <div>
              <p className="text-xs font-medium" style={{ color: "var(--ink-muted)" }}>
                Illustrative example (6 months · 12%/yr)
              </p>
              <p className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                Rahim&apos;s inventory loan · Mirpur-10, Dhaka
              </p>
            </div>
            <span
              className="font-mono-code text-xs px-2 py-0.5"
              style={{
                backgroundColor: "var(--bg-subtle)",
                color: "var(--ink-secondary)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              Demo data
            </span>
          </div>

          <dl className="divide-y text-sm" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="py-2 flex items-center justify-between gap-4">
              <dt style={{ color: "var(--ink-secondary)" }}>Principal (4 × ৳5,000)</dt>
              <dd className="font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                {formatBDT(20_000)}
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
              <dt style={{ color: "var(--ink-secondary)" }}>Simple interest (12%/yr, 6 mo)</dt>
              <dd className="font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                {formatBDT(1_200, { decimals: 2 })}
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
              <dt style={{ color: "var(--ink-secondary)" }}>Monthly installment (6 mo)</dt>
              <dd className="font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                {formatBDT(3_533.33, { decimals: 2 })}
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
              <dt style={{ color: "var(--ink-secondary)" }}>Platform fee (2%, separate)</dt>
              <dd className="font-medium tabular-nums" style={{ color: "var(--ink-secondary)" }}>
                {formatBDT(400, { decimals: 2 })}
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* 2) Problem */}
      <section
        aria-labelledby="problem-heading"
        className="border p-6 sm:p-8 space-y-6"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="space-y-1.5">
          <h2
            id="problem-heading"
            className="section-heading"
            style={{ color: "var(--ink-primary)" }}
          >
            Why borrowing and lending remain disconnected
          </h2>
          <p className="text-sm max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
            Credit access breaks down on both sides of the local economy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="p-5 border flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border-subtle)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="space-y-3">
              <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                Small-business borrowers without collateral or credit files
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                Neighborhood grocers, tailors, poultry farms, and workshops across Bangladesh generate steady daily cash flow, yet banks often require formal collateral, established credit history, and lengthy paperwork.
              </p>
            </div>
            <div
              className="p-3 border space-y-1"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <p className="text-xs font-medium leading-relaxed" style={{ color: "var(--ink-primary)" }}>
                MSMEs in Bangladesh face a $2.8 billion financing gap, and nearly 30% of rural households still borrow from informal lenders.
              </p>
              <p className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Source: IFC (2023); InM &amp; Bangladesh Bank, Comprehensive Rural Finance Study (2026)
              </p>
            </div>
          </div>

          <div
            className="p-5 border flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border-subtle)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="space-y-3">
              <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                Everyday savers with no simple way to lend directly
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                Individuals willing to commit modest amounts (৳1,000 to ৳20,000) to real businesses lack a structured platform that verifies borrower identity, explains repayment capacity, and lets them spread risk across multiple borrowers.
              </p>
            </div>
            <div
              className="p-3 border space-y-1"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <p className="text-xs font-medium leading-relaxed" style={{ color: "var(--ink-primary)" }}>
                44.7% of adults already use mobile financial services, but only 28.8% hold a bank account, so most savers are digital yet have no formal way to put money to work.
              </p>
              <p className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Source: Bangladesh Bank, National Financial Inclusion Survey 2025
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3) How it works */}
      <section aria-labelledby="how-it-works-heading" className="space-y-6">
        <div className="space-y-1.5">
          <h2
            id="how-it-works-heading"
            className="section-heading"
            style={{ color: "var(--ink-primary)" }}
          >
            How Credix works
          </h2>
          <p className="text-sm max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
            Clear four-stage workflows for both sides, with transparent records at every handoff.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Borrower Column */}
          <div
            className="border p-5 sm:p-6 flex flex-col justify-between gap-5"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="space-y-4">
              <div
                className="flex items-center justify-between gap-2 pb-3 border-b"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                  For Borrowers
                </h3>
                <span className="text-xs font-medium" style={{ color: "var(--brand-text)" }}>
                  Verify · Assess · Apply · Repay
                </span>
              </div>

              <ol className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                {BORROWER_STEPS.map((item) => (
                  <li key={item.step} className="py-3 space-y-1" style={{ borderColor: "var(--border-subtle)" }}>
                    <p className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                      {item.step}
                    </p>
                    <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <Link
              href="/borrower"
              className="inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-medium"
              style={{
                backgroundColor: "var(--brand-primary)",
                color: "var(--brand-on-primary)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Try as Borrower
            </Link>
          </div>

          {/* Lender Column */}
          <div
            className="border p-5 sm:p-6 flex flex-col justify-between gap-5"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="space-y-4">
              <div
                className="flex items-center justify-between gap-2 pb-3 border-b"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                  For Lenders
                </h3>
                <span className="text-xs font-medium" style={{ color: "var(--navy-primary)" }}>
                  Browse · Contribute · Diversify · Track
                </span>
              </div>

              <ol className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                {LENDER_STEPS.map((item) => (
                  <li key={item.step} className="py-3 space-y-1" style={{ borderColor: "var(--border-subtle)" }}>
                    <p className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                      {item.step}
                    </p>
                    <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <Link
              href="/lender"
              className="inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-medium border"
              style={{
                backgroundColor: "var(--bg-subtle)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Try as Lender
            </Link>
          </div>
        </div>
      </section>

      {/* 4) AI that explains itself */}
      <section aria-labelledby="ai-explains-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-3">
          <h2
            id="ai-explains-heading"
            className="section-heading"
            style={{ color: "var(--ink-primary)" }}
          >
            AI that explains itself
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
            AI reduces manual friction, never accountability. Every automated summary and interest rate recommendation displays its underlying evidence, and human review stays available for any applicant or lender dispute.
          </p>
          <div
            className="inline-flex items-start gap-2 p-3 text-xs border"
            style={{
              backgroundColor: "var(--status-info-tint)",
              color: "var(--status-info-ink)",
              borderColor: "var(--status-info)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <InfoIcon className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              Human review is required before high-impact rejections or account restrictions.
            </span>
          </div>
        </div>

        <div
          className="lg:col-span-8 border grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-px"
          style={{
            backgroundColor: "var(--border-subtle)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
          }}
        >
          {AI_MODULES.map((mod) => (
            <div
              key={mod.title}
              className="p-5 space-y-2"
              style={{ backgroundColor: "var(--bg-surface)" }}
            >
              <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                {mod.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                {mod.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5) Trust & safety */}
      <section
        aria-labelledby="trust-safety-heading"
        className="border p-6 sm:p-8 space-y-6"
        style={{
          backgroundColor: "var(--navy-tint)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="h-5 w-5" style={{ color: "var(--navy-ink)" }} />
              <h2
                id="trust-safety-heading"
                className="section-heading"
                style={{ color: "var(--navy-ink)" }}
              >
                Trust &amp; safety structure
              </h2>
            </div>
            <p className="text-sm max-w-[65ch]" style={{ color: "var(--navy-ink)" }}>
              Lenders earn interest; Credix earns a separate 2% platform fee. Clear rules govern verification, pricing, and conditional reserves.
            </p>
          </div>

          <Link
            href="/risk-protection"
            className="inline-flex items-center justify-center min-h-[44px] px-4 text-xs font-medium border shrink-0"
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--ink-primary)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            View Trust Ladder &amp; Reserve details
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRUST_SAFEGUARDS.map((item) => (
            <div
              key={item.title}
              className="p-4 sm:p-5 border space-y-2"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                  {item.title}
                </h3>
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    color: "var(--ink-secondary)",
                    borderColor: "var(--border-default)",
                    borderRadius: "var(--radius-xs)",
                  }}
                >
                  {item.title.includes("Shield") ? (
                    <AlertTriangleIcon className="h-3.5 w-3.5" style={{ color: "var(--status-warning)" }} />
                  ) : (
                    <CheckCircleIcon className="h-3.5 w-3.5" style={{ color: "var(--status-success)" }} />
                  )}
                  {item.badge}
                </span>
              </div>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6) Impact (SDG 8.10, 8.3, and 9.3) */}
      <section aria-labelledby="impact-heading" className="space-y-5">
        <div className="space-y-1.5">
          <h2
            id="impact-heading"
            className="section-heading"
            style={{ color: "var(--ink-primary)" }}
          >
            Expected impact &amp; SDG alignment
          </h2>
          <p className="text-sm max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
            Credix aligns with three measurable UN SDG targets for Bangladesh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article
            className="border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono-code text-xs font-semibold px-2.5 py-1 border"
                  style={{
                    backgroundColor: "var(--brand-tint)",
                    color: "var(--brand-ink)",
                    borderColor: "var(--brand-primary)",
                    borderRadius: "var(--radius-xs)",
                  }}
                >
                  SDG 8.10
                </span>
                <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Financial inclusion
                </span>
              </div>
              <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                Expand access to financial services
              </h3>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                Credix widens credit and direct lending access by replacing collateral hurdles with consented cash-flow verification and ৳1,000 fractional participation.
              </p>
            </div>
            <div
              className="p-3 border space-y-1"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <p className="text-xs font-medium leading-relaxed" style={{ color: "var(--ink-primary)" }}>
                Only 28.8% of Bangladeshi adults have a bank account; 35.5% have no formal financial account at all.
              </p>
              <p className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Source: Bangladesh Bank, National Financial Inclusion Survey 2025.
              </p>
            </div>
          </article>

          <article
            className="border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono-code text-xs font-semibold px-2.5 py-1 border"
                  style={{
                    backgroundColor: "var(--accent-tint)",
                    color: "var(--accent-ink)",
                    borderColor: "var(--accent-primary)",
                    borderRadius: "var(--radius-xs)",
                  }}
                >
                  SDG 8.3
                </span>
                <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  MSME productivity
                </span>
              </div>
              <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                Support entrepreneurship and MSME growth
              </h3>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                Credix channels working capital for inventory, sewing equipment, poultry feed, and repair tools directly to small-business owners in Dhaka and district towns.
              </p>
            </div>
            <div
              className="p-3 border space-y-1"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <p className="text-xs font-medium leading-relaxed" style={{ color: "var(--ink-primary)" }}>
                CMSMEs employ ~87% of Bangladesh&apos;s workforce and contribute ~25% of GDP.
              </p>
              <p className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Source: ILO Bangladesh, 2023.
              </p>
            </div>
          </article>

          <article
            className="border p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono-code text-xs font-semibold px-2.5 py-1 border"
                  style={{
                    backgroundColor: "var(--status-info-tint)",
                    color: "var(--status-info-ink)",
                    borderColor: "var(--status-info)",
                    borderRadius: "var(--radius-xs)",
                  }}
                >
                  SDG 9.3
                </span>
                <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Small-enterprise credit
                </span>
              </div>
              <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                Access to credit for small-scale enterprises
              </h3>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                Credix gives informal micro and small businesses without collateral or bank history a path to working-capital loans, funded by many small lenders instead of one institution.
              </p>
            </div>
            <div
              className="p-3 border space-y-1"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <p className="text-xs font-medium leading-relaxed" style={{ color: "var(--ink-primary)" }}>
                ~80% of CMSMEs operate informally, which locks most out of formal bank credit.
              </p>
              <p className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Source: ILO Bangladesh, 2023.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
