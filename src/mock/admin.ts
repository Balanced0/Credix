export type VerificationDecision =
  | "pending"
  | "approved"
  | "more_info_requested"
  | "escalated";

export interface VerificationQueueItem {
  id: string;
  applicantName: string;
  businessName: string;
  location: string;
  submittedAt: string;
  aiConsistencyStatus: "matched" | "mismatch" | "unclear";
  aiConsistencySummary: string;
  livenessPartnerStatus: string;
  decision: VerificationDecision;
}

export type FraudReviewStatus =
  | "Flagged for review"
  | "Assigned to reviewer"
  | "Cleared after review";

export interface FraudAlertItem {
  id: string;
  accountRef: string;
  region: string;
  reasonFlagged: string;
  confidencePct: number;
  status: FraudReviewStatus;
  detectedAt: string;
  recommendedStep: string;
}

export interface ShieldFundClaim {
  id: string;
  loanRef: string;
  borrowerSector: string;
  claimAmountBDT: number;
  submittedAt: string;
  status: "Approved & paid" | "Under review" | "Eligibility not met";
}

export interface ShieldUtilisationPoint {
  month: string;
  reserveBalanceBDT: number;
  claimsPaidBDT: number;
}

export interface RepaymentPerformancePoint {
  month: string;
  onTimeCount: number;
  lateCount: number;
  overdueCount: number;
}

export interface FundingProgressChartPoint {
  loanId: string;
  label: string;
  fundedBDT: number;
  remainingBDT: number;
}

export const MOCK_VERIFICATION_QUEUE: VerificationQueueItem[] = [
  {
    id: "KYC-1042",
    applicantName: "Jahangir Alam",
    businessName: "Alam Sabji Aarot",
    location: "Mohammadpur Krishi Market, Dhaka",
    submittedAt: "2026-12-03",
    aiConsistencyStatus: "mismatch",
    aiConsistencySummary:
      "Name and DOB match NID; stall lease ward differs from NID permanent address.",
    livenessPartnerStatus: "Passed via partner (demo)",
    decision: "pending",
  },
  {
    id: "KYC-1043",
    applicantName: "Rasheda Parvin",
    businessName: "Parvin Boutique & Embroidery",
    location: "Chashara, Narayanganj",
    submittedAt: "2026-12-04",
    aiConsistencyStatus: "matched",
    aiConsistencySummary:
      "Full name, DOB, and trade license serial match across all uploaded pages.",
    livenessPartnerStatus: "Passed via partner (demo)",
    decision: "pending",
  },
  {
    id: "KYC-1044",
    applicantName: "Anwar Hossain",
    businessName: "Hossain Cycle & Parts",
    location: "Joydebpur, Gazipur",
    submittedAt: "2026-12-04",
    aiConsistencyStatus: "unclear",
    aiConsistencySummary:
      "NID front OCR passed; back barcode cropped and needs clearer image.",
    livenessPartnerStatus: "Passed via partner (demo)",
    decision: "pending",
  },
  {
    id: "KYC-1045",
    applicantName: "Sabina Yasmin",
    businessName: "Yasmin Dairy & Sweet",
    location: "Ganginarpar, Mymensingh",
    submittedAt: "2026-12-05",
    aiConsistencyStatus: "matched",
    aiConsistencySummary:
      "NID details and MFS merchant account holder name match consistently.",
    livenessPartnerStatus: "Passed via partner (demo)",
    decision: "pending",
  },
];

