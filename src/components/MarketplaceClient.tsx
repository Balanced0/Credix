"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatBDT } from "@/lib/format-bdt";
import { calculateLenderExpectedReturn } from "@/lib/loan-math";
import {
  MOCK_BORROWERS,
  MOCK_LENDER_PROFILE,
  MOCK_LOAN_REQUESTS,
  type LenderCommitment,
  type LoanRequest,
  type LoanStatus,
} from "@/mock";
import {
  AlertTriangleIcon,
  InfoIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "./Icons";
import { LoanDetailModal } from "./LoanDetailModal";
import { KycStatusTag, LoanStatusTag } from "./StatusTag";

type RegionFilter = "all" | "Dhaka Metro" | "District Town";
type StatusFilter = "all" | LoanStatus;
type ViewModeState = "ready" | "loading" | "error";

export function MarketplaceClient() {
  const [loans, setLoans] = useState<LoanRequest[]>(MOCK_LOAN_REQUESTS);
  const [availableBalance, setAvailableBalance] = useState(
    MOCK_LENDER_PROFILE.availableBalanceBDT
  );
  const [commitments, setCommitments] = useState<LenderCommitment[]>(
    MOCK_LENDER_PROFILE.initialCommitments
  );
  const [diversifyBudget, setDiversifyBudget] = useState<number>(20_000);
  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [viewState, setViewState] = useState<ViewModeState>("ready");
  const [selectedLoanId, setSelectedLoanId] = useState<string | null>(null);

  const borrowersById = useMemo(() => {
    return new Map(MOCK_BORROWERS.map((b) => [b.id, b]));
  }, []);

  const loansById = useMemo(() => {
    return new Map(loans.map((l) => [l.id, l]));
  }, [loans]);

  const featuredExampleLoan = useMemo(() => {
    return loans.find((l) => l.id === "CRX-2026-0401") ?? loans[0];
  }, [loans]);

  const featuredBorrower = featuredExampleLoan
    ? borrowersById.get(featuredExampleLoan.borrowerId) ?? null
    : null;

  const portfolioSummary = useMemo(() => {
    let totalCommitted = 0;
    let totalEarned = 0;
    let totalExpectedBack = 0;

    const rows = commitments
      .map((entry) => {
        const loan = loansById.get(entry.loanId);
        if (!loan) return null;
        const borrower = borrowersById.get(loan.borrowerId);
        const calc = calculateLenderExpectedReturn(
          entry.committedBDT,
          loan.interestRate,
          loan.termMonths
        );
        const ownershipPct =
          loan.amountRequestedBDT > 0
            ? (entry.committedBDT / loan.amountRequestedBDT) * 100
            : 0;

        totalCommitted += entry.committedBDT;
        totalEarned += entry.interestEarnedToDateBDT;
        totalExpectedBack += calc.expectedTotalBackBDT;

        return {
          loan,
          borrowerName: borrower?.name ?? loan.borrowerId,
          businessName: borrower?.businessName ?? "",
          committedBDT: entry.committedBDT,
          ownershipPct,
          interestEarnedBDT: entry.interestEarnedToDateBDT,
          expectedInterestBDT: calc.expectedInterestBDT,
          expectedTotalBackBDT: calc.expectedTotalBackBDT,
        };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null);

    return {
      rows,
      totalCommitted: Math.round(totalCommitted * 100) / 100,
      totalEarned: Math.round(totalEarned * 100) / 100,
      totalExpectedBack: Math.round(totalExpectedBack * 100) / 100,
    };
  }, [commitments, loansById, borrowersById]);

  const autoDiversifyPreview = useMemo(() => {
    const openLoans = loans.filter(
      (l) => l.status === "funding_open" && l.amountRequestedBDT - l.amountFundedBDT >= 1000
    );
    let remainingBudget = Math.min(diversifyBudget, availableBalance);
    const slices: Array<{
      loan: LoanRequest;
      borrowerName: string;
      allocationBDT: number;
      expectedInterestBDT: number;
      expectedTotalBackBDT: number;
    }> = [];

    if (openLoans.length > 0 && remainingBudget >= 1000) {
      const targetSlice = Math.max(
        1000,
        Math.min(
          MOCK_LENDER_PROFILE.perLoanLimitBDT,
          Math.floor(remainingBudget / Math.min(openLoans.length, 5) / 500) * 500
        )
      );

      for (const loan of openLoans) {
        if (remainingBudget < 1000) break;
        const room = loan.amountRequestedBDT - loan.amountFundedBDT;
        const allocationBDT = Math.min(
          targetSlice,
          room,
          remainingBudget,
          MOCK_LENDER_PROFILE.perLoanLimitBDT
        );
        if (allocationBDT < 1000) continue;

        const ret = calculateLenderExpectedReturn(
          allocationBDT,
          loan.interestRate,
          loan.termMonths
        );
        const borrower = borrowersById.get(loan.borrowerId);
        slices.push({
          loan,
          borrowerName: borrower?.name ?? loan.borrowerId,
          allocationBDT,
          expectedInterestBDT: ret.expectedInterestBDT,
          expectedTotalBackBDT: ret.expectedTotalBackBDT,
        });
        remainingBudget -= allocationBDT;
      }
    }

    const totalAllocated = slices.reduce((s, x) => s + x.allocationBDT, 0);
    const totalExpectedInterest =
      Math.round(slices.reduce((s, x) => s + x.expectedInterestBDT, 0) * 100) / 100;
    const totalExpectedBack =
      Math.round((totalAllocated + totalExpectedInterest) * 100) / 100;
    const blendedAnnualRate =
      totalAllocated > 0
        ? slices.reduce(
            (s, x) => s + x.allocationBDT * x.loan.interestRate,
            0
          ) / totalAllocated
        : 0;

    return {
      slices,
      totalAllocated,
      totalExpectedInterest,
      totalExpectedBack,
      blendedAnnualRate,
    };
  }, [loans, borrowersById, diversifyBudget, availableBalance]);

  const filteredLoans = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return loans.filter((loan) => {
      const borrower = borrowersById.get(loan.borrowerId);
      if (!borrower) return false;
      if (regionFilter !== "all" && borrower.regionType !== regionFilter) {
        return false;
      }
      if (statusFilter !== "all" && loan.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        loan.id.toLowerCase().includes(q) ||
        loan.purposeTitle.toLowerCase().includes(q) ||
        borrower.name.toLowerCase().includes(q) ||
        borrower.businessName.toLowerCase().includes(q) ||
        borrower.businessType.toLowerCase().includes(q) ||
        borrower.areaLabel.toLowerCase().includes(q)
      );
    });
  }, [loans, borrowersById, searchQuery, regionFilter, statusFilter]);

  const selectedLoan = useMemo(
    () => loans.find((l) => l.id === selectedLoanId) ?? null,
    [loans, selectedLoanId]
  );

  const selectedBorrower = selectedLoan
    ? borrowersById.get(selectedLoan.borrowerId) ?? null
    : null;

  const handleCommitFunds = (loanId: string, amountBDT: number) => {
    setLoans((prev) =>
      prev.map((loan) => {
        if (loan.id !== loanId) return loan;
        const nextFunded = Math.min(
          loan.amountRequestedBDT,
          loan.amountFundedBDT + amountBDT
        );
        const isNowFull = nextFunded >= loan.amountRequestedBDT;
        return {
          ...loan,
          amountFundedBDT: nextFunded,
          lenderCount: loan.lenderCount + 1,
          status: isNowFull ? "funded_pending_disbursement" : loan.status,
        };
      })
    );
    setAvailableBalance((prev) => Math.max(0, prev - amountBDT));
    setCommitments((prev) => {
      const existing = prev.find((c) => c.loanId === loanId);
      if (existing) {
        return prev.map((c) =>
          c.loanId === loanId
            ? { ...c, committedBDT: c.committedBDT + amountBDT }
            : c
        );
      }
      return [
        ...prev,
        { loanId, committedBDT: amountBDT, interestEarnedToDateBDT: 0 },
      ];
    });
  };

  const resetFilters = () => {
    setSearchQuery("");
    setRegionFilter("all");
    setStatusFilter("all");
    setViewState("ready");
  };

  const triggerSimulatedRefresh = () => {
    setViewState("loading");
    window.setTimeout(() => {
      setViewState("ready");
    }, 450);
  };

  return (
    <div className="space-y-12">
      {/* Asymmetric Opening: Lender Flow Intro + Worked Example */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <h1 className="display-headline" style={{ color: "var(--ink-primary)" }}>
            Lender Marketplace &amp; Fractional Portfolio
          </h1>
          <p className="text-base sm:text-lg max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
            Review verified small-business loan requests across Dhaka and district towns, inspect consented cash-flow capacity, and earn simple interest on fractional commitments from ৳1,000.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#loan-marketplace"
              className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium transition-colors"
              style={{
                backgroundColor: "var(--brand-primary)",
                color: "var(--brand-on-primary)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Browse open requests
            </a>
            <Link
              href="/borrower"
              className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium border transition-colors"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Apply as a borrower
            </Link>
            <Link
              href="/risk-protection"
              className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium border transition-colors"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Review Trust Ladder &amp; Reserve
            </Link>
          </div>
        </div>

        {/* Worked Ledger Example Card */}
        {featuredExampleLoan && featuredBorrower && (
          <aside
            aria-label="Sample loan return breakdown"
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
                  Active marketplace example
                </p>
                <p className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
                  {featuredBorrower.businessName} · {featuredBorrower.areaLabel}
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
                {featuredExampleLoan.id}
              </span>
            </div>

            <dl className="divide-y text-sm" style={{ borderColor: "var(--border-subtle)" }}>
              <div className="py-2 flex items-center justify-between gap-4">
                <dt style={{ color: "var(--ink-secondary)" }}>Requested principal</dt>
                <dd className="font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(featuredExampleLoan.amountRequestedBDT)}
                </dd>
              </div>
              <div className="py-2 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
                <dt style={{ color: "var(--ink-secondary)" }}>Interest rate / term</dt>
                <dd className="font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                  {featuredExampleLoan.interestRate}%/yr · {featuredExampleLoan.termMonths} mo
                </dd>
              </div>
              <div className="py-2 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
                <dt style={{ color: "var(--ink-secondary)" }}>If you lend ৳5,000</dt>
                <dd className="font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  Expected back ৳5,300 (৳300 interest)
                </dd>
              </div>
              <div className="py-2 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
                <dt style={{ color: "var(--ink-secondary)" }}>Separate 2% platform fee</dt>
                <dd className="font-medium tabular-nums" style={{ color: "var(--ink-secondary)" }}>
                  {formatBDT(featuredExampleLoan.platformFeeBDT, { decimals: 2 })}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setSelectedLoanId(featuredExampleLoan.id)}
              className="w-full inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-medium border"
              style={{
                backgroundColor: "var(--bg-subtle)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Inspect {featuredBorrower.name}&apos;s assessment
            </button>
          </aside>
        )}
      </section>

      {/* Lender Dashboard Strip + Commitments Ownership Table */}
      <section
        aria-label="Simulated lender portfolio summary"
        className="border p-4 sm:p-6 space-y-6"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div>
            <h2 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
              Lender Dashboard: {MOCK_LENDER_PROFILE.name}
            </h2>
            <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
              Voluntary Trust Level {MOCK_LENDER_PROFILE.trustLevel}: maximum {formatBDT(MOCK_LENDER_PROFILE.perLoanLimitBDT)} per loan · Expected returns are estimates and not guaranteed.
            </p>
          </div>
          <span
            className="inline-flex items-center self-start sm:self-auto px-2.5 py-1 text-xs font-medium"
            style={{
              backgroundColor: "var(--accent-tint)",
              color: "var(--accent-ink)",
              border: "1px solid var(--accent-primary)",
              borderRadius: "var(--radius-xs)",
            }}
          >
            Trust Ladder Level {MOCK_LENDER_PROFILE.trustLevel} · Demo data
          </span>
        </div>

        {/* 4 Portfolio KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Available balance
            </p>
            <p className="kpi-lg" style={{ color: "var(--ink-primary)" }}>
              {formatBDT(availableBalance)}
            </p>
          </div>
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Active committed principal
            </p>
            <p className="kpi-lg" style={{ color: "var(--ink-primary)" }}>
              {formatBDT(portfolioSummary.totalCommitted)}
            </p>
          </div>
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Interest earned to date (demo)
            </p>
            <p className="kpi-lg" style={{ color: "var(--brand-text)" }}>
              {formatBDT(portfolioSummary.totalEarned, { decimals: 2 })}
            </p>
          </div>
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Expected total returns (not guaranteed)
            </p>
            <p className="kpi-lg" style={{ color: "var(--brand-text)" }}>
              {formatBDT(portfolioSummary.totalExpectedBack, { decimals: 2 })}
            </p>
          </div>
        </div>

        {/* Commitments & Proportional Ownership % Table */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
              Active loan commitments &amp; proportional ownership
            </h3>
            <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Demo data
            </span>
          </div>

          <div
            className="hidden md:block overflow-x-auto border"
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
                  <th scope="col" className="py-2.5 px-3">Loan</th>
                  <th scope="col" className="py-2.5 px-3">Borrower</th>
                  <th scope="col" className="py-2.5 px-3 text-right">Committed</th>
                  <th scope="col" className="py-2.5 px-3 text-right">Ownership %</th>
                  <th scope="col" className="py-2.5 px-3 text-right">Rate / term</th>
                  <th scope="col" className="py-2.5 px-3 text-right">Interest earned</th>
                  <th scope="col" className="py-2.5 px-3 text-right">Expected back</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                {portfolioSummary.rows.map((row) => (
                  <tr key={row.loan.id}>
                    <td className="py-2.5 px-3 font-mono-code text-xs" style={{ color: "var(--ink-primary)" }}>
                      {row.loan.id}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-medium block" style={{ color: "var(--ink-primary)" }}>
                        {row.borrowerName}
                      </span>
                      <span className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                        {row.businessName}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                      {formatBDT(row.committedBDT)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-semibold tabular-nums" style={{ color: "var(--navy-primary)" }}>
                      {row.ownershipPct.toFixed(1)}%
                    </td>
                    <td className="py-2.5 px-3 text-right tabular-nums text-xs" style={{ color: "var(--ink-secondary)" }}>
                      {row.loan.interestRate}%/yr · {row.loan.termMonths}m
                    </td>
                    <td className="py-2.5 px-3 text-right font-medium tabular-nums" style={{ color: "var(--brand-text)" }}>
                      {formatBDT(row.interestEarnedBDT, { decimals: 2 })}
                    </td>
                    <td className="py-2.5 px-3 text-right font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                      {formatBDT(row.expectedTotalBackBDT, { decimals: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Portfolio Cards */}
          <div className="md:hidden space-y-2.5">
            {portfolioSummary.rows.map((row) => (
              <div
                key={row.loan.id}
                className="p-3.5 border space-y-1.5 text-sm"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  borderColor: "var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xs" style={{ color: "var(--ink-secondary)" }}>
                    {row.loan.id}
                  </span>
                  <span className="text-xs font-semibold tabular-nums" style={{ color: "var(--navy-primary)" }}>
                    {row.ownershipPct.toFixed(1)}% share
                  </span>
                </div>
                <p className="font-semibold" style={{ color: "var(--ink-primary)" }}>
                  {row.borrowerName} · {row.loan.interestRate}%/yr ({row.loan.termMonths}m)
                </p>
                <div className="flex items-center justify-between text-xs tabular-nums" style={{ color: "var(--ink-secondary)" }}>
                  <span>Lent {formatBDT(row.committedBDT)}</span>
                  <span>Earned {formatBDT(row.interestEarnedBDT, { decimals: 2 })}</span>
                  <span className="font-semibold" style={{ color: "var(--brand-text)" }}>
                    Exp. {formatBDT(row.expectedTotalBackBDT, { decimals: 2 })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Auto-Diversify Preview Panel */}
      <section
        aria-label="Auto-diversify blended expected return preview"
        className="border p-5 sm:p-6 space-y-5"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="section-heading" style={{ color: "var(--ink-primary)" }}>
                Auto-diversify preview
              </h2>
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
            <p className="text-sm max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
              Preview spreading funds evenly across open loans (capped at {formatBDT(MOCK_LENDER_PROFILE.perLoanLimitBDT)} per borrower) and see the blended expected return.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[5_000, 10_000, 20_000, 30_000].map((budget) => {
              const active = diversifyBudget === budget;
              return (
                <button
                  key={budget}
                  type="button"
                  onClick={() => setDiversifyBudget(budget)}
                  aria-pressed={active}
                  className="inline-flex items-center min-h-[44px] px-3.5 text-xs font-medium tabular-nums border"
                  style={{
                    backgroundColor: active
                      ? "var(--brand-tint)"
                      : "var(--bg-subtle)",
                    color: active ? "var(--brand-ink)" : "var(--ink-primary)",
                    borderColor: active
                      ? "var(--brand-primary)"
                      : "var(--border-default)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  Allocate {formatBDT(budget)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {autoDiversifyPreview.slices.map((slice) => (
              <div
                key={slice.loan.id}
                className="p-3 border flex items-center justify-between gap-3 text-sm"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  borderColor: "var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <div className="min-w-0">
                  <p className="font-mono-code text-xs" style={{ color: "var(--ink-muted)" }}>
                    {slice.loan.id} · {slice.loan.interestRate}%/yr ({slice.loan.termMonths}m)
                  </p>
                  <p className="font-medium truncate" style={{ color: "var(--ink-primary)" }}>
                    {slice.borrowerName}
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className="font-semibold" style={{ color: "var(--ink-primary)" }}>
                    {formatBDT(slice.allocationBDT)}
                  </p>
                  <p className="text-xs" style={{ color: "var(--brand-text)" }}>
                    +{formatBDT(slice.expectedInterestBDT, { decimals: 2 })} int.
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="lg:col-span-4 border p-4 space-y-3"
            style={{
              backgroundColor: "var(--navy-tint)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <p className="text-xs font-medium" style={{ color: "var(--navy-ink)" }}>
              Blended expected return ({autoDiversifyPreview.slices.length} loans)
            </p>
            <p className="kpi-lg" style={{ color: "var(--navy-ink)" }}>
              {autoDiversifyPreview.blendedAnnualRate.toFixed(2)}% / yr
            </p>
            <dl className="divide-y text-xs" style={{ borderColor: "var(--border-subtle)", color: "var(--navy-ink)" }}>
              <div className="py-1.5 flex items-center justify-between gap-2">
                <dt>Total simulated allocation</dt>
                <dd className="font-semibold tabular-nums">
                  {formatBDT(autoDiversifyPreview.totalAllocated)}
                </dd>
              </div>
              <div className="py-1.5 flex items-center justify-between gap-2">
                <dt>Blended expected interest</dt>
                <dd className="font-semibold tabular-nums">
                  {formatBDT(autoDiversifyPreview.totalExpectedInterest, { decimals: 2 })}
                </dd>
              </div>
              <div className="py-1.5 flex items-center justify-between gap-2">
                <dt>Expected total back</dt>
                <dd className="font-semibold tabular-nums">
                  {formatBDT(autoDiversifyPreview.totalExpectedBack, { decimals: 2 })}
                </dd>
              </div>
            </dl>
            <p className="text-xs" style={{ color: "var(--navy-ink)" }}>
              Diversification reduces single-borrower concentration; returns are estimates and not guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* Loan Marketplace */}
      <section id="loan-marketplace" className="space-y-5 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="section-heading" style={{ color: "var(--ink-primary)" }}>
              Loan requests ({filteredLoans.length} of {loans.length})
            </h2>
            <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
              Every loan shows its risk-based annual simple interest rate, repayment term, and expected lender return.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={triggerSimulatedRefresh}
              className="inline-flex items-center min-h-[44px] px-3 text-xs font-medium border"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Refresh ledger
            </button>
            <button
              type="button"
              onClick={() => setViewState(viewState === "error" ? "ready" : "error")}
              className="inline-flex items-center min-h-[44px] px-3 text-xs font-medium border"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-secondary)",
                borderColor: "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              {viewState === "error" ? "Restore ledger" : "Preview error state"}
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 p-4 border"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div className="lg:col-span-6 space-y-1">
            <label
              htmlFor="loan-search"
              className="block text-xs font-medium"
              style={{ color: "var(--ink-secondary)" }}
            >
              Search borrower, business, district, or loan ID
            </label>
            <div className="relative">
              <SearchIcon
                className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: "var(--ink-muted)" }}
              />
              <input
                id="loan-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Rahim, poultry, Cumilla, CRX-2026..."
                className="w-full min-h-[44px] pl-9 pr-3 text-sm border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--ink-primary)",
                  borderColor: "var(--border-strong)",
                  borderRadius: "var(--radius-sm)",
                }}
              />
            </div>
          </div>

          <div className="lg:col-span-3 space-y-1">
            <label
              htmlFor="region-filter"
              className="block text-xs font-medium"
              style={{ color: "var(--ink-secondary)" }}
            >
              Region
            </label>
            <select
              id="region-filter"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value as RegionFilter)}
              className="w-full min-h-[44px] px-3 text-sm border"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-strong)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <option value="all">All regions</option>
              <option value="Dhaka Metro">Dhaka Metro</option>
              <option value="District Town">District Towns</option>
            </select>
          </div>

          <div className="lg:col-span-3 space-y-1">
            <label
              htmlFor="status-filter"
              className="block text-xs font-medium"
              style={{ color: "var(--ink-secondary)" }}
            >
              Loan status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="w-full min-h-[44px] px-3 text-sm border"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                borderColor: "var(--border-strong)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <option value="all">All statuses</option>
              <option value="funding_open">Open for funding</option>
              <option value="funded_pending_disbursement">Pending disbursement</option>
              <option value="repaying">Repaying</option>
              <option value="human_review">Human review</option>
              <option value="completed">Repaid in full</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {viewState === "loading" && (
          <div
            role="status"
            aria-live="polite"
            className="space-y-4 p-6 border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <p className="text-sm font-medium" style={{ color: "var(--ink-secondary)" }}>
              Loading loan requests...
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-44 border animate-pulse"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "var(--radius-md)",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {viewState === "error" && (
          <div
            role="alert"
            className="p-6 border space-y-3"
            style={{
              backgroundColor: "var(--status-danger-tint)",
              color: "var(--status-danger-ink)",
              borderColor: "var(--status-danger)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangleIcon className="h-5 w-5 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold">
                  Could not refresh loan requests
                </h3>
                <p className="text-sm">
                  Simulated ledger connection interrupted. Your filter selection is preserved.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={triggerSimulatedRefresh}
              className="inline-flex items-center min-h-[44px] px-4 text-sm font-medium"
              style={{
                backgroundColor: "var(--status-danger)",
                color: "#FFFFFF",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Retry loading requests
            </button>
          </div>
        )}

        {/* Empty State */}
        {viewState === "ready" && filteredLoans.length === 0 && (
          <div
            className="p-8 border text-center space-y-3"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
              No loan requests match your current filters
            </h3>
            <p className="text-sm max-w-md mx-auto" style={{ color: "var(--ink-secondary)" }}>
              Try clearing your search term or switching region and status filters to view all 12 simulated requests.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center min-h-[44px] px-4 text-sm font-medium"
              style={{
                backgroundColor: "var(--brand-primary)",
                color: "var(--brand-on-primary)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Reset all filters
            </button>
          </div>
        )}

        {/* Loan Cards Grid */}
        {viewState === "ready" && filteredLoans.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredLoans.map((loan) => {
              const borrower = borrowersById.get(loan.borrowerId);
              if (!borrower) return null;
              const pct = Math.min(
                100,
                Math.round((loan.amountFundedBDT / loan.amountRequestedBDT) * 100)
              );
              const sampleReturn5k = calculateLenderExpectedReturn(
                5_000,
                loan.interestRate,
                loan.termMonths
              );

              return (
                <article
                  key={loan.id}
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
                        className="font-mono-code text-xs px-2 py-0.5"
                        style={{
                          backgroundColor: "var(--bg-subtle)",
                          color: "var(--ink-secondary)",
                          borderRadius: "var(--radius-xs)",
                        }}
                      >
                        {loan.id}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <LoanStatusTag status={loan.status} />
                        <KycStatusTag status={borrower.kycStatus} />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                        {borrower.businessName}
                      </h3>
                      <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                        {borrower.name} · {borrower.businessType} · {borrower.areaLabel}
                      </p>
                    </div>

                    <p className="text-sm" style={{ color: "var(--ink-primary)" }}>
                      {loan.purposeTitle}
                    </p>

                    <div
                      className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y text-sm"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      <div>
                        <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                          Requested
                        </p>
                        <p className="font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                          {formatBDT(loan.amountRequestedBDT)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                          Interest rate
                        </p>
                        <p className="font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                          {loan.interestRate}%/yr
                        </p>
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                          Term
                        </p>
                        <p className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                          {loan.termMonths} mo
                        </p>
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                          Exp. return (per ৳5k)
                        </p>
                        <p className="font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                          +{formatBDT(sampleReturn5k.expectedInterestBDT)}
                        </p>
                      </div>
                    </div>

                    {/* Funding progress */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="tabular-nums font-medium" style={{ color: "var(--ink-primary)" }}>
                          {formatBDT(loan.amountFundedBDT)} of {formatBDT(loan.amountRequestedBDT)} funded
                        </span>
                        <span className="tabular-nums" style={{ color: "var(--ink-secondary)" }}>
                          {loan.lenderCount} lenders · {pct}%
                        </span>
                      </div>
                      <div
                        className="w-full h-1.5 overflow-hidden"
                        style={{
                          backgroundColor: "var(--bg-inset)",
                          borderRadius: "var(--radius-full)",
                        }}
                      >
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: "var(--brand-primary)",
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: "var(--ink-secondary)" }}>
                      {loan.guarantorAttached && (
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheckIcon className="h-3.5 w-3.5" style={{ color: "var(--status-success)" }} />
                          Guarantor verified
                        </span>
                      )}
                      {!loan.guarantorAttached && <span>No guarantor</span>}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedLoanId(loan.id)}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-medium transition-colors"
                      style={{
                        backgroundColor:
                          loan.status === "funding_open"
                            ? "var(--brand-primary)"
                            : "var(--bg-subtle)",
                        color:
                          loan.status === "funding_open"
                            ? "var(--brand-on-primary)"
                            : "var(--ink-primary)",
                        border:
                          loan.status === "funding_open"
                            ? "none"
                            : "1px solid var(--border-default)",
                        borderRadius: "var(--radius-sm)",
                      }}
                    >
                      {loan.status === "funding_open" ? "Inspect & fund" : "View ledger details"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <LoanDetailModal
        loan={selectedLoan}
        borrower={selectedBorrower}
        availableBalanceBDT={availableBalance}
        perLoanCapBDT={MOCK_LENDER_PROFILE.perLoanLimitBDT}
        onClose={() => setSelectedLoanId(null)}
        onCommitFunds={handleCommitFunds}
      />
    </div>
  );
}
