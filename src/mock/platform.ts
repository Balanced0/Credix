import type {
  ShieldFundSnapshot,
  SimulatedLenderProfile,
  TrustLadderLevel,
} from "./types";

export const TRUST_LADDER_LEVELS: TrustLadderLevel[] = [
  {
    level: 1,
    title: "Starter Limit",
    contributionLimitBDT: 1_000,
    eligibilitySummary: "Phone OTP and basic identity check completed.",
  },
  {
    level: 2,
    title: "Verified Lender",
    contributionLimitBDT: 5_000,
    eligibilitySummary: "Full NID KYC completed and first repayment cycle observed.",
  },
  {
    level: 3,
    title: "Diversified Lender",
    contributionLimitBDT: 10_000,
    eligibilitySummary: "Active across 3+ borrowers with voluntary risk acknowledgements.",
  },
  {
    level: 4,
    title: "Established Cap",
    contributionLimitBDT: 20_000,
    eligibilitySummary: "Maximum individual per-loan limit enabled by lender preference.",
  },
];

export const SHIELD_FUND_SNAPSHOT: ShieldFundSnapshot = {
  reserveBalanceBDT: 50_000,
  exampleEligibleClaimBDT: 8_000,
  remainingAfterExampleBDT: 42_000,
  policySummary:
    "Conditional protection reserve funded by an allocated portion of platform revenue. Claims follow written eligibility rules and depend on available reserve balance; it is never guaranteed protection.",
};

export const MOCK_LENDER_PROFILE: SimulatedLenderProfile = {
  name: "Mahmudul Karim (Simulated Lender)",
  availableBalanceBDT: 35_000,
  trustLevel: 3,
  perLoanLimitBDT: 10_000,
  activeCommittedBDT: 25_000,
  repaymentsReceivedBDT: 14_500,
  initialCommitments: [
    {
      loanId: "CRX-2026-0401",
      committedBDT: 5_000,
      interestEarnedToDateBDT: 0,
    },
    {
      loanId: "CRX-2026-0410",
      committedBDT: 5_000,
      interestEarnedToDateBDT: 200,
    },
    {
      loanId: "CRX-2026-0412",
      committedBDT: 10_000,
      interestEarnedToDateBDT: 816.67,
    },
    {
      loanId: "CRX-2026-0403",
      committedBDT: 5_000,
      interestEarnedToDateBDT: 0,
    },
  ],
};
