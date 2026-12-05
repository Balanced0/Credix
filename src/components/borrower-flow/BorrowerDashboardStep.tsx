"use client";

import { useMemo, useState } from "react";
import { formatBDT } from "@/lib/format-bdt";
import { calculateLoanBreakdown } from "@/lib/loan-math";
import {
  buildDemoFractionalContributions,
  DEMO_KYC_RESULT,
} from "@/mock";
import {
  CheckCircleIcon,
  InfoIcon,
  ShieldCheckIcon,
} from "../Icons";
import type { LoanApplicationDraft } from "./ApplyStep";

interface BorrowerDashboardStepProps {
  application: LoanApplicationDraft;
  kycVerified: boolean;
  onEditApplication: () => void;
}

const DUE_MONTHS = [
  "2026-12-15",
  "2027-01-15",
  "2027-02-15",
  "2027-03-15",
  "2027-04-15",
  "2027-05-15",
  "2027-06-15",
  "2027-07-15",
  "2027-08-15",
  "2027-09-15",
  "2027-10-15",
  "2027-11-15",
];

export function BorrowerDashboardStep({
  application,
  kycVerified,
  onEditApplication,
}: BorrowerDashboardStepProps) {
  const [paidCount, setPaidCount] = useState<number>(1);

  const breakdown = useMemo(
    () =>
      calculateLoanBreakdown(
        application.principalBDT,
        application.interestRatePct,
        application.tenureMonths
      ),
    [
      application.principalBDT,
      application.interestRatePct,
      application.tenureMonths,
    ]
  );

  const tenure = application.tenureMonths;
  const fractionalContributions = useMemo(
    () => buildDemoFractionalContributions(breakdown.principalBDT),
    [breakdown.principalBDT]
  );

  const scheduleRows = useMemo(() => {
    const basePrincipal =
      Math.floor((breakdown.principalBDT / tenure) * 100) / 100;
    const baseInterest =
      Math.floor((breakdown.interestBDT / tenure) * 100) / 100;

    let runningPrincipal = 0;
    let runningInterest = 0;

    return Array.from({ length: tenure }, (_, idx) => {
      const isLast = idx === tenure - 1;
      const principalPart = isLast
        ? Math.round((breakdown.principalBDT - runningPrincipal) * 100) / 100
        : basePrincipal;
      const interestPart = isLast
        ? Math.round((breakdown.interestBDT - runningInterest) * 100) / 100
        : baseInterest;

      runningPrincipal += principalPart;
      runningInterest += interestPart;

      const totalInstallment =
        Math.round((principalPart + interestPart) * 100) / 100;
      const installmentNo = idx + 1;
      const status: "paid" | "due_next" | "scheduled" =
        installmentNo <= paidCount
          ? "paid"
          : installmentNo === paidCount + 1
            ? "due_next"
            : "scheduled";

      return {
        installmentNo,
        dueDate: DUE_MONTHS[idx] ?? `Month ${installmentNo}`,
        principalPart,
        interestPart,
        totalInstallment,
        status,
      };
    });
  }, [breakdown.principalBDT, breakdown.interestBDT, tenure, paidCount]);

  const totalRepaidBDT = useMemo(() => {
    return (
      Math.round(
        scheduleRows
          .filter((r) => r.status === "paid")
          .reduce((sum, r) => sum + r.totalInstallment, 0) * 100
      ) / 100
    );
  }, [scheduleRows]);

  const remainingBalanceBDT = Math.max(
    0,
    Math.round((breakdown.totalRepaymentBDT - totalRepaidBDT) * 100) / 100
  );

  const nextInstallment =
    scheduleRows.find((r) => r.status === "due_next") ?? null;
  const allPaid = paidCount >= tenure;

  return (
    <section aria-labelledby="step-dashboard-heading" className="space-y-6">
      {/* Top Status & Verification Summary */}
      <div
        className="border p-5 sm:p-6 space-y-4"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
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
                CRX-2026-DEMO
              </span>
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border"
                style={{
                  backgroundColor: allPaid
                    ? "var(--navy-tint)"
                    : "var(--status-success-tint)",
                  color: allPaid
                    ? "var(--navy-ink)"
                    : "var(--status-success-ink)",
                  borderColor: allPaid
                    ? "var(--navy-primary)"
                    : "var(--status-success)",
                  borderRadius: "var(--radius-xs)",
                }}
              >
                <CheckCircleIcon className="h-3.5 w-3.5" />
                {allPaid
                  ? "Loan status: Repaid in full (demo)"
                  : "Application status: Funded & repaying (demo)"}
              </span>

              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border"
                style={{
                  backgroundColor: "var(--brand-tint)",
                  color: "var(--brand-ink)",
                  borderColor: "var(--brand-primary)",
                  borderRadius: "var(--radius-xs)",
                }}
              >
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                {kycVerified
                  ? "Verification: NID & liveness verified (demo)"
                  : "Verification: Demo profile active"}
              </span>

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

            <h2
              id="step-dashboard-heading"
              className="section-heading pt-1"
              style={{ color: "var(--ink-primary)" }}
            >
              {DEMO_KYC_RESULT.fullName} · {application.purpose}
            </h2>
            <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
              {application.interestRatePct}%/yr simple interest ({formatBDT(breakdown.interestBDT, { decimals: 2 })} total interest) · Separate 2% platform fee:{" "}
              {formatBDT(breakdown.platformFeeBDT, { decimals: 2 })}
              {application.guarantorEnabled && application.guarantorName
                ? ` · Guarantor: ${application.guarantorName} (${application.guarantorRelation})`
                : " · No guarantor attached"}
            </p>
          </div>

          <button
            type="button"
            onClick={onEditApplication}
            className="inline-flex items-center justify-center min-h-[44px] px-4 text-xs font-medium border shrink-0"
            style={{
              backgroundColor: "var(--bg-subtle)",
              color: "var(--ink-primary)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            Adjust loan terms
          </button>
        </div>

        {/* Total Repaid / Remaining Balance Strip */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Total repayment (principal + interest)
            </p>
            <p className="kpi-lg" style={{ color: "var(--ink-primary)" }}>
              {formatBDT(breakdown.totalRepaymentBDT, { decimals: 2 })}
            </p>
          </div>
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Total repaid ({paidCount} of {tenure} installments)
            </p>
            <p className="kpi-lg" style={{ color: "var(--brand-text)" }}>
              {formatBDT(totalRepaidBDT, { decimals: 2 })}
            </p>
          </div>
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Remaining balance
            </p>
            <p className="kpi-lg" style={{ color: "var(--ink-primary)" }}>
              {formatBDT(remainingBalanceBDT, { decimals: 2 })}
            </p>
          </div>
        </div>
      </div>

      {/* Next Payment Card + Fractional Funding Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Next Payment Focal Card */}
        <div
          className="lg:col-span-5 border p-5 space-y-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: allPaid
              ? "var(--status-success)"
              : "var(--brand-primary)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
              Next payment
            </h3>
            <span className="text-xs font-medium" style={{ color: "var(--ink-muted)" }}>
              Demo data
            </span>
          </div>

          {nextInstallment ? (
            <>
              <div>
                <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                  Installment #{nextInstallment.installmentNo} of {tenure} · Due{" "}
                  <span className="font-mono-code">{nextInstallment.dueDate}</span>
                </p>
                <p className="kpi-lg pt-1" style={{ color: "var(--brand-text)" }}>
                  {formatBDT(nextInstallment.totalInstallment, { decimals: 2 })}
                </p>
                <p className="text-xs pt-1 tabular-nums" style={{ color: "var(--ink-secondary)" }}>
                  Principal {formatBDT(nextInstallment.principalPart, { decimals: 2 })} + Interest{" "}
                  {formatBDT(nextInstallment.interestPart, { decimals: 2 })}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPaidCount((prev) => Math.min(tenure, prev + 1))}
                className="w-full inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-medium"
                style={{
                  backgroundColor: "var(--brand-primary)",
                  color: "var(--brand-on-primary)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                Simulate payment for #{nextInstallment.installmentNo}
              </button>
            </>
          ) : (
            <div className="space-y-3">
              <p className="text-sm font-medium" style={{ color: "var(--status-success)" }}>
                All {tenure} installments have been settled in this simulation.
              </p>
              <button
                type="button"
                onClick={() => setPaidCount(1)}
                className="inline-flex items-center justify-center min-h-[44px] px-4 text-xs font-medium border"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  color: "var(--ink-primary)",
                  borderColor: "var(--border-default)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                Reset schedule to 1 paid
              </button>
            </div>
          )}
        </div>

        {/* Funding Progress Bar + Fractional Lender Contributions */}
        <div
          className="lg:col-span-7 border p-5 space-y-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
              Funding progress &amp; fractional lender contributions
            </h3>
            <span className="text-xs font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
              {formatBDT(breakdown.principalBDT)} of {formatBDT(breakdown.principalBDT)} (100%)
            </span>
          </div>

          <div
            className="w-full h-2 overflow-hidden"
            style={{
              backgroundColor: "var(--bg-inset)",
              borderRadius: "var(--radius-full)",
            }}
          >
            <div
              className="h-full w-full"
              style={{ backgroundColor: "var(--brand-primary)" }}
            />
          </div>

          <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
            Funded by {fractionalContributions.length} individual lenders (for example, 4 ×{" "}
            {formatBDT(fractionalContributions[0]?.amountBDT ?? 5_000)} for a{" "}
            {formatBDT(breakdown.principalBDT)} loan):
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {fractionalContributions.map((item) => (
              <div
                key={item.lenderLabel}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 border text-sm"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  borderColor: "var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <span style={{ color: "var(--ink-secondary)" }}>{item.lenderLabel}</span>
                <span className="font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(item.amountBDT)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Repayment Schedule Table (Desktop) & Stacked Cards (Mobile) */}
      <div
        className="border p-5 space-y-4"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
            Repayment schedule ({tenure} monthly installments)
          </h3>
          <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
            Demo data · {application.interestRatePct}%/yr simple interest
          </span>
        </div>

        {/* Desktop / Tablet Table */}
        <div
          className="hidden sm:block overflow-x-auto border"
          style={{
            borderColor: "var(--border-subtle)",
            borderRadius: "var(--radius-sm)",
          }}
        >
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
                <th scope="col" className="py-2.5 px-3">Installment</th>
                <th scope="col" className="py-2.5 px-3">Due date</th>
                <th scope="col" className="py-2.5 px-3 text-right">Principal</th>
                <th scope="col" className="py-2.5 px-3 text-right">
                  Interest ({application.interestRatePct}%/yr)
                </th>
                <th scope="col" className="py-2.5 px-3 text-right">Total installment</th>
                <th scope="col" className="py-2.5 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
              {scheduleRows.map((row) => (
                <tr key={row.installmentNo}>
                  <td className="py-3 px-3 font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                    #{row.installmentNo}
                  </td>
                  <td className="py-3 px-3 font-mono-code text-xs" style={{ color: "var(--ink-secondary)" }}>
                    {row.dueDate}
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums" style={{ color: "var(--ink-primary)" }}>
                    {formatBDT(row.principalPart, { decimals: 2 })}
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums" style={{ color: "var(--ink-secondary)" }}>
                    {formatBDT(row.interestPart, { decimals: 2 })}
                  </td>
                  <td className="py-3 px-3 text-right font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                    {formatBDT(row.totalInstallment, { decimals: 2 })}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <ScheduleStatusPill status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Reflow Cards */}
        <div className="sm:hidden space-y-2.5">
          {scheduleRows.map((row) => (
            <div
              key={row.installmentNo}
              className="p-3.5 border space-y-2 text-sm"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  Installment #{row.installmentNo}
                </span>
                <ScheduleStatusPill status={row.status} />
              </div>
              <div className="flex items-center justify-between text-xs" style={{ color: "var(--ink-secondary)" }}>
                <span className="font-mono-code">Due {row.dueDate}</span>
                <span className="font-semibold text-sm tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(row.totalInstallment, { decimals: 2 })}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs tabular-nums" style={{ color: "var(--ink-muted)" }}>
                <span>Principal {formatBDT(row.principalPart, { decimals: 2 })}</span>
                <span>Interest {formatBDT(row.interestPart, { decimals: 2 })}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScheduleStatusPill({
  status,
}: {
  status: "paid" | "due_next" | "scheduled";
}) {
  const styles =
    status === "paid"
      ? {
          label: "Paid",
          bg: "var(--status-success-tint)",
          fg: "var(--status-success-ink)",
          border: "var(--status-success)",
        }
      : status === "due_next"
        ? {
            label: "Due next",
            bg: "var(--accent-tint)",
            fg: "var(--accent-ink)",
            border: "var(--accent-primary)",
          }
        : {
            label: "Scheduled",
            bg: "var(--bg-subtle)",
            fg: "var(--ink-secondary)",
            border: "var(--border-default)",
          };

  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-xs font-medium border"
      style={{
        backgroundColor: styles.bg,
        color: styles.fg,
        borderColor: styles.border,
        borderRadius: "var(--radius-xs)",
      }}
    >
      {styles.label}
    </span>
  );
}
