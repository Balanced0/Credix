"use client";

import { useState } from "react";
import { formatBDT } from "@/lib/format-bdt";
import { SHIELD_FUND_SNAPSHOT, TRUST_LADDER_LEVELS } from "@/mock";
import { AlertTriangleIcon, CheckCircleIcon, ShieldCheckIcon } from "./Icons";

const LENDING_STRUCTURE_NOTES = [
  {
    term: "Simple-interest loans",
    meaning:
      "Borrowers pay risk-based simple interest (for example 10% to 16% annually), calculated cleanly across the loan tenure with no compounding penalties.",
  },
  {
    term: "2% platform fee (separate)",
    meaning:
      "Credix charges a separate 2% platform servicing fee (৳400.00 on a ৳20,000 loan), kept distinct from borrower installments and lender interest payouts.",
  },
  {
    term: "Authorized custody & settlement",
    meaning:
      "Funds move only through licensed banking and payment partners under separated accounting between user funds and platform revenue.",
  },
  {
    term: "Conditional Shield Fund",
    meaning:
      "A partial protection reserve governed by written eligibility rules; it can be depleted and never guarantees lender principal or interest recovery.",
  },
  {
    term: "Verified Guarantor",
    meaning:
      "Borrowers may attach an optional verified guarantor who completes KYC and signs legally enforceable consent.",
  },
];

export function RiskProtectionClient() {
  const [selectedLevel, setSelectedLevel] = useState<number>(3);
  const currentTier =
    TRUST_LADDER_LEVELS.find((item) => item.level === selectedLevel) ??
    TRUST_LADDER_LEVELS[2];

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="page-title" style={{ color: "var(--ink-primary)" }}>
          Trust Ladder, Shield Fund &amp; Structure
        </h1>
        <p className="text-sm sm:text-base max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
          Credix combines fractional lending limits, optional verified guarantors, and a conditional reserve fund. None of these measures eliminate the risk of borrower default.
        </p>
      </header>

      {/* Interactive Trust Ladder Stepper */}
      <section
        aria-label="Voluntary Trust Ladder per-loan contribution limits"
        className="border p-5 space-y-5"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="section-heading" style={{ color: "var(--ink-primary)" }}>
              Voluntary Trust Ladder (Levels 1 to 4)
            </h2>
            <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
              Select a level to inspect how lenders phase their maximum contribution per loan request.
            </p>
          </div>
          <span
            className="px-2.5 py-1 text-xs font-medium tabular-nums"
            style={{
              backgroundColor: "var(--accent-tint)",
              color: "var(--accent-ink)",
              border: "1px solid var(--accent-primary)",
              borderRadius: "var(--radius-xs)",
            }}
          >
            Selected cap: {formatBDT(currentTier.contributionLimitBDT)} / loan
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TRUST_LADDER_LEVELS.map((tier) => {
            const active = tier.level === selectedLevel;
            return (
              <button
                key={tier.level}
                type="button"
                onClick={() => setSelectedLevel(tier.level)}
                aria-pressed={active}
                className="text-left p-4 border space-y-2 transition-colors"
                style={{
                  backgroundColor: active ? "var(--accent-tint)" : "var(--bg-subtle)",
                  borderColor: active ? "var(--accent-primary)" : "var(--border-default)",
                  borderRadius: "var(--radius-md)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center justify-center w-7 h-7 text-xs font-semibold"
                    style={{
                      backgroundColor: active ? "var(--accent-primary)" : "var(--bg-surface)",
                      color: active ? "#FFFFFF" : "var(--ink-primary)",
                      border: "1px solid var(--border-default)",
                      borderRadius: "var(--radius-full)",
                    }}
                  >
                    L{tier.level}
                  </span>
                  {active && <CheckCircleIcon style={{ color: "var(--accent-ink)" }} />}
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: active ? "var(--accent-ink)" : "var(--ink-muted)" }}>
                    {tier.title}
                  </p>
                  <p className="text-lg font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                    {formatBDT(tier.contributionLimitBDT)}
                  </p>
                </div>
                <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                  {tier.eligibilitySummary}
                </p>
              </button>
            );
          })}
        </div>

        <div
          className="flex items-start gap-2.5 p-3.5 text-xs border"
          style={{
            backgroundColor: "var(--status-warning-tint)",
            color: "var(--status-warning-ink)",
            borderColor: "var(--status-warning)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <AlertTriangleIcon className="h-4 w-4 shrink-0 mt-0.5" />
          <p>
            Successful previous repayments are never treated as a guarantee of future repayment. Eligibility depends on verification, platform rules, and your own voluntary risk preferences.
          </p>
        </div>
      </section>

      {/* Conditional Shield Fund Reserve Breakdown */}
      <section
        aria-label="Conditional Shield Fund reserve snapshot"
        className="border p-5 space-y-4"
        style={{
          backgroundColor: "var(--navy-tint)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="flex items-center gap-2">
          <ShieldCheckIcon className="h-5 w-5" style={{ color: "var(--navy-ink)" }} />
          <h2 className="section-heading" style={{ color: "var(--navy-ink)" }}>
            Conditional Shield Fund / Protection Reserve
          </h2>
        </div>

        <p className="text-sm max-w-[65ch]" style={{ color: "var(--navy-ink)" }}>
          {SHIELD_FUND_SNAPSHOT.policySummary}
        </p>

        <div
          className="border p-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <dl className="divide-y text-sm" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt style={{ color: "var(--ink-secondary)" }}>Simulated reserve fund balance</dt>
              <dd className="font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                {formatBDT(SHIELD_FUND_SNAPSHOT.reserveBalanceBDT, { decimals: 2 })}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
              <dt style={{ color: "var(--ink-secondary)" }}>Example eligible claim</dt>
              <dd className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                {formatBDT(SHIELD_FUND_SNAPSHOT.exampleEligibleClaimBDT, { decimals: 2 })}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
              <dt style={{ color: "var(--ink-secondary)" }}>Maximum possible payment (subject to fund rules)</dt>
              <dd className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                {formatBDT(SHIELD_FUND_SNAPSHOT.exampleEligibleClaimBDT, { decimals: 2 })}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4 font-semibold" style={{ borderColor: "var(--border-subtle)" }}>
              <dt style={{ color: "var(--ink-primary)" }}>Remaining reserve after claim</dt>
              <dd className="tabular-nums" style={{ color: "var(--brand-text)" }}>
                {formatBDT(SHIELD_FUND_SNAPSHOT.remainingAfterExampleBDT, { decimals: 2 })}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Lending & Legal Structure Notes */}
      <section aria-label="Conventional lending and regulatory structure notes" className="space-y-3">
        <h2 className="section-heading" style={{ color: "var(--ink-primary)" }}>
          Pricing &amp; Legal Structure Notes
        </h2>
        <p className="text-sm max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
          Before live deployment, interest disclosures, platform fee handling, and reserve rules require formal regulatory and legal review.
        </p>
        <div
          className="border divide-y"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
          }}
        >
          {LENDING_STRUCTURE_NOTES.map((row) => (
            <div
              key={row.term}
              className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="sm:col-span-3 font-semibold text-sm" style={{ color: "var(--navy-primary)" }}>
                {row.term}
              </div>
              <div className="sm:col-span-9 text-sm" style={{ color: "var(--ink-secondary)" }}>
                {row.meaning}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
