"use client";

import { useState, type FormEvent } from "react";
import { formatBDT, formatBDTScaleHelper } from "@/lib/format-bdt";
import { calculateLoanBreakdown } from "@/lib/loan-math";
import { DEMO_FINANCIAL_ASSESSMENT } from "@/mock";
import { AlertTriangleIcon, CheckCircleIcon, InfoIcon } from "../Icons";

export interface LoanApplicationDraft {
  principalBDT: number;
  purpose: string;
  tenureMonths: 3 | 6 | 9 | 12;
  interestRatePct: number;
  guarantorEnabled: boolean;
  guarantorName: string;
  guarantorRelation: string;
}

interface ApplyStepProps {
  draft: LoanApplicationDraft;
  onChangeDraft: (next: LoanApplicationDraft) => void;
  onBack: () => void;
  onSubmit: (submitted: LoanApplicationDraft) => void;
}

const TENURE_OPTIONS: Array<3 | 6 | 9 | 12> = [3, 6, 9, 12];

function maxPrincipalFor(
  monthlyCapacity: number,
  annualRatePct: number,
  months: number
): number {
  const multiplier = 1 + (annualRatePct / 100) * (months / 12);
  return Math.floor((monthlyCapacity * months) / multiplier / 500) * 500;
}

export function ApplyStep({
  draft,
  onChangeDraft,
  onBack,
  onSubmit,
}: ApplyStepProps) {
  const [amountText, setAmountText] = useState(String(draft.principalBDT));
  const [formError, setFormError] = useState<string | null>(null);

  const monthlyCapacity = DEMO_FINANCIAL_ASSESSMENT.availableRepaymentCapacityBDT;
  const recommendedRate = DEMO_FINANCIAL_ASSESSMENT.recommendedInterestRatePct;
  const maxPrincipalForTenure = maxPrincipalFor(
    monthlyCapacity,
    recommendedRate,
    draft.tenureMonths
  );

  const parsedPrincipal = Number(amountText.replace(/,/g, "").trim());
  const validPrincipal =
    Number.isFinite(parsedPrincipal) && parsedPrincipal > 0
      ? parsedPrincipal
      : 0;

  const breakdown = calculateLoanBreakdown(
    validPrincipal,
    recommendedRate,
    draft.tenureMonths
  );

  const capacitySharePct =
    monthlyCapacity > 0
      ? Math.round((breakdown.monthlyInstallmentBDT / monthlyCapacity) * 100)
      : 0;
  const exceedsCapacity = breakdown.monthlyInstallmentBDT > monthlyCapacity;
  const scaleHelper = formatBDTScaleHelper(validPrincipal);

  const handleAmountChange = (raw: string) => {
    setAmountText(raw);
    setFormError(null);
    const num = Number(raw.replace(/,/g, "").trim());
    if (Number.isFinite(num) && num >= 0) {
      onChangeDraft({ ...draft, principalBDT: num });
    }
  };

  const handleTenureSelect = (months: 3 | 6 | 9 | 12) => {
    setFormError(null);
    const nextMax = maxPrincipalFor(monthlyCapacity, recommendedRate, months);
    const clamped =
      draft.principalBDT > nextMax ? nextMax : draft.principalBDT;
    setAmountText(String(clamped));
    onChangeDraft({
      ...draft,
      tenureMonths: months,
      principalBDT: clamped,
    });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!Number.isFinite(parsedPrincipal) || parsedPrincipal < 5000) {
      setFormError("Minimum loan request is ৳5,000.");
      return;
    }
    if (parsedPrincipal > maxPrincipalForTenure) {
      setFormError(
        `Requested amount exceeds your ${draft.tenureMonths}-month repayment capacity cap (${formatBDT(maxPrincipalForTenure)}).`
      );
      return;
    }
    if (!draft.purpose.trim()) {
      setFormError("Enter the business purpose for this loan.");
      return;
    }
    if (draft.guarantorEnabled && !draft.guarantorName.trim()) {
      setFormError(
        "Enter your guarantor's full name or turn off the guarantor option."
      );
      return;
    }

    setFormError(null);
    onSubmit({
      ...draft,
      interestRatePct: recommendedRate,
      principalBDT: Math.round(parsedPrincipal),
      purpose: draft.purpose.trim(),
    });
  };

  const quickPresets = [10_000, 20_000, 35_000, 50_000].filter(
    (amt) => amt <= maxPrincipalForTenure
  );

  return (
    <section
      aria-labelledby="step-apply-heading"
      className="border p-5 sm:p-6 space-y-6"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-default)",
        borderRadius: "var(--radius-md)",
      }}
    >
      <div className="space-y-1">
        <h2
          id="step-apply-heading"
          className="section-heading"
          style={{ color: "var(--ink-primary)" }}
        >
          Step 3: Loan Request &amp; Simple-Interest Installment Preview
        </h2>
        <p className="text-sm max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
          Configure your principal, tenure, and optional guarantor. Loan amount is capped so monthly installments stay within your {formatBDT(monthlyCapacity)} assessed capacity.
        </p>
      </div>

      {/* AI Risk-Based Interest Rate Recommendation */}
      <div
        className="border p-4 space-y-3"
        style={{
          backgroundColor: "var(--bg-subtle)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium" style={{ color: "var(--ink-muted)" }}>
              AI-recommended risk-based annual interest rate ({DEMO_FINANCIAL_ASSESSMENT.riskRateRangeLabel})
            </p>
            <p className="text-lg font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
              {recommendedRate}% / year (simple interest)
            </p>
          </div>
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--status-info-tint)",
              color: "var(--status-info-ink)",
              borderRadius: "var(--radius-xs)",
            }}
          >
            <InfoIcon className="h-3.5 w-3.5" />
            Demo data
          </span>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {DEMO_FINANCIAL_ASSESSMENT.rateFactors.map((factor) => (
            <li
              key={factor.id}
              className="flex items-start justify-between gap-2 p-2.5 border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <span style={{ color: "var(--ink-secondary)" }}>{factor.label}</span>
              <span
                className="font-mono-code font-semibold shrink-0"
                style={{ color: "var(--ink-primary)" }}
              >
                {factor.impact}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Form Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Amount Input */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label
                htmlFor="apply-amount-input"
                className="text-sm font-semibold"
                style={{ color: "var(--ink-primary)" }}
              >
                Loan amount (BDT)
              </label>
              <span className="text-xs tabular-nums" style={{ color: "var(--ink-secondary)" }}>
                Capacity cap for {draft.tenureMonths} mo: {formatBDT(maxPrincipalForTenure)}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {quickPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleAmountChange(String(preset))}
                  className="inline-flex items-center min-h-[44px] px-3 text-xs font-medium tabular-nums border"
                  style={{
                    backgroundColor:
                      validPrincipal === preset
                        ? "var(--brand-tint)"
                        : "var(--bg-subtle)",
                    color:
                      validPrincipal === preset
                        ? "var(--brand-ink)"
                        : "var(--ink-primary)",
                    borderColor:
                      validPrincipal === preset
                        ? "var(--brand-primary)"
                        : "var(--border-default)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  {formatBDT(preset)}
                </button>
              ))}
            </div>

            <div className="flex items-stretch">
              <span
                aria-hidden="true"
                className="inline-flex items-center px-3.5 text-sm font-semibold border border-r-0"
                style={{
                  backgroundColor: "var(--bg-inset)",
                  color: "var(--ink-primary)",
                  borderColor: "var(--border-strong)",
                  borderTopLeftRadius: "var(--radius-sm)",
                  borderBottomLeftRadius: "var(--radius-sm)",
                }}
              >
                ৳
              </span>
              <input
                id="apply-amount-input"
                type="text"
                inputMode="numeric"
                value={amountText}
                onChange={(e) => handleAmountChange(e.target.value)}
                aria-describedby="apply-amount-helper"
                className="flex-1 min-h-[44px] px-3 text-base font-medium tabular-nums border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--ink-primary)",
                  borderColor: exceedsCapacity
                    ? "var(--status-danger)"
                    : "var(--border-strong)",
                  borderTopRightRadius: "var(--radius-sm)",
                  borderBottomRightRadius: "var(--radius-sm)",
                }}
              />
            </div>

            <p id="apply-amount-helper" className="text-xs" style={{ color: "var(--ink-muted)" }}>
              {scaleHelper
                ? `${scaleHelper}. Minimum ৳5,000, maximum ${formatBDT(maxPrincipalForTenure)}.`
                : `Minimum ৳5,000, maximum ${formatBDT(maxPrincipalForTenure)} for ${draft.tenureMonths} months.`}
            </p>
          </div>

          {/* Tenure */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
              Repayment tenure
            </legend>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TENURE_OPTIONS.map((months) => {
                const active = draft.tenureMonths === months;
                return (
                  <button
                    key={months}
                    type="button"
                    onClick={() => handleTenureSelect(months)}
                    aria-pressed={active}
                    className="min-h-[44px] px-3 text-sm font-medium border tabular-nums"
                    style={{
                      backgroundColor: active
                        ? "var(--brand-tint)"
                        : "var(--bg-surface)",
                      color: active ? "var(--brand-ink)" : "var(--ink-primary)",
                      borderColor: active
                        ? "var(--brand-primary)"
                        : "var(--border-default)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    {months} months
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Purpose */}
          <div className="space-y-1.5">
            <label
              htmlFor="apply-purpose-input"
              className="block text-sm font-semibold"
              style={{ color: "var(--ink-primary)" }}
            >
              Business purpose
            </label>
            <input
              id="apply-purpose-input"
              type="text"
              value={draft.purpose}
              onChange={(e) => {
                setFormError(null);
                onChangeDraft({ ...draft, purpose: e.target.value });
              }}
              placeholder="For example: Rice and cooking oil wholesale inventory restock"
              className="w-full min-h-[44px] px-3 text-sm border"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-strong)",
                borderRadius: "var(--radius-sm)",
              }}
            />
          </div>

          {/* Optional Guarantor Toggle */}
          <div
            className="border p-4 space-y-3"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <label
              htmlFor="apply-guarantor-toggle"
              className="flex items-center justify-between gap-3 min-h-[44px]"
            >
              <span className="space-y-0.5">
                <span className="block text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                  Add optional Guarantor
                </span>
                <span className="block text-xs" style={{ color: "var(--ink-secondary)" }}>
                  Guarantors complete identity verification and sign recorded consent.
                </span>
              </span>
              <input
                id="apply-guarantor-toggle"
                type="checkbox"
                checked={draft.guarantorEnabled}
                onChange={(e) =>
                  onChangeDraft({
                    ...draft,
                    guarantorEnabled: e.target.checked,
                  })
                }
                className="h-5 w-5 shrink-0 accent-[#0E5A46]"
              />
            </label>

            {draft.guarantorEnabled && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <label
                    htmlFor="guarantor-name-input"
                    className="block text-xs font-medium"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    Guarantor full name
                  </label>
                  <input
                    id="guarantor-name-input"
                    type="text"
                    value={draft.guarantorName}
                    onChange={(e) =>
                      onChangeDraft({ ...draft, guarantorName: e.target.value })
                    }
                    className="w-full min-h-[44px] px-3 text-sm border"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      color: "var(--ink-primary)",
                      borderColor: "var(--border-strong)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="guarantor-relation-input"
                    className="block text-xs font-medium"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    Relationship
                  </label>
                  <input
                    id="guarantor-relation-input"
                    type="text"
                    value={draft.guarantorRelation}
                    onChange={(e) =>
                      onChangeDraft({
                        ...draft,
                        guarantorRelation: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 text-sm border"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      color: "var(--ink-primary)",
                      borderColor: "var(--border-strong)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 text-sm border"
              style={{
                backgroundColor: "var(--status-danger-tint)",
                color: "var(--status-danger-ink)",
                borderColor: "var(--status-danger)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <AlertTriangleIcon className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-medium border"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Back to assessment
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium"
              style={{
                backgroundColor: "var(--brand-primary)",
                color: "var(--brand-on-primary)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Submit application (demo)
            </button>
          </div>
        </div>

        {/* Live Simple-Interest Installment Breakdown */}
        <aside
          aria-label="Live installment breakdown"
          className="lg:col-span-5 border p-5 space-y-4"
          style={{
            backgroundColor: "var(--bg-subtle)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
              Installment breakdown
            </h3>
            <span
              className="inline-flex items-center px-2 py-0.5 text-xs font-medium border"
              style={{
                backgroundColor: "var(--navy-tint)",
                color: "var(--navy-ink)",
                borderColor: "var(--navy-primary)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              {recommendedRate}% / yr simple interest
            </span>
          </div>

          <dl className="divide-y text-sm" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt style={{ color: "var(--ink-secondary)" }}>Principal requested</dt>
              <dd className="font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                {formatBDT(validPrincipal, { decimals: 2 })}
              </dd>
            </div>
            <div
              className="py-2.5 flex items-center justify-between gap-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <dt style={{ color: "var(--ink-secondary)" }}>
                Simple interest ({recommendedRate}%/yr × {draft.tenureMonths} mo)
              </dt>
              <dd className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                {formatBDT(breakdown.interestBDT, { decimals: 2 })}
              </dd>
            </div>
            <div
              className="py-2.5 flex items-center justify-between gap-4 font-semibold"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <dt style={{ color: "var(--ink-primary)" }}>
                Total repayment (principal + interest)
              </dt>
              <dd className="tabular-nums" style={{ color: "var(--ink-primary)" }}>
                {formatBDT(breakdown.totalRepaymentBDT, { decimals: 2 })}
              </dd>
            </div>
            <div
              className="py-3 flex items-center justify-between gap-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <dt className="font-semibold" style={{ color: "var(--ink-primary)" }}>
                Monthly installment ({draft.tenureMonths} mo)
              </dt>
              <dd className="text-lg font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                {formatBDT(breakdown.monthlyInstallmentBDT, { decimals: 2 })}
              </dd>
            </div>
          </dl>

          {/* Separate 2% Platform Fee Line */}
          <div
            className="p-3 border space-y-1 text-xs"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <div className="flex items-center justify-between gap-2 font-semibold" style={{ color: "var(--ink-primary)" }}>
              <span>Platform fee (2%, separate line)</span>
              <span className="tabular-nums">
                {formatBDT(breakdown.platformFeeBDT, { decimals: 2 })}
              </span>
            </div>
            <p style={{ color: "var(--ink-secondary)" }}>
              Charged separately for Credix platform servicing and not added to monthly installments.
            </p>
          </div>

          <div
            className="flex items-start gap-2 p-3 text-xs border"
            style={{
              backgroundColor: exceedsCapacity
                ? "var(--status-danger-tint)"
                : "var(--status-success-tint)",
              color: exceedsCapacity
                ? "var(--status-danger-ink)"
                : "var(--status-success-ink)",
              borderColor: exceedsCapacity
                ? "var(--status-danger)"
                : "var(--status-success)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            {exceedsCapacity ? (
              <AlertTriangleIcon className="h-4 w-4 shrink-0 mt-0.5" />
            ) : (
              <CheckCircleIcon className="h-4 w-4 shrink-0 mt-0.5" />
            )}
            <span>
              {exceedsCapacity
                ? `Monthly installment exceeds your ${formatBDT(monthlyCapacity)} assessed capacity. Lower the amount or pick a longer tenure.`
                : `Installment uses ${capacitySharePct}% of your ${formatBDT(monthlyCapacity)} assessed monthly capacity.`}
            </span>
          </div>
        </aside>
      </form>
    </section>
  );
}
