"use client";

import { CheckCircleIcon } from "../Icons";

export type BorrowerStepId = 1 | 2 | 3 | 4;

export interface BorrowerStepMeta {
  id: BorrowerStepId;
  shortTitle: string;
  subtitle: string;
}

export const BORROWER_STEPS: BorrowerStepMeta[] = [
  { id: 1, shortTitle: "KYC", subtitle: "NID & selfie" },
  { id: 2, shortTitle: "Assessment", subtitle: "Income & expenses" },
  { id: 3, shortTitle: "Apply", subtitle: "Amount & tenure" },
  { id: 4, shortTitle: "Dashboard", subtitle: "Funding & schedule" },
];

interface StepIndicatorProps {
  currentStep: BorrowerStepId;
  completedSteps: Record<BorrowerStepId, boolean>;
  onSelectStep: (step: BorrowerStepId) => void;
}

export function StepIndicator({
  currentStep,
  completedSteps,
  onSelectStep,
}: StepIndicatorProps) {
  return (
    <nav aria-label="Borrower flow steps">
      <ol className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {BORROWER_STEPS.map((step) => {
          const isCurrent = step.id === currentStep;
          const isCompleted = completedSteps[step.id];

          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onSelectStep(step.id)}
                aria-current={isCurrent ? "step" : undefined}
                className="w-full min-h-[56px] p-3 text-left border flex items-center gap-3 transition-colors"
                style={{
                  backgroundColor: isCurrent
                    ? "var(--brand-tint)"
                    : "var(--bg-surface)",
                  borderColor: isCurrent
                    ? "var(--brand-primary)"
                    : "var(--border-default)",
                  borderRadius: "var(--radius-md)",
                }}
              >
                <span
                  className="inline-flex items-center justify-center w-7 h-7 shrink-0 text-xs font-semibold tabular-nums"
                  style={{
                    backgroundColor: isCurrent
                      ? "var(--brand-primary)"
                      : isCompleted
                        ? "var(--status-success-tint)"
                        : "var(--bg-subtle)",
                    color: isCurrent
                      ? "var(--brand-on-primary)"
                      : isCompleted
                        ? "var(--status-success-ink)"
                        : "var(--ink-primary)",
                    border: isCurrent
                      ? "none"
                      : `1px solid ${
                          isCompleted
                            ? "var(--status-success)"
                            : "var(--border-default)"
                        }`,
                    borderRadius: "var(--radius-full)",
                  }}
                >
                  {isCompleted && !isCurrent ? (
                    <CheckCircleIcon className="h-4 w-4" />
                  ) : (
                    step.id
                  )}
                </span>

                <span className="min-w-0">
                  <span
                    className="block text-sm font-semibold truncate"
                    style={{
                      color: isCurrent
                        ? "var(--brand-ink)"
                        : "var(--ink-primary)",
                    }}
                  >
                    {step.shortTitle}
                  </span>
                  <span
                    className="block text-xs truncate"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {step.subtitle}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
