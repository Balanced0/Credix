export interface LoanBreakdown {
  principalBDT: number;
  annualInterestRatePct: number;
  termMonths: number;
  interestBDT: number;
  totalRepaymentBDT: number;
  monthlyInstallmentBDT: number;
  platformFeeBDT: number;
}

export interface LenderReturnPreview {
  contributionBDT: number;
  expectedInterestBDT: number;
  expectedTotalBackBDT: number;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Compute conventional simple-interest repayment breakdown.
 * Installment = (principal + simple interest) / months.
 * The 2% platform fee is tracked separately and not added to installments.
 */
export function calculateLoanBreakdown(
  principalBDT: number,
  annualInterestRatePct: number,
  termMonths: number
): LoanBreakdown {
  const interestBDT = round2(
    principalBDT * (annualInterestRatePct / 100) * (termMonths / 12)
  );
  const totalRepaymentBDT = round2(principalBDT + interestBDT);
  const monthlyInstallmentBDT = round2(totalRepaymentBDT / termMonths);
  const platformFeeBDT = round2(principalBDT * 0.02);

  return {
    principalBDT,
    annualInterestRatePct,
    termMonths,
    interestBDT,
    totalRepaymentBDT,
    monthlyInstallmentBDT,
    platformFeeBDT,
  };
}

/**
 * Compute expected simple-interest return for a fractional lender contribution.
 */
export function calculateLenderExpectedReturn(
  contributionBDT: number,
  annualInterestRatePct: number,
  termMonths: number
): LenderReturnPreview {
  const expectedInterestBDT = round2(
    contributionBDT * (annualInterestRatePct / 100) * (termMonths / 12)
  );
  const expectedTotalBackBDT = round2(contributionBDT + expectedInterestBDT);

  return {
    contributionBDT,
    expectedInterestBDT,
    expectedTotalBackBDT,
  };
}
