"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatBDT } from "@/lib/format-bdt";
import {
  MOCK_BORROWERS,
  MOCK_LENDER_PROFILE,
  MOCK_LOAN_REQUESTS,
  type LoanRequest,
  type LoanStatus,
} from "@/mock";
import {
  AlertTriangleIcon,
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
  const [activeCommitted, setActiveCommitted] = useState(
    MOCK_LENDER_PROFILE.activeCommittedBDT
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [viewState, setViewState] = useState<ViewModeState>("ready");
  const [selectedLoanId, setSelectedLoanId] = useState<string | null>(null);

  const borrowersById = useMemo(() => {
    return new Map(MOCK_BORROWERS.map((b) => [b.id, b]));
  }, []);

  const featuredExampleLoan = useMemo(() => {
    return loans.find((l) => l.id === "CRX-2026-0401") ?? loans[0];
  }, [loans]);

  const featuredBorrower = featuredExampleLoan
    ? borrowersById.get(featuredExampleLoan.borrowerId) ?? null
    : null;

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
    setActiveCommitted((prev) => prev + amountBDT);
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
      {/* Asymmetric Opening: Left Narrative + Right Worked Passbook Example */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <h1 className="display-headline" style={{ color: "var(--ink-primary)" }}>
            Direct financing for Bangladeshi small businesses, funded in verifiable fractions.
          </h1>
          <p className="text-base sm:text-lg max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
            Credix connects verified small-business owners across Dhaka and district towns with everyday individual lenders. Borrowers share consented cash-flow records instead of formal collateral, and lenders commit from ৳1,000 per request.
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
            aria-label="Sample loan ledger breakdown"
            className="lg:col-span-5 border p-5 space-y-4"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: "var(--border-subtle)" }}>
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
                <dt style={{ color: "var(--ink-secondary)" }}>Funded ({featuredExampleLoan.lenderCount} lenders)</dt>
                <dd className="font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                  {formatBDT(featuredExampleLoan.amountFundedBDT)}
                </dd>
              </div>
              <div className="py-2 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
                <dt style={{ color: "var(--ink-secondary)" }}>Monthly installment ({featuredExampleLoan.termMonths} mo)</dt>
                <dd className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                  {formatBDT(featuredExampleLoan.monthlyInstallmentBDT, { decimals: 2 })}
                </dd>
              </div>
              <div className="py-2 flex items-center justify-between gap-4" style={{ borderColor: "var(--border-subtle)" }}>
                <dt style={{ color: "var(--ink-secondary)" }}>Platform fee (2% Ujrah)</dt>
                <dd className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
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

      {/* Simulated Lender Passbook Strip */}
      <section
        aria-label="Simulated lender portfolio summary"
        className="border p-4 sm:p-5"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div>
            <h2 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
              {MOCK_LENDER_PROFILE.name}
            </h2>
            <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
              Voluntary Trust Level {MOCK_LENDER_PROFILE.trustLevel}: maximum {formatBDT(MOCK_LENDER_PROFILE.perLoanLimitBDT)} per borrower request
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
            Trust Ladder Level {MOCK_LENDER_PROFILE.trustLevel}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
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
              Active committed capital
            </p>
            <p className="kpi-lg" style={{ color: "var(--brand-text)" }}>
              {formatBDT(activeCommitted)}
            </p>
          </div>
          <div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Repayments received (simulated)
            </p>
            <p className="kpi-lg" style={{ color: "var(--ink-primary)" }}>
              {formatBDT(MOCK_LENDER_PROFILE.repaymentsReceivedBDT)}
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
              Every open request includes consented cash-flow factors and separated 2% Ujrah fee calculations.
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
            <label htmlFor="loan-search" className="block text-xs font-medium" style={{ color: "var(--ink-secondary)" }}>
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
            <label htmlFor="region-filter" className="block text-xs font-medium" style={{ color: "var(--ink-secondary)" }}>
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
            <label htmlFor="status-filter" className="block text-xs font-medium" style={{ color: "var(--ink-secondary)" }}>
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

        {/* Loading State (R-27) */}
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

        {/* Error State (R-27) */}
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

        {/* Empty State (R-27) */}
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

        {/* Loan Cards Grid (2-column on tablet/desktop, 1-column on mobile) */}
        {viewState === "ready" && filteredLoans.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredLoans.map((loan) => {
              const borrower = borrowersById.get(loan.borrowerId);
              if (!borrower) return null;
              const pct = Math.min(
                100,
                Math.round((loan.amountFundedBDT / loan.amountRequestedBDT) * 100)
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
                      className="grid grid-cols-3 gap-3 py-3 border-y text-sm"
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
                          Installment
                        </p>
                        <p className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                          {formatBDT(loan.monthlyInstallmentBDT, { decimals: 2 })}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                          Term
                        </p>
                        <p className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                          {loan.termMonths} months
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