export const MOCK_FRAUD_ALERTS: FraudAlertItem[] = [
  {
    id: "FRD-401",
    accountRef: "ACCT-8821 (Dhaka)",
    region: "Dhaka Metro",
    reasonFlagged: "Same device used by 3 accounts",
    confidencePct: 88,
    status: "Flagged for review",
    detectedAt: "2026-12-05 11:20",
    recommendedStep: "Confirm whether a shared shop mobile or agent handset is in use.",
  },
  {
    id: "FRD-402",
    accountRef: "ACCT-7934 (Cumilla)",
    region: "District Town",
    reasonFlagged: "NID name mismatch",
    confidencePct: 81,
    status: "Flagged for review",
    detectedAt: "2026-12-04 16:45",
    recommendedStep: "Compare Bengali spelling variations on NID against MFS profile.",
  },
  {
    id: "FRD-403",
    accountRef: "ACCT-9012 (Gazipur)",
    region: "District Town",
    reasonFlagged: "Repeated applications with altered MFS statement dates",
    confidencePct: 76,
    status: "Flagged for review",
    detectedAt: "2026-12-04 09:15",
    recommendedStep: "Request original PDF statement directly from authorized provider.",
  },
  {
    id: "FRD-404",
    accountRef: "ACCT-6410 (Sylhet)",
    region: "District Town",
    reasonFlagged: "Unusual withdrawal change after login from new city",
    confidencePct: 72,
    status: "Flagged for review",
    detectedAt: "2026-12-03 19:05",
    recommendedStep: "Verify account owner via callback OTP before enabling payouts.",
  },
];

export const MOCK_SHIELD_FUND_CLAIMS: ShieldFundClaim[] = [
  {
    id: "CLM-2026-018",
    loanRef: "CRX-2026-0311",
    borrowerSector: "Poultry (Bogura)",
    claimAmountBDT: 8_000,
    submittedAt: "2026-11-18",
    status: "Approved & paid",
  },
  {
    id: "CLM-2026-019",
    loanRef: "CRX-2026-0344",
    borrowerSector: "Rickshaw Garage (Gazipur)",
    claimAmountBDT: 5_500,
    submittedAt: "2026-11-29",
    status: "Under review",
  },
  {
    id: "CLM-2026-020",
    loanRef: "CRX-2026-0359",
    borrowerSector: "Tea Stall (Dhaka)",
    claimAmountBDT: 3_000,
    submittedAt: "2026-12-01",
    status: "Eligibility not met",
  },
];

export const MOCK_SHIELD_UTILISATION: ShieldUtilisationPoint[] = [
  { month: "Jul", reserveBalanceBDT: 36_000, claimsPaidBDT: 0 },
  { month: "Aug", reserveBalanceBDT: 40_000, claimsPaidBDT: 2_000 },
  { month: "Sep", reserveBalanceBDT: 43_500, claimsPaidBDT: 3_500 },
  { month: "Oct", reserveBalanceBDT: 47_000, claimsPaidBDT: 2_500 },
  { month: "Nov", reserveBalanceBDT: 42_000, claimsPaidBDT: 8_000 },
  { month: "Dec", reserveBalanceBDT: 50_000, claimsPaidBDT: 0 },
];

export const MOCK_REPAYMENT_PERFORMANCE: RepaymentPerformancePoint[] = [
  { month: "Jul", onTimeCount: 18, lateCount: 2, overdueCount: 1 },
  { month: "Aug", onTimeCount: 22, lateCount: 3, overdueCount: 1 },
  { month: "Sep", onTimeCount: 26, lateCount: 2, overdueCount: 2 },
  { month: "Oct", onTimeCount: 29, lateCount: 3, overdueCount: 1 },
  { month: "Nov", onTimeCount: 33, lateCount: 2, overdueCount: 2 },
  { month: "Dec", onTimeCount: 35, lateCount: 3, overdueCount: 1 },
];

export const MOCK_FUNDING_PROGRESS_CHART: FundingProgressChartPoint[] = [
  { loanId: "CRX-0401", label: "Mudi (Mirpur)", fundedBDT: 15_000, remainingBDT: 5_000 },
  { loanId: "CRX-0402", label: "Tailor (Cumilla)", fundedBDT: 15_000, remainingBDT: 10_000 },
  { loanId: "CRX-0403", label: "Poultry (Bogura)", fundedBDT: 40_000, remainingBDT: 20_000 },
  { loanId: "CRX-0404", label: "Garage (Jatrabari)", fundedBDT: 25_000, remainingBDT: 20_000 },
  { loanId: "CRX-0405", label: "Handloom (Rajshahi)", fundedBDT: 10_000, remainingBDT: 20_000 },
  { loanId: "CRX-0406", label: "Pharmacy (Savar)", fundedBDT: 65_000, remainingBDT: 35_000 },
  { loanId: "CRX-0407", label: "Tea (Sylhet)", fundedBDT: 10_000, remainingBDT: 5_000 },
];
