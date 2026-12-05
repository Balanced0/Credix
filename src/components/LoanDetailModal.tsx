"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatBDT, formatBDTScaleHelper } from "@/lib/format-bdt";
import { calculateLenderExpectedReturn } from "@/lib/loan-math";
import type { Borrower, LoanRequest } from "@/mock";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  CloseIcon,
  InfoIcon,
  ShieldCheckIcon,
} from "./Icons";
import { KycStatusTag, LoanStatusTag } from "./StatusTag";

interface LoanDetailModalProps {
  loan: LoanRequest | null;
  borrower: Borrower | null;
  availableBalanceBDT: number;
  perLoanCapBDT: number;
  onClose: () => void;
  onCommitFunds: (loanId: string, amountBDT: number) => void;
}

function formatSmartBDT(value: number): string {
  return Number.isInteger(value)
    ? formatBDT(value, { decimals: 0 })
    : formatBDT(value, { decimals: 2 });
}

export function LoanDetailModal({
  loan,
  borrower,
  availableBalanceBDT,
  perLoanCapBDT,
  onClose,
  onCommitFunds,
}: LoanDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [contributionInput, setContributionInput] = useState("5000");
  const [formError, setFormError] = useState<string | null>(null);
  const [commitSuccess, setCommitSuccess] = useState<string | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewNote, setReviewNote] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    if (!loan) return;
    setFormError(null);
    setCommitSuccess(null);
    setReviewOpen(false);
    setReviewNote("");
    setReviewSubmitted(false);
    const remaining = Math.max(0, loan.amountRequestedBDT - loan.amountFundedBDT);
    const defaultAmount = Math.min(
      5000,
      remaining,
      availableBalanceBDT,
      perLoanCapBDT
    );
    setContributionInput(defaultAmount >= 1000 ? String(defaultAmount) : "1000");

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [loan, availableBalanceBDT, perLoanCapBDT, onClose]);

  if (!loan || !borrower) return null;

  const remainingToFund = Math.max(
    0,
    loan.amountRequestedBDT - loan.amountFundedBDT
  );
  const parsedAmount = Number(contributionInput.replace(/,/g, "").trim());
  const validAmount =
    Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 0;
  const scaleHelper = formatBDTScaleHelper(validAmount);
  const maxAllowedForLoan = Math.min(
    remainingToFund,
    availableBalanceBDT,
    perLoanCapBDT
  );

  const lenderPreview = calculateLenderExpectedReturn(
    validAmount,
    loan.interestRate,
    loan.termMonths
  );

  const handleFundSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);
    setCommitSuccess(null);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setFormError("Enter a valid Taka amount to commit.");
      return;
    }
    if (parsedAmount < 1000) {
      setFormError("Minimum fractional contribution is ৳1,000.");
      return;
    }
    if (parsedAmount > perLoanCapBDT) {
      setFormError(
        `Amount exceeds your current Trust Ladder per-loan cap (${formatBDT(perLoanCapBDT)}).`
      );
      return;
    }
    if (parsedAmount > availableBalanceBDT) {
      setFormError(
        `Amount exceeds your available simulated balance (${formatBDT(availableBalanceBDT)}).`
      );
      return;
    }
    if (parsedAmount > remainingToFund) {
      setFormError(
        `Only ${formatBDT(remainingToFund)} remains to complete this loan.`
      );
      return;
    }

    onCommitFunds(loan.id, Math.round(parsedAmount));
    setCommitSuccess(
      `Simulated commitment of ${formatBDT(Math.round(parsedAmount))} recorded for ${loan.id}.`
    );
  };

  const handleReviewSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!reviewNote.trim()) return;
    setReviewSubmitted(true);
    setReviewOpen(false);
  };

  const assessment = borrower.financialAssessment;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ backgroundColor: "rgba(14, 19, 17, 0.65)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="loan-modal-title"
        className="w-full sm:max-w-2xl max-h-[92dvh] overflow-y-auto border"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
          boxShadow: "var(--shadow-md)",
        }}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 py-4 border-b"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-mono-code text-xs px-2 py-0.5"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  color: "var(--ink-secondary)",
                  borderRadius: "var(--radius-xs)",
                }}
              >
                {loan.id}
              </span>
              <LoanStatusTag status={loan.status} />
              <KycStatusTag status={borrower.kycStatus} />
            </div>
            <h2
              id="loan-modal-title"
              className="text-lg font-semibold"
              style={{ color: "var(--ink-primary)" }}
            >
              {borrower.businessName} ({borrower.name})
            </h2>
            <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
              {borrower.businessType} · {borrower.areaLabel} ·{" "}
              {borrower.yearsOperating} years operating
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close loan details"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] shrink-0"
            style={{
              backgroundColor: "var(--bg-subtle)",
              color: "var(--ink-primary)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-5 space-y-6">
          {/* Loan Purpose & Key Ledger Strip */}
          <section aria-label="Loan request terms" className="space-y-3">
            <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
              {loan.purposeTitle}
            </h3>
            <p
              className="text-sm leading-relaxed max-w-[65ch]"
              style={{ color: "var(--ink-secondary)" }}
            >
              {loan.purposeDetails}
            </p>

            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 border"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <div>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Requested principal
                </p>
                <p className="text-base font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(loan.amountRequestedBDT)}
                </p>
              </div>
              <div>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Interest rate / term
                </p>
                <p className="text-base font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                  {loan.interestRate}%/yr · {loan.termMonths} mo
                </p>
              </div>
              <div>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Total expected interest
                </p>
                <p className="text-base font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(loan.totalInterestBDT, { decimals: 2 })}
                </p>
              </div>
              <div>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Funded so far
                </p>
                <p className="text-sm font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                  {formatBDT(loan.amountFundedBDT)} ({loan.lenderCount} lenders)
                </p>
              </div>
              <div>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Monthly installment
                </p>
                <p className="text-sm font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(loan.monthlyInstallmentBDT, { decimals: 2 })}
                </p>
              </div>
              <div>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Separate 2% platform fee
                </p>
                <p className="text-sm font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(loan.platformFeeBDT, { decimals: 2 })}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: "var(--ink-secondary)" }}>
              <span
                className="px-2 py-1 border"
                style={{
                  backgroundColor: "var(--navy-tint)",
                  color: "var(--navy-ink)",
                  borderColor: "var(--border-subtle)",
                  borderRadius: "var(--radius-xs)",
                }}
              >
                Simple interest: {loan.interestRate}%/yr · {loan.termMonths} months
              </span>
              {borrower.hasGuarantor ? (
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-1 border"
                  style={{
                    backgroundColor: "var(--status-success-tint)",
                    color: "var(--status-success-ink)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "var(--radius-xs)",
                  }}
                >
                  <ShieldCheckIcon className="h-3.5 w-3.5" />
                  Guarantor: {borrower.guarantorName} ({borrower.guarantorRelation})
                </span>
              ) : (
                <span
                  className="px-2 py-1 border"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    color: "var(--ink-secondary)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "var(--radius-xs)",
                  }}
                >
                  No guarantor attached
                </span>
              )}
            </div>
          </section>

          {/* Consented Financial Assessment */}
          <section
            aria-label="Consented borrower financial assessment"
            className="border p-4 space-y-3"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                Consented repayment capacity breakdown
              </h3>
              <span
                className="inline-flex items-center gap-1 text-xs px-2 py-0.5"
                style={{
                  backgroundColor: "var(--status-info-tint)",
                  color: "var(--status-info-ink)",
                  borderRadius: "var(--radius-xs)",
                }}
              >
                <InfoIcon className="h-3.5 w-3.5" />
                AI summary, human review available
              </span>
            </div>

            <dl className="divide-y text-sm" style={{ borderColor: "var(--border-subtle)" }}>
              <div className="py-2 flex items-center justify-between gap-4">
                <dt style={{ color: "var(--ink-secondary)" }}>Consented monthly business income</dt>
                <dd className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(assessment.consentedMonthlyIncomeBDT, { decimals: 2 })}
                </dd>
              </div>
              <div
                className="py-2 flex items-center justify-between gap-4"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <dt style={{ color: "var(--ink-secondary)" }}>Estimated monthly expenses</dt>
                <dd className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  -{formatBDT(assessment.estimatedMonthlyExpensesBDT, { decimals: 2 })}
                </dd>
              </div>
              <div
                className="py-2 flex items-center justify-between gap-4"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <dt style={{ color: "var(--ink-secondary)" }}>Existing financial obligations</dt>
                <dd className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  -{formatBDT(assessment.existingMonthlyObligationsBDT, { decimals: 2 })}
                </dd>
              </div>
              <div
                className="py-2 flex items-center justify-between gap-4 font-semibold"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <dt style={{ color: "var(--ink-primary)" }}>Available monthly repayment capacity</dt>
                <dd className="tabular-nums" style={{ color: "var(--brand-text)" }}>
                  {formatBDT(assessment.availableRepaymentCapacityBDT, { decimals: 2 })}
                </dd>
              </div>
            </dl>

            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Source: {assessment.dataSourceSummary}. {borrower.kycNote}
            </p>

            <div className="space-y-1.5 pt-1">
              <p className="text-xs font-semibold" style={{ color: "var(--ink-primary)" }}>
                Factors behind this assessment:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
                {loan.aiAssessmentFactors.map((factor) => (
                  <li key={factor}>{factor}</li>
                ))}
              </ul>
            </div>

            <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setReviewOpen((prev) => !prev)}
                className="inline-flex items-center min-h-[44px] px-3 text-xs font-medium border"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  color: "var(--ink-primary)",
                  borderColor: "var(--border-default)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                {reviewOpen
                  ? "Hide review form"
                  : "Flag discrepancy or request human review"}
              </button>
              {reviewSubmitted && (
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-medium"
                  style={{ color: "var(--status-success)" }}
                >
                  <CheckCircleIcon />
                  Review note logged for administrator queue.
                </span>
              )}
            </div>

            {reviewOpen && (
              <form onSubmit={handleReviewSubmit} className="pt-2 space-y-2">
                <label
                  htmlFor="review-note-input"
                  className="block text-xs font-medium"
                  style={{ color: "var(--ink-primary)" }}
                >
                  Describe inaccurate figure or document concern
                </label>
                <textarea
                  id="review-note-input"
                  rows={2}
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder="For example: Monthly obligation figure needs updated supplier invoice check"
                  className="w-full p-2.5 text-sm border"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    color: "var(--ink-primary)",
                    borderColor: "var(--border-strong)",
                    borderRadius: "var(--radius-sm)",
                  }}
                />
                <button
                  type="submit"
                  className="inline-flex items-center min-h-[44px] px-4 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--navy-primary)",
                    color: "var(--bg-surface)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  Submit human review request
                </button>
              </form>
            )}
          </section>

          {/* Fractional Contribution Form */}
          {loan.status === "funding_open" && remainingToFund > 0 ? (
            <form
              onSubmit={handleFundSubmit}
              className="border p-4 space-y-4"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <div>
                <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                  Commit fractional contribution (simulated)
                </h3>
                <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                  Remaining to complete loan: {formatBDT(remainingToFund)} · Your Trust Level 3 limit:{" "}
                  {formatBDT(perLoanCapBDT)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[1000, 2500, 5000, 10000]
                  .filter((preset) => preset <= maxAllowedForLoan || preset === 1000)
                  .map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setContributionInput(String(preset));
                        setFormError(null);
                      }}
                      className="inline-flex items-center min-h-[44px] px-3 text-sm font-medium tabular-nums border"
                      style={{
                        backgroundColor:
                          Number(contributionInput) === preset
                            ? "var(--brand-tint)"
                            : "var(--bg-surface)",
                        color:
                          Number(contributionInput) === preset
                            ? "var(--brand-ink)"
                            : "var(--ink-primary)",
                        borderColor:
                          Number(contributionInput) === preset
                            ? "var(--brand-primary)"
                            : "var(--border-default)",
                        borderRadius: "var(--radius-sm)",
                      }}
                    >
                      {formatBDT(preset)}
                    </button>
                  ))}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="commit-amount-input"
                  className="block text-sm font-medium"
                  style={{ color: "var(--ink-primary)" }}
                >
                  Contribution amount in Taka (BDT)
                </label>
                <div className="flex items-stretch">
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center px-3 text-sm font-semibold border border-r-0"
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
                    id="commit-amount-input"
                    type="text"
                    inputMode="numeric"
                    value={contributionInput}
                    onChange={(e) => {
                      setContributionInput(e.target.value);
                      setFormError(null);
                    }}
                    aria-describedby={formError ? "commit-amount-error" : "commit-amount-help"}
                    className="flex-1 min-h-[44px] px-3 text-sm tabular-nums border"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      color: "var(--ink-primary)",
                      borderColor: formError ? "var(--status-danger)" : "var(--border-strong)",
                      borderTopRightRadius: "var(--radius-sm)",
                      borderBottomRightRadius: "var(--radius-sm)",
                    }}
                  />
                </div>
                {scaleHelper ? (
                  <p id="commit-amount-help" className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                    {scaleHelper}
                  </p>
                ) : (
                  <p id="commit-amount-help" className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    Minimum ৳1,000. Available simulated balance: {formatBDT(availableBalanceBDT)}.
                  </p>
                )}
              </div>

              {/* Expected Return Preview */}
              <div
                className="p-3.5 border space-y-1.5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--brand-primary)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <p className="text-sm font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  You lend {formatSmartBDT(lenderPreview.contributionBDT)} → expected back{" "}
                  <span style={{ color: "var(--brand-text)" }}>
                    {formatSmartBDT(lenderPreview.expectedTotalBackBDT)}
                  </span>{" "}
                  ({formatSmartBDT(lenderPreview.expectedInterestBDT)} interest)
                </p>
                <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                  At {loan.interestRate}%/yr simple interest over {loan.termMonths} months. Returns are estimates and are not guaranteed; borrower default can reduce or eliminate principal and interest recovery.
                </p>
              </div>

              {formError && (
                <div
                  id="commit-amount-error"
                  role="alert"
                  className="flex items-start gap-2 p-3 text-xs border"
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

              {commitSuccess && (
                <div
                  role="status"
                  className="flex items-start gap-2 p-3 text-xs border"
                  style={{
                    backgroundColor: "var(--status-success-tint)",
                    color: "var(--status-success-ink)",
                    borderColor: "var(--status-success)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <CheckCircleIcon className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{commitSuccess}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs max-w-sm" style={{ color: "var(--ink-muted)" }}>
                  Diversification reduces single-borrower exposure, not loss risk.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: "var(--brand-primary)",
                    color: "var(--brand-on-primary)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  Commit {validAmount > 0 ? formatBDT(validAmount) : "funds"}
                </button>
              </div>
            </form>
          ) : (
            <div
              className="p-4 border text-sm"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-md)",
                color: "var(--ink-secondary)",
              }}
            >
              {loan.status === "human_review"
                ? "Funding is paused until the borrower's address consistency check is cleared by human review."
                : "This loan is no longer accepting new lender commitments."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
