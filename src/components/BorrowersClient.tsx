"use client";

import { useMemo, useState } from "react";
import { formatBDT } from "@/lib/format-bdt";
import { MOCK_BORROWERS, MOCK_LOAN_REQUESTS, type Borrower } from "@/mock";
import { ShieldCheckIcon } from "./Icons";
import { KycStatusTag } from "./StatusTag";

type RegionTab = "all" | "Dhaka Metro" | "District Town";

export function BorrowersClient() {
  const [regionTab, setRegionTab] = useState<RegionTab>("all");
  const [selectedBorrowerId, setSelectedBorrowerId] = useState<string>(
    MOCK_BORROWERS[0]?.id ?? ""
  );

  const loansCountByBorrower = useMemo(() => {
    const counts = new Map<string, number>();
    for (const loan of MOCK_LOAN_REQUESTS) {
      counts.set(loan.borrowerId, (counts.get(loan.borrowerId) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filteredBorrowers = useMemo(() => {
    if (regionTab === "all") return MOCK_BORROWERS;
    return MOCK_BORROWERS.filter((b) => b.regionType === regionTab);
  }, [regionTab]);

  const selectedBorrower: Borrower | null = useMemo(() => {
    return (
      filteredBorrowers.find((b) => b.id === selectedBorrowerId) ??
      filteredBorrowers[0] ??
      null
    );
  }, [filteredBorrowers, selectedBorrowerId]);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="page-title" style={{ color: "var(--ink-primary)" }}>
          Verified small-business borrowers ({filteredBorrowers.length})
        </h1>
        <p className="text-sm sm:text-base max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
          Each borrower profile pairs identity verification with consented monthly cash-flow figures so lenders see repayment capacity before committing funds.
        </p>
      </header>

      {/* Region Tabs */}
      <div role="tablist" aria-label="Filter borrowers by region" className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: `All regions (${MOCK_BORROWERS.length})` },
            {
              id: "Dhaka Metro",
              label: `Dhaka Metro (${MOCK_BORROWERS.filter((b) => b.regionType === "Dhaka Metro").length})`,
            },
            {
              id: "District Town",
              label: `District Towns (${MOCK_BORROWERS.filter((b) => b.regionType === "District Town").length})`,
            },
          ] as const
        ).map((tab) => {
          const active = regionTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setRegionTab(tab.id)}
              className="inline-flex items-center min-h-[44px] px-4 text-sm font-medium border"
              style={{
                backgroundColor: active ? "var(--brand-tint)" : "var(--bg-surface)",
                color: active ? "var(--brand-ink)" : "var(--ink-primary)",
                borderColor: active ? "var(--brand-primary)" : "var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Desktop / Tablet Passbook Ledger Table */}
      <div
        className="hidden md:block border overflow-x-auto"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-default)",
          borderRadius: "var(--radius-md)",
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
              <th scope="col" className="py-3 px-4">Business &amp; owner</th>
              <th scope="col" className="py-3 px-4">Category &amp; location</th>
              <th scope="col" className="py-3 px-4">Verification</th>
              <th scope="col" className="py-3 px-4 text-right">Monthly income</th>
              <th scope="col" className="py-3 px-4 text-right">Net capacity</th>
              <th scope="col" className="py-3 px-4 text-right">Loans</th>
              <th scope="col" className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
            {filteredBorrowers.map((b) => {
              const isSelected = selectedBorrower?.id === b.id;
              return (
                <tr
                  key={b.id}
                  style={{
                    backgroundColor: isSelected ? "var(--bg-subtle)" : "transparent",
                  }}
                >
                  <td className="py-3.5 px-4">
                    <p className="font-semibold" style={{ color: "var(--ink-primary)" }}>
                      {b.businessName}
                    </p>
                    <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                      {b.name} · {b.yearsOperating} yrs
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p style={{ color: "var(--ink-primary)" }}>{b.businessType}</p>
                    <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                      {b.areaLabel}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 space-y-1">
                    <div>
                      <KycStatusTag status={b.kycStatus} />
                    </div>
                    {b.hasGuarantor && (
                      <p className="inline-flex items-center gap-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
                        <ShieldCheckIcon className="h-3.5 w-3.5" style={{ color: "var(--status-success)" }} />
                        Guarantor attached
                      </p>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                    {formatBDT(b.financialAssessment.consentedMonthlyIncomeBDT)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                    {formatBDT(b.financialAssessment.availableRepaymentCapacityBDT)}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums" style={{ color: "var(--ink-secondary)" }}>
                    {loansCountByBorrower.get(b.id) ?? 0}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedBorrowerId(b.id)}
                      className="inline-flex items-center min-h-[44px] px-3 text-xs font-medium border"
                      style={{
                        backgroundColor: isSelected ? "var(--brand-primary)" : "var(--bg-surface)",
                        color: isSelected ? "var(--brand-on-primary)" : "var(--ink-primary)",
                        borderColor: isSelected ? "var(--brand-primary)" : "var(--border-default)",
                        borderRadius: "var(--radius-sm)",
                      }}
                    >
                      {isSelected ? "Inspecting" : "View assessment"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Reflow Ledger Cards (< 640px / < md) */}
      <div className="md:hidden space-y-3">
        {filteredBorrowers.map((b) => {
          const isSelected = selectedBorrower?.id === b.id;
          return (
            <article
              key={b.id}
              className="border p-4 space-y-3"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: isSelected ? "var(--brand-primary)" : "var(--border-default)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                    {b.businessName}
                  </h2>
                  <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                    {b.name} · {b.businessType} · {b.areaLabel}
                  </p>
                </div>
                <KycStatusTag status={b.kycStatus} />
              </div>

              <dl className="grid grid-cols-2 gap-2 text-sm border-y py-2.5" style={{ borderColor: "var(--border-subtle)" }}>
                <div>
                  <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>Monthly income</dt>
                  <dd className="font-medium tabular-nums" style={{ color: "var(--ink-primary)" }}>
                    {formatBDT(b.financialAssessment.consentedMonthlyIncomeBDT)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>Available capacity</dt>
                  <dd className="font-semibold tabular-nums" style={{ color: "var(--brand-text)" }}>
                    {formatBDT(b.financialAssessment.availableRepaymentCapacityBDT)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setSelectedBorrowerId(b.id)}
                className="w-full inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-medium border"
                style={{
                  backgroundColor: isSelected ? "var(--brand-primary)" : "var(--bg-subtle)",
                  color: isSelected ? "var(--brand-on-primary)" : "var(--ink-primary)",
                  borderColor: isSelected ? "var(--brand-primary)" : "var(--border-default)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                {isSelected ? "Selected below" : "View assessment"}
              </button>
            </article>
          );
        })}
      </div>

      {/* Selected Borrower Assessment Inspector */}
      {selectedBorrower && (
        <section
          aria-label="Selected borrower financial assessment"
          className="border p-5 space-y-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: "var(--border-subtle)" }}>
            <div>
              <h2 className="text-base font-semibold" style={{ color: "var(--ink-primary)" }}>
                Assessment detail: {selectedBorrower.businessName} ({selectedBorrower.name})
              </h2>
              <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                {selectedBorrower.kycNote}
              </p>
            </div>
            <span className="font-mono-code text-xs px-2 py-0.5" style={{ backgroundColor: "var(--bg-subtle)", color: "var(--ink-secondary)", borderRadius: "var(--radius-xs)" }}>
              {selectedBorrower.id}
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="p-3 border" style={{ borderColor: "var(--border-subtle)", borderRadius: "var(--radius-sm)" }}>
              <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>Monthly income</dt>
              <dd className="text-base font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                {formatBDT(selectedBorrower.financialAssessment.consentedMonthlyIncomeBDT, { decimals: 2 })}
              </dd>
            </div>
            <div className="p-3 border" style={{ borderColor: "var(--border-subtle)", borderRadius: "var(--radius-sm)" }}>
              <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>Monthly expenses</dt>
              <dd className="text-base font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                -{formatBDT(selectedBorrower.financialAssessment.estimatedMonthlyExpensesBDT, { decimals: 2 })}
              </dd>
            </div>
            <div className="p-3 border" style={{ borderColor: "var(--border-subtle)", borderRadius: "var(--radius-sm)" }}>
              <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>Existing obligations</dt>
              <dd className="text-base font-semibold tabular-nums" style={{ color: "var(--ink-primary)" }}>
                -{formatBDT(selectedBorrower.financialAssessment.existingMonthlyObligationsBDT, { decimals: 2 })}
              </dd>
            </div>
            <div className="p-3 border" style={{ borderColor: "var(--brand-primary)", backgroundColor: "var(--brand-tint)", borderRadius: "var(--radius-sm)" }}>
              <dt className="text-xs" style={{ color: "var(--brand-ink)" }}>Available capacity</dt>
              <dd className="text-base font-semibold tabular-nums" style={{ color: "var(--brand-ink)" }}>
                {formatBDT(selectedBorrower.financialAssessment.availableRepaymentCapacityBDT, { decimals: 2 })}
              </dd>
            </div>
          </dl>

          <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
            Consented source: {selectedBorrower.financialAssessment.dataSourceSummary}.{" "}
            {selectedBorrower.hasGuarantor
              ? `Guarantor on file: ${selectedBorrower.guarantorName} (${selectedBorrower.guarantorRelation}).`
              : "No guarantor attached to this profile."}
          </p>
        </section>
      )}
    </div>
  );
}
