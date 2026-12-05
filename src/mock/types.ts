export type KycVerificationStatus = "verified" | "pending_review";

export type BusinessCategory =
  | "Mudi Dokan"
  | "Tailoring"
  | "Poultry"
  | "Rickshaw Garage"
  | "Pharmacy"
  | "Tea & Snacks"
  | "Handloom Weaving"
  | "Vegetable Wholesale";

export interface FinancialAssessment {
  consentedMonthlyIncomeBDT: number;
  estimatedMonthlyExpensesBDT: number;
  existingMonthlyObligationsBDT: number;
  availableRepaymentCapacityBDT: number;
  dataSourceSummary: string;
  consistencyCheckStatus: "matched" | "review_requested";
  humanReviewAvailable: true;
}

export interface Borrower {
  id: string;
  name: string;
  businessName: string;
  businessType: BusinessCategory;
  cityOrDistrict: string;
  areaLabel: string;
  regionType: "Dhaka Metro" | "District Town";
  yearsOperating: number;
  kycStatus: KycVerificationStatus;
  kycNote: string;
  hasGuarantor: boolean;
  guarantorName?: string;
  guarantorRelation?: string;
  financialAssessment: FinancialAssessment;
}

export type LoanStatus =
  | "funding_open"
  | "funded_pending_disbursement"
  | "repaying"
  | "completed"
  | "human_review";

export interface LoanRequest {
  id: string;
  borrowerId: string;
  purposeTitle: string;
  purposeDetails: string;
  amountRequestedBDT: number;
  amountFundedBDT: number;
  lenderCount: number;
  termMonths: 3 | 6 | 9 | 12;
  /** Risk-based annual simple interest rate (% per year). */
  interestRate: number;
  totalInterestBDT: number;
  totalRepaymentBDT: number;
  monthlyInstallmentBDT: number;
  /** Separate 2% platform service fee (not included in monthly installments). */
  platformFeeBDT: number;
  status: LoanStatus;
  guarantorAttached: boolean;
  aiAssessmentFactors: string[];
  createdAt: string;
  nextDueDate?: string;
  installmentsPaid: number;
}

export interface LenderCommitment {
  loanId: string;
  committedBDT: number;
  interestEarnedToDateBDT: number;
}

export interface TrustLadderLevel {
  level: 1 | 2 | 3 | 4;
  title: string;
  contributionLimitBDT: number;
  eligibilitySummary: string;
}

export interface ShieldFundSnapshot {
  reserveBalanceBDT: number;
  exampleEligibleClaimBDT: number;
  remainingAfterExampleBDT: number;
  policySummary: string;
}

export interface SimulatedLenderProfile {
  name: string;
  availableBalanceBDT: number;
  trustLevel: 1 | 2 | 3 | 4;
  perLoanLimitBDT: number;
  activeCommittedBDT: number;
  repaymentsReceivedBDT: number;
  initialCommitments: LenderCommitment[];
}
