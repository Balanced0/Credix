export interface HardcodedKycDemoResult {
  demoLabel: "Demo data";
  fullName: string;
  dateOfBirth: string;
  nidNumber: string;
  documentConsistencyLabel: string;
  livenessStatusLabel: string;
  sampleFilenames: {
    nidFront: string;
    nidBack: string;
    selfie: string;
  };
}

export interface AssessmentFactor {
  id: string;
  direction: "positive" | "negative";
  label: string;
  detail: string;
}

export interface InterestRateFactor {
  id: string;
  impact: string;
  label: string;
}

export interface HardcodedAssessmentDemoResult {
  demoLabel: "Demo data";
  monthlyIncomeBDT: number;
  monthlyExpensesBDT: number;
  existingObligationsBDT: number;
  availableRepaymentCapacityBDT: number;
  recommendedInterestRatePct: number;
  riskRateRangeLabel: string;
  rateFactors: InterestRateFactor[];
  dataSourceNote: string;
  factors: AssessmentFactor[];
}

export interface FractionalContribution {
  lenderLabel: string;
  amountBDT: number;
}

export const DEMO_KYC_RESULT: HardcodedKycDemoResult = {
  demoLabel: "Demo data",
  fullName: "Rahim Uddin",
  dateOfBirth: "14 March 1989",
  nidNumber: "1989 2614 8291 04821",
  documentConsistencyLabel: "Name and DOB match across NID front, back, and selfie",
  livenessStatusLabel: "Verified via partner (demo)",
  sampleFilenames: {
    nidFront: "rahim-nid-front-demo.jpg",
    nidBack: "rahim-nid-back-demo.jpg",
    selfie: "rahim-live-selfie-demo.jpg",
  },
};

export const DEMO_FINANCIAL_ASSESSMENT: HardcodedAssessmentDemoResult = {
  demoLabel: "Demo data",
  monthlyIncomeBDT: 48_000,
  monthlyExpensesBDT: 27_000,
  existingObligationsBDT: 3_500,
  availableRepaymentCapacityBDT: 17_500,
  recommendedInterestRatePct: 12,
  riskRateRangeLabel: "10% to 16% risk-based annual simple interest",
  rateFactors: [
    {
      id: "base-rate",
      impact: "14.0% base",
      label: "Standard small-retail working-capital baseline",
    },
    {
      id: "tenure-discount",
      impact: "-1.5%",
      label: "6 years operating Rahim Mudi Bhandar in Mirpur-10",
    },
    {
      id: "repayment-discount",
      impact: "-1.0%",
      label: "Previous ৳15,000 loan (CRX-2026-0409) repaid on time",
    },
    {
      id: "guarantor-discount",
      impact: "-0.5%",
      label: "Verified family guarantor attached",
    },
    {
      id: "obligation-spread",
      impact: "+1.0%",
      label: "Existing ৳3,500 monthly supplier credit obligation",
    },
  ],
  dataSourceNote:
    "Consented 3-month MFS merchant records and wholesale supplier purchase slips",
  factors: [
    {
      id: "operating-history",
      direction: "positive",
      label: "6 years operating Rahim Mudi Bhandar in Mirpur-10",
      detail: "Raises stability based on steady neighborhood footfall and shop tenure.",
    },
    {
      id: "mfs-consistency",
      direction: "positive",
      label: "Consistent monthly MFS settlement inflows",
      detail: "Raises capacity because weekly inflows stayed within a predictable band.",
    },
    {
      id: "prior-repayment",
      direction: "positive",
      label: "Prior ৳15,000 loan (CRX-2026-0409) settled on schedule",
      detail: "Raises verification confidence (never treated as a guarantee of future payment).",
    },
    {
      id: "existing-obligation",
      direction: "negative",
      label: "Existing ৳3,500 monthly supplier credit obligation",
      detail: "Lowers net available capacity so new installments do not crowd existing dues.",
    },
    {
      id: "inventory-seasonality",
      direction: "negative",
      label: "Wholesale price swings in cooking oil and lentils",
      detail: "Lowers margin buffer to account for monthly restocking cost changes.",
    },
  ],
};

export const DEMO_LOAN_APPLICATION_DEFAULTS = {
  principalBDT: 20_000,
  purpose: "Dry goods, rice, and cooking oil inventory restock",
  tenureMonths: 6 as 3 | 6 | 9 | 12,
  interestRatePct: 12,
  guarantorEnabled: true,
  guarantorName: "Kamal Uddin",
  guarantorRelation: "Elder brother",
  platformFeeRate: 0.02,
};

/**
 * Split a total principal into realistic fractional lender contributions
 * for the Step 4 Borrower Dashboard demo.
 */
export function buildDemoFractionalContributions(
  principalBDT: number
): FractionalContribution[] {
  if (principalBDT === 20_000) {
    return [
      { lenderLabel: "Lender A (Dhaka)", amountBDT: 5_000 },
      { lenderLabel: "Lender B (Cumilla)", amountBDT: 5_000 },
      { lenderLabel: "Lender C (Sylhet)", amountBDT: 5_000 },
      { lenderLabel: "Lender D (Bogura)", amountBDT: 5_000 },
    ];
  }

  const lenderLabels = [
    "Lender A (Dhaka)",
    "Lender B (Cumilla)",
    "Lender C (Sylhet)",
    "Lender D (Bogura)",
  ];
  const baseShare = Math.floor(principalBDT / 4 / 500) * 500;
  const remainder = principalBDT - baseShare * 4;

  return lenderLabels.map((label, idx) => ({
    lenderLabel: label,
    amountBDT: idx === 0 ? baseShare + remainder : baseShare,
  }));
}
