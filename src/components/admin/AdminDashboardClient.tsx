"use client";

import { useState } from "react";
import { formatBDT } from "@/lib/format-bdt";
import {
  MOCK_FRAUD_ALERTS,
  MOCK_SHIELD_FUND_CLAIMS,
  MOCK_VERIFICATION_QUEUE,
  SHIELD_FUND_SNAPSHOT,
  type FraudAlertItem,
  type FraudReviewStatus,
  type VerificationDecision,
  type VerificationQueueItem,
} from "@/mock";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoIcon,
  ShieldCheckIcon,
} from "../Icons";
import {
  FundingProgressChart,
  RepaymentPerformanceChart,
  ShieldUtilisationChart,
} from "./AdminCharts";

export function AdminDashboardClient() {
  const [queue, setQueue] = useState<VerificationQueueItem[]>(
    MOCK_VERIFICATION_QUEUE
  );
  const [alerts, setAlerts] = useState<FraudAlertItem[]>(MOCK_FRAUD_ALERTS);

  const updateVerificationDecision = (
    id: string,
    decision: VerificationDecision
  ) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, decision } : item))
    );
  };

  const updateFraudStatus = (id: string, status: FraudReviewStatus) => {
    setAlerts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const pendingKycCount = queue.filter((q) => q.decision === "pending").length;
  const activeAlertCount = alerts.filter(
    (a) => a.status === "Flagged for review"
  ).length;

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="page-title" style={{ color: "var(--ink-primary)" }}>
              Administrator Dashboard
            </h1>
            <span
              className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium border"
              style={{
                backgroundColor: "var(--status-info-tint)",
                color: "var(--status-info-ink)",
                borderColor: "var(--status-info)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <InfoIcon className="h-3.5 w-3.5" />
              Demo data
            </span>
          </div>
          <p className="text-sm max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
            Human-in-the-loop review queue for identity checks, anomaly alerts, conditional Shield Fund reserve tracking, and portfolio collection performance.
          </p>
        </div>

        <div
          className="border px-4 py-3 flex items-center gap-5 text-sm shrink-0"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Pending KYC
            </p>
            <p className="text-lg font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
              {pendingKycCount}
            </p>
          </div>
          <div className="h-8 w-px" style={{ backgroundColor: "var(--border-subtle)" }} />
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Open alerts
            </p>
            <p className="text-lg font-semibold tabular-nums" style={{ color: "var(--accent-primary)" }}>
              {activeAlertCount}
            </p>
          </div>
        </div>
      </header>

      {/* 1. Verification Queue */}
      <section aria-labelledby="admin-kyc-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="admin-kyc-heading"
              className="section-heading"
              style={{ color: "var(--ink-primary)" }}
            >
              Verification queue ({pendingKycCount} pending)
            </h2>
            <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
              Decisions update local UI state only. All cases are demo records.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setQueue(MOCK_VERIFICATION_QUEUE)}
            className="inline-flex items-center min-h-[44px] px-3.5 text-xs font-medium border"
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--ink-primary)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            Reset queue (demo)
          </button>
        </div>

        <div className="space-y-3">
          {queue.map((item) => (
            <article
              key={item.id}
              className="border p-4 sm:p-5 space-y-4"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono-code text-xs px-2 py-0.5"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--ink-secondary)",
                        borderRadius: "var(--radius-xs)",
                      }}
                    >
                      {item.id}
                    </span>
                    <ConsistencyBadge status={item.aiConsistencyStatus} />
                    <DecisionBadge decision={item.decision} />
                    <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
                      Demo data
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                      {item.applicantName} · {item.businessName}
                    </h3>
                    <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                      {item.location} · Submitted {item.submittedAt} · Liveness: {item.livenessPartnerStatus}
                    </p>
                  </div>

                  <p className="text-sm" style={{ color: "var(--ink-primary)" }}>
                    {item.aiConsistencySummary}
                  </p>
                </div>

                {/* Review Actions (local UI state only) */}
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateVerificationDecision(item.id, "approved")}
                    aria-pressed={item.decision === "approved"}
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 text-xs font-medium transition-colors"
                    style={{
                      backgroundColor:
                        item.decision === "approved"
                          ? "var(--brand-primary)"
                          : "var(--bg-subtle)",
                      color:
                        item.decision === "approved"
                          ? "var(--brand-on-primary)"
                          : "var(--ink-primary)",
                      border: "1px solid var(--border-default)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateVerificationDecision(item.id, "more_info_requested")
                    }
                    aria-pressed={item.decision === "more_info_requested"}
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 text-xs font-medium border"
                    style={{
                      backgroundColor:
                        item.decision === "more_info_requested"
                          ? "var(--accent-tint)"
                          : "var(--bg-surface)",
                      color:
                        item.decision === "more_info_requested"
                          ? "var(--accent-ink)"
                          : "var(--ink-primary)",
                      borderColor:
                        item.decision === "more_info_requested"
                          ? "var(--accent-primary)"
                          : "var(--border-default)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    Request more info
                  </button>
                  <button
                    type="button"
                    onClick={() => updateVerificationDecision(item.id, "escalated")}
                    aria-pressed={item.decision === "escalated"}
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 text-xs font-medium border"
                    style={{
                      backgroundColor:
                        item.decision === "escalated"
                          ? "var(--status-danger-tint)"
                          : "var(--bg-surface)",
                      color:
                        item.decision === "escalated"
                          ? "var(--status-danger-ink)"
                          : "var(--ink-primary)",
                      borderColor:
                        item.decision === "escalated"
                          ? "var(--status-danger)"
                          : "var(--border-default)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    Escalate
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. AI Fraud Alerts (No Auto-Ban or Block Actions) */}
      <section aria-labelledby="admin-fraud-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="admin-fraud-heading"
              className="section-heading"
              style={{ color: "var(--ink-primary)" }}
            >
              AI anomaly &amp; fraud alerts ({alerts.length})
            </h2>
            <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
              Alerts require human verification. Credix never auto-bans or blocks an account from a model flag alone.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAlerts(MOCK_FRAUD_ALERTS)}
            className="inline-flex items-center min-h-[44px] px-3.5 text-xs font-medium border"
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--ink-primary)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            Reset alerts (demo)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alerts.map((alert) => {
            const isFlagged = alert.status === "Flagged for review";
            const isCleared = alert.status === "Cleared after review";
            return (
              <article
                key={alert.id}
                className="border p-4 sm:p-5 flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: isFlagged
                    ? "var(--status-warning)"
                    : "var(--border-default)",
                  borderRadius: "var(--radius-md)",
                }}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono-code text-xs px-2 py-0.5"
                        style={{
                          backgroundColor: "var(--bg-subtle)",
                          color: "var(--ink-secondary)",
                          borderRadius: "var(--radius-xs)",
                        }}
                      >
                        {alert.id}
                      </span>
                      <span
                        className="text-xs font-semibold tabular-nums px-2 py-0.5 border"
                        style={{
                          backgroundColor: "var(--bg-subtle)",
                          color: "var(--ink-primary)",
                          borderColor: "var(--border-default)",
                          borderRadius: "var(--radius-xs)",
                        }}
                      >
                        {alert.confidencePct}% confidence (Demo data)
                      </span>
                    </div>

                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border"
                      style={{
                        backgroundColor: isCleared
                          ? "var(--status-success-tint)"
                          : isFlagged
                            ? "var(--status-warning-tint)"
                            : "var(--status-info-tint)",
                        color: isCleared
                          ? "var(--status-success-ink)"
                          : isFlagged
                            ? "var(--status-warning-ink)"
                            : "var(--status-info-ink)",
                        borderColor: isCleared
                          ? "var(--status-success)"
                          : isFlagged
                            ? "var(--status-warning)"
                            : "var(--status-info)",
                        borderRadius: "var(--radius-xs)",
                      }}
                    >
                      {isCleared ? (
                        <CheckCircleIcon className="h-3.5 w-3.5" />
                      ) : (
                        <AlertTriangleIcon className="h-3.5 w-3.5" />
                      )}
                      {alert.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                      {alert.reasonFlagged}
                    </h3>
                    <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                      {alert.accountRef} · {alert.region} · Detected {alert.detectedAt}
                    </p>
                  </div>

                  <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                    Next check: {alert.recommendedStep}
                  </p>
                </div>

                {/* Human Review Actions ONLY (no ban or block buttons) */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      updateFraudStatus(alert.id, "Assigned to reviewer")
                    }
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 text-xs font-medium border"
                    style={{
                      backgroundColor:
                        alert.status === "Assigned to reviewer"
                          ? "var(--status-info-tint)"
                          : "var(--bg-subtle)",
                      color:
                        alert.status === "Assigned to reviewer"
                          ? "var(--status-info-ink)"
                          : "var(--ink-primary)",
                      borderColor: "var(--border-default)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    Assign human reviewer
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateFraudStatus(alert.id, "Cleared after review")
                    }
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 text-xs font-medium border"
                    style={{
                      backgroundColor:
                        alert.status === "Cleared after review"
                          ? "var(--status-success-tint)"
                          : "var(--bg-surface)",
                      color:
                        alert.status === "Cleared after review"
                          ? "var(--status-success-ink)"
                          : "var(--ink-primary)",
                      borderColor: "var(--border-default)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    Mark cleared
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Shield Fund */}
      <section
        aria-labelledby="admin-shield-heading"
        className="border p-5 sm:p-6 space-y-6"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon className="h-5 w-5" style={{ color: "var(--navy-primary)" }} />
            <h2
              id="admin-shield-heading"
              className="section-heading"
              style={{ color: "var(--ink-primary)" }}
            >
              Shield Fund reserve &amp; claims
            </h2>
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

        {/* Mandatory Visible Non-Guarantee Notice */}
        <div
          role="note"
          className="flex items-start gap-2.5 p-4 text-sm border"
          style={{
            backgroundColor: "var(--status-warning-tint)",
            color: "var(--status-warning-ink)",
            borderColor: "var(--status-warning)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <AlertTriangleIcon className="h-4 w-4 shrink-0 mt-0.5" />
          <p>
            <strong>Not guaranteed protection:</strong> The Shield Fund is a conditional protection reserve. It can run out of money, and claim payouts depend on published eligibility rules and available balance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Balance + Claims */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="p-4 border grid grid-cols-1 sm:grid-cols-2 gap-4"
              style={{
                backgroundColor: "var(--navy-tint)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <div>
                <p className="text-xs" style={{ color: "var(--navy-ink)" }}>
                  Current reserve balance (Demo data)
                </p>
                <p className="kpi-lg" style={{ color: "var(--navy-ink)" }}>
                  {formatBDT(SHIELD_FUND_SNAPSHOT.reserveBalanceBDT, {
                    decimals: 2,
                  })}
                </p>
              </div>
              <div>
                <p className="text-xs" style={{ color: "var(--navy-ink)" }}>
                  Pending review claim exposure
                </p>
                <p className="kpi-lg" style={{ color: "var(--navy-ink)" }}>
                  {formatBDT(5_500, { decimals: 2 })}
                </p>
              </div>
            </div>

            {/* Claims List (Desktop Table + Mobile Cards) */}
            <div className="hidden sm:block overflow-x-auto border" style={{ borderColor: "var(--border-subtle)", borderRadius: "var(--radius-sm)" }}>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr
                    className="border-b text-xs font-medium"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      color: "var(--ink-secondary)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <th scope="col" className="py-2.5 px-3">Claim</th>
                    <th scope="col" className="py-2.5 px-3">Sector / loan</th>
                    <th scope="col" className="py-2.5 px-3 text-right">Amount</th>
                    <th scope="col" className="py-2.5 px-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                  {MOCK_SHIELD_FUND_CLAIMS.map((claim) => (
                    <tr key={claim.id}>
                      <td className="py-2.5 px-3 font-mono-code text-xs" style={{ color: "var(--ink-primary)" }}>
                        {claim.id}
                      </td>
                      <td className="py-2.5 px-3 text-xs" style={{ color: "var(--ink-secondary)" }}>
                        <span className="block font-medium" style={{ color: "var(--ink-primary)" }}>
                          {claim.borrowerSector}
                        </span>
                        {claim.loanRef} · {claim.submittedAt}
                      </td>
                      <td className="py-2.5 px-3 text-right font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                        {formatBDT(claim.claimAmountBDT, { decimals: 2 })}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <ClaimStatusBadge status={claim.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="sm:hidden space-y-2.5">
              {MOCK_SHIELD_FUND_CLAIMS.map((claim) => (
                <div
                  key={claim.id}
                  className="p-3.5 border space-y-1.5 text-sm"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs" style={{ color: "var(--ink-secondary)" }}>
                      {claim.id}
                    </span>
                    <ClaimStatusBadge status={claim.status} />
                  </div>
                  <p className="font-medium" style={{ color: "var(--ink-primary)" }}>
                    {claim.borrowerSector}
                  </p>
                  <div className="flex items-center justify-between text-xs" style={{ color: "var(--ink-secondary)" }}>
                    <span>{claim.loanRef}</span>
                    <span className="font-semibold text-sm tabular-nums" style={{ color: "var(--ink-primary)" }}>
                      {formatBDT(claim.claimAmountBDT, { decimals: 2 })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Utilisation Chart */}
          <div className="lg:col-span-6 min-w-0">
            <ShieldUtilisationChart />
          </div>
        </div>
      </section>

      {/* 4. Repayment Performance & Funding Progress (Recharts) */}
      <section aria-labelledby="admin-charts-heading" className="space-y-4">
        <div>
          <h2
            id="admin-charts-heading"
            className="section-heading"
            style={{ color: "var(--ink-primary)" }}
          >
            Repayment performance &amp; funding progress
          </h2>
          <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
            Portfolio collection health and open marketplace funding progress using simulated mock series.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RepaymentPerformanceChart />
          <FundingProgressChart />
        </div>
      </section>
    </div>
  );
}

function ConsistencyBadge({
  status,
}: {
  status: VerificationQueueItem["aiConsistencyStatus"];
}) {
  const map = {
    matched: {
      label: "AI check: Matched",
      bg: "var(--status-success-tint)",
      fg: "var(--status-success-ink)",
      border: "var(--status-success)",
    },
    mismatch: {
      label: "AI check: Address mismatch",
      bg: "var(--status-warning-tint)",
      fg: "var(--status-warning-ink)",
      border: "var(--status-warning)",
    },
    unclear: {
      label: "AI check: Unclear capture",
      bg: "var(--status-warning-tint)",
      fg: "var(--status-warning-ink)",
      border: "var(--status-warning)",
    },
  }[status];

  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-xs font-medium border"
      style={{
        backgroundColor: map.bg,
        color: map.fg,
        borderColor: map.border,
        borderRadius: "var(--radius-xs)",
      }}
    >
      {map.label}
    </span>
  );
}

function DecisionBadge({ decision }: { decision: VerificationDecision }) {
  const map: Record<
    VerificationDecision,
    { label: string; bg: string; fg: string; border: string }
  > = {
    pending: {
      label: "Pending review",
      bg: "var(--bg-subtle)",
      fg: "var(--ink-secondary)",
      border: "var(--border-default)",
    },
    approved: {
      label: "Approved (local)",
      bg: "var(--status-success-tint)",
      fg: "var(--status-success-ink)",
      border: "var(--status-success)",
    },
    more_info_requested: {
      label: "More info requested",
      bg: "var(--accent-tint)",
      fg: "var(--accent-ink)",
      border: "var(--accent-primary)",
    },
    escalated: {
      label: "Escalated",
      bg: "var(--status-danger-tint)",
      fg: "var(--status-danger-ink)",
      border: "var(--status-danger)",
    },
  };

  const c = map[decision];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-xs font-medium border"
      style={{
        backgroundColor: c.bg,
        color: c.fg,
        borderColor: c.border,
        borderRadius: "var(--radius-xs)",
      }}
    >
      {c.label}
    </span>
  );
}

function ClaimStatusBadge({
  status,
}: {
  status: "Approved & paid" | "Under review" | "Eligibility not met";
}) {
  const style =
    status === "Approved & paid"
      ? {
          bg: "var(--status-success-tint)",
          fg: "var(--status-success-ink)",
          border: "var(--status-success)",
        }
      : status === "Under review"
        ? {
            bg: "var(--status-warning-tint)",
            fg: "var(--status-warning-ink)",
            border: "var(--status-warning)",
          }
        : {
            bg: "var(--bg-subtle)",
            fg: "var(--ink-secondary)",
            border: "var(--border-default)",
          };

  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-xs font-medium border"
      style={{
        backgroundColor: style.bg,
        color: style.fg,
        borderColor: style.border,
        borderRadius: "var(--radius-xs)",
      }}
    >
      {status}
    </span>
  );
}
