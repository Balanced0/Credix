"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatBDT } from "@/lib/format-bdt";
import { DEMO_FINANCIAL_ASSESSMENT } from "@/mock";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoIcon,
} from "../Icons";

interface AssessmentStepProps {
  consented: boolean;
  onChangeConsent: (next: boolean) => void;
  analysed: boolean;
  onAnalysed: () => void;
  onBack: () => void;
  onNext: () => void;
}

export function AssessmentStep({
  consented,
  onChangeConsent,
  analysed,
  onAnalysed,
  onBack,
  onNext,
}: AssessmentStepProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewNote, setReviewNote] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleAnalyse = () => {
    if (!consented) {
      setConsentError(
        "You must tick the consent checkbox before Credix can summarise your income and expense records."
      );
      return;
    }
    setConsentError(null);
    setIsLoading(true);
    timerRef.current = window.setTimeout(() => {
      setIsLoading(false);
      onAnalysed();
    }, 900);
  };

  const handleReviewSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!reviewNote.trim()) return;
    setReviewSubmitted(true);
    setReviewOpen(false);
  };

  const data = DEMO_FINANCIAL_ASSESSMENT;

  return (
    <section
      aria-labelledby="step-assessment-heading"
      className="border p-5 sm:p-6 space-y-6"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-default)",
        borderRadius: "var(--radius-md)",
      }}
    >
      <div className="space-y-1">
        <h2
          id="step-assessment-heading"
          className="section-heading"
          style={{ color: "var(--ink-primary)" }}
        >
          Step 2: Consent-Based Financial Assessment
        </h2>
        <p className="text-sm max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
          Credix estimates repayment capacity from consented income and expense records instead of relying on formal credit scores or collateral.
        </p>
      </div>

      {/* Required Consent Checkbox */}
      <div
        className="border p-4 space-y-3"
        style={{
          backgroundColor: "var(--bg-subtle)",
          borderColor: consentError
            ? "var(--status-danger)"
            : consented
              ? "var(--brand-primary)"
              : "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <label
          htmlFor="financial-consent-checkbox"
          className="flex items-start gap-3 min-h-[44px] py-1 text-sm font-medium"
          style={{ color: "var(--ink-primary)" }}
        >
          <input
            id="financial-consent-checkbox"
            type="checkbox"
            checked={consented}
            onChange={(e) => {
              onChangeConsent(e.target.checked);
              setConsentError(null);
            }}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#0E5A46]"
          />
          <span>I allow Credix to analyse my income and expense records</span>
        </label>

        {consentError && (
          <p
            role="alert"
            className="text-xs font-medium"
            style={{ color: "var(--status-danger)" }}
          >
            {consentError}
          </p>
        )}
      </div>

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
          Back to KYC
        </button>

        <button
          type="button"
          onClick={handleAnalyse}
          disabled={!consented || isLoading}
          className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium transition-colors"
          style={{
            backgroundColor: "var(--brand-primary)",
            color: "var(--brand-on-primary)",
            borderRadius: "var(--radius-sm)",
            opacity: !consented || isLoading ? 0.55 : 1,
          }}
        >
          {isLoading ? "Analysing records..." : "Run assessment (demo)"}
        </button>

        {analysed && !isLoading && (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium border"
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--ink-primary)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            Continue to loan application
          </button>
        )}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="border p-5 space-y-3"
          style={{
            backgroundColor: "var(--bg-subtle)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-block h-4 w-4 border-2 border-t-transparent animate-spin"
              style={{
                borderColor: "var(--brand-primary)",
                borderTopColor: "transparent",
                borderRadius: "var(--radius-full)",
              }}
            />
            <p className="text-sm font-medium" style={{ color: "var(--ink-primary)" }}>
              AI summarising consented income, expenses, and obligations...
            </p>
          </div>
          <div
            className="h-24 animate-pulse border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              borderRadius: "var(--radius-sm)",
            }}
          />
        </div>
      )}

      {/* Hardcoded Explainable Summary */}
      {analysed && !isLoading && (
        <div className="space-y-5">
          <div
            className="border p-5 space-y-4"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                  Consented cash-flow summary
                </h3>
                <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                  {data.dataSourceNote}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium"
                style={{
                  backgroundColor: "var(--status-info-tint)",
                  color: "var(--status-info-ink)",
                  border: "1px solid var(--status-info)",
                  borderRadius: "var(--radius-xs)",
                }}
              >
                <InfoIcon className="h-3.5 w-3.5" />
                {data.demoLabel}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
              <div
                className="p-3 border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Monthly income
                </dt>
                <dd className="text-base font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(data.monthlyIncomeBDT, { decimals: 2 })}
                </dd>
              </div>

              <div
                className="p-3 border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Monthly expenses
                </dt>
                <dd className="text-base font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  -{formatBDT(data.monthlyExpensesBDT, { decimals: 2 })}
                </dd>
              </div>

              <div
                className="p-3 border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Existing obligations
                </dt>
                <dd className="text-base font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  -{formatBDT(data.existingObligationsBDT, { decimals: 2 })}
                </dd>
              </div>

              <div
                className="p-3 border"
                style={{
                  backgroundColor: "var(--brand-tint)",
                  borderColor: "var(--brand-primary)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <dt className="text-xs" style={{ color: "var(--brand-ink)" }}>
                  Available repayment capacity
                </dt>
                <dd className="text-base font-semibold tabular-nums" style={{ color: "var(--brand-ink)" }}>
                  {formatBDT(data.availableRepaymentCapacityBDT, { decimals: 2 })}
                </dd>
              </div>
            </dl>
          </div>

          {/* Explainable Factor Breakdown (no magic score) */}
          <div
            className="border p-5 space-y-3"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                Explainable assessment factors (no opaque score)
              </h3>
              <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
                {data.demoLabel}
              </span>
            </div>

            <ul className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
              {data.factors.map((factor) => {
                const isPos = factor.direction === "positive";
                return (
                  <li
                    key={factor.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium" style={{ color: "var(--ink-primary)" }}>
                        {factor.label}
                      </p>
                      <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                        {factor.detail}
                      </p>
                    </div>
                    <span
                      className="inline-flex items-center self-start gap-1 px-2 py-0.5 text-xs font-medium shrink-0 border"
                      style={{
                        backgroundColor: isPos
                          ? "var(--status-success-tint)"
                          : "var(--status-warning-tint)",
                        color: isPos
                          ? "var(--status-success-ink)"
                          : "var(--status-warning-ink)",
                        borderColor: isPos
                          ? "var(--status-success)"
                          : "var(--status-warning)",
                        borderRadius: "var(--radius-xs)",
                      }}
                    >
                      {isPos ? (
                        <CheckCircleIcon className="h-3.5 w-3.5" />
                      ) : (
                        <AlertTriangleIcon className="h-3.5 w-3.5" />
                      )}
                      {isPos ? "Raised assessment" : "Lowered capacity"}
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Human Review Request Control */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setReviewOpen((prev) => !prev)}
                className="inline-flex items-center justify-center min-h-[44px] px-4 text-xs font-medium border"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  color: "var(--ink-primary)",
                  borderColor: "var(--border-default)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                {reviewOpen
                  ? "Close review form"
                  : "Something wrong? Request review"}
              </button>

              {reviewSubmitted && (
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 text-xs font-medium"
                  style={{ color: "var(--status-success)" }}
                >
                  <CheckCircleIcon className="h-4 w-4" />
                  Review request submitted for human check (demo).
                </span>
              )}
            </div>

            {reviewOpen && (
              <form onSubmit={handleReviewSubmit} className="pt-2 space-y-2.5">
                <label
                  htmlFor="assessment-review-note"
                  className="block text-xs font-medium"
                  style={{ color: "var(--ink-primary)" }}
                >
                  Which income, expense, or obligation figure needs correction?
                </label>
                <textarea
                  id="assessment-review-note"
                  rows={2}
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder="For example: My ৳3,500 supplier balance was paid off last week."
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
                  Send to human reviewer (demo)
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
