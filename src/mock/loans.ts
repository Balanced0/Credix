import { calculateLoanBreakdown } from "@/lib/loan-math";
import type { LoanRequest } from "./types";

function buildLoan(
  base: Omit<
    LoanRequest,
    | "totalInterestBDT"
    | "totalRepaymentBDT"
    | "monthlyInstallmentBDT"
    | "platformFeeBDT"
  >
): LoanRequest {
  const calc = calculateLoanBreakdown(
    base.amountRequestedBDT,
    base.interestRate,
    base.termMonths
  );
  return {
    ...base,
    totalInterestBDT: calc.interestBDT,
    totalRepaymentBDT: calc.totalRepaymentBDT,
    monthlyInstallmentBDT: calc.monthlyInstallmentBDT,
    platformFeeBDT: calc.platformFeeBDT,
  };
}

export const MOCK_LOAN_REQUESTS: LoanRequest[] = [
  buildLoan({
    id: "CRX-2026-0401",
    borrowerId: "BRW-01",
    purposeTitle: "Dry goods, rice, and cooking oil inventory restock",
    purposeDetails:
      "Bulk purchase of 25kg rice sacks, lentils, and edible oil from Badamtoli wholesale market to meet monthly neighborhood demand.",
    amountRequestedBDT: 20_000,
    amountFundedBDT: 15_000,
    lenderCount: 3,
    termMonths: 6,
    interestRate: 12,
    status: "funding_open",
    guarantorAttached: true,
    aiAssessmentFactors: [
      "Proposed ৳3,533.33 monthly installment is 20% of ৳17,500 available repayment capacity.",
      "6 years operating in the same Mirpur-10 shop location with verified guarantor.",
      "Prior ৳15,000 loan (CRX-2026-0409) repaid on schedule across 3 installments.",
    ],
    createdAt: "2026-11-28",
    installmentsPaid: 0,
  }),
  buildLoan({
    id: "CRX-2026-0402",
    borrowerId: "BRW-02",
    purposeTitle: "Two Juki overlock sewing machines for bridal tailoring orders",
    purposeDetails:
      "Adding two high-speed overlock units to clear seasonal order backlog without subcontracting stitching work.",
    amountRequestedBDT: 25_000,
    amountFundedBDT: 15_000,
    lenderCount: 3,
    termMonths: 6,
    interestRate: 11.5,
    status: "funding_open",
    guarantorAttached: true,
    aiAssessmentFactors: [
      "Zero existing monthly loan obligations reported in consented MFS statements.",
      "Proposed ৳4,406.25 installment fits within ৳20,500 available monthly capacity.",
      "Currently repaying CRX-2026-0410 on time (4 of 6 installments cleared).",
    ],
    createdAt: "2026-11-29",
    installmentsPaid: 0,
  }),
  buildLoan({
    id: "CRX-2026-0403",
    borrowerId: "BRW-03",
    purposeTitle: "Poultry starter feed and cold-chain vaccine batch",
    purposeDetails:
      "Working capital for 600-bird broiler cycle feed bags and veterinary immunization supplies.",
    amountRequestedBDT: 60_000,
    amountFundedBDT: 40_000,
    lenderCount: 5,
    termMonths: 9,
    interestRate: 14,
    status: "funding_open",
    guarantorAttached: false,
    aiAssessmentFactors: [
      "Monthly installment (৳7,366.67) is 29% of ৳25,000 available repayment capacity.",
      "Higher 14%/yr risk rate set because no guarantor is attached and batch revenue is seasonal.",
      "Verified KYC and feed supplier invoices support working-capital need.",
    ],
    createdAt: "2026-11-25",
    installmentsPaid: 0,
  }),
  buildLoan({
    id: "CRX-2026-0404",
    borrowerId: "BRW-04",
    purposeTitle: "Six battery-rickshaw charger units and spare tyres",
    purposeDetails:
      "Replacing worn charging rectifiers and stocking 12 spare tyres for daily garage fleet maintenance.",
    amountRequestedBDT: 45_000,
    amountFundedBDT: 25_000,
    lenderCount: 4,
    termMonths: 6,
    interestRate: 12.5,
    status: "funding_open",
    guarantorAttached: true,
    aiAssessmentFactors: [
      "Daily rental receipts show steady cash flow across 8 operating years.",
      "Existing obligations of ৳8,000/month already deducted from ৳24,000 remaining capacity.",
      "Garage landlord registered as verified guarantor.",
    ],
    createdAt: "2026-11-30",
    installmentsPaid: 0,
  }),
  buildLoan({
    id: "CRX-2026-0405",
    borrowerId: "BRW-05",
    purposeTitle: "Cotton yarn cones and natural dye batch for 40 sarees",
    purposeDetails:
      "Purchasing 80-count combed cotton yarn from Sirajganj suppliers for winter wholesale orders.",
    amountRequestedBDT: 30_000,
    amountFundedBDT: 10_000,
    lenderCount: 2,
    termMonths: 6,
    interestRate: 11,
    status: "funding_open",
    guarantorAttached: true,
    aiAssessmentFactors: [
      "Consented MFS inflows match wholesale buyer invoices over the last 4 months.",
      "Proposed ৳5,275.00/month installment covers 26% of ৳20,000 available capacity.",
      "Spouse verified as guarantor with signed guarantor consent.",
    ],
    createdAt: "2026-12-01",
    installmentsPaid: 0,
  }),
  buildLoan({
    id: "CRX-2026-0406",
    borrowerId: "BRW-06",
    purposeTitle: "Essential chronic-care medicine stock and backup UPS",
    purposeDetails:
      "Expanding insulin and blood-pressure stock alongside a 1500VA inverter for refrigerator uptime during load shedding.",
    amountRequestedBDT: 1_00_000,
    amountFundedBDT: 65_000,
    lenderCount: 8,
    termMonths: 12,
    interestRate: 13.5,
    status: "funding_open",
    guarantorAttached: false,
    aiAssessmentFactors: [
      "High daily POS turnover (৳1,10,000/month) with verified DGDA pharmacy license.",
      "Concurrent active loan CRX-2026-0412 accounted for in net monthly capacity.",
      "Fractional funding spread across 8+ lenders to keep per-lender exposure small.",
    ],
    createdAt: "2026-11-24",
    installmentsPaid: 0,
  }),
  buildLoan({
    id: "CRX-2026-0407",
    borrowerId: "BRW-07",
    purposeTitle: "Commercial tea urn, gas burner, and snack display case",
    purposeDetails:
      "Upgrading morning breakfast counter equipment to serve nearby office commuters in Zindabazar.",
    amountRequestedBDT: 15_000,
    amountFundedBDT: 10_000,
    lenderCount: 2,
    termMonths: 3,
    interestRate: 12,
    status: "funding_open",
    guarantorAttached: true,
    aiAssessmentFactors: [
      "Short 3-month repayment horizon reduces exposure window for fractional lenders.",
      "Installment of ৳5,150.00/month is 40% of ৳13,000 estimated monthly net capacity.",
      "Verified guarantor and 5 years continuous stall operation.",
    ],
    createdAt: "2026-12-02",
    installmentsPaid: 0,
  }),
  buildLoan({
    id: "CRX-2026-0408",
    borrowerId: "BRW-08",
    purposeTitle: "Potato and onion cold-storage wholesale crate advance",
    purposeDetails:
      "Pre-booking 35 sacks of Bogura potatoes and Faridpur onions for Mohammadpur retail stall supply.",
    amountRequestedBDT: 35_000,
    amountFundedBDT: 0,
    lenderCount: 0,
    termMonths: 6,
    interestRate: 15.5,
    status: "human_review",
    guarantorAttached: false,
    aiAssessmentFactors: [
      "OCR document check flagged a mismatch between NID ward address and market stall lease.",
      "Listing is paused for human review before any lender funds can be committed.",
      "Applicant may submit updated market committee proof or request manual review.",
    ],
    createdAt: "2026-12-03",
    installmentsPaid: 0,
  }),
  buildLoan({
    id: "CRX-2026-0409",
    borrowerId: "BRW-01",
    purposeTitle: "Festival spice and pulse stock expansion (completed)",
    purposeDetails:
      "Short-term inventory expansion repaid in three monthly installments.",
    amountRequestedBDT: 15_000,
    amountFundedBDT: 15_000,
    lenderCount: 3,
    termMonths: 3,
    interestRate: 12,
    status: "completed",
    guarantorAttached: true,
    aiAssessmentFactors: [
      "All 3 installments (৳5,150.00/month including interest) settled on time via authorized MFS channel.",
      "Past on-time completion recorded; never treated as a guarantee of future repayment.",
    ],
    createdAt: "2026-07-10",
    installmentsPaid: 3,
  }),
  buildLoan({
    id: "CRX-2026-0410",
    borrowerId: "BRW-02",
    purposeTitle: "Industrial steam iron and embroidery thread bulk purchase",
    purposeDetails:
      "Working capital loan currently in active repayment with 4 of 6 installments settled.",
    amountRequestedBDT: 18_000,
    amountFundedBDT: 18_000,
    lenderCount: 4,
    termMonths: 6,
    interestRate: 12,
    status: "repaying",
    guarantorAttached: true,
    aiAssessmentFactors: [
      "4 of 6 scheduled installments received on time.",
      "Next installment (৳3,180.00) scheduled for 2026-12-15.",
    ],
    createdAt: "2026-08-05",
    nextDueDate: "2026-12-15",
    installmentsPaid: 4,
  }),
  buildLoan({
    id: "CRX-2026-0411",
    borrowerId: "BRW-04",
    purposeTitle: "Lead-acid battery replacement batch for 4 rickshaws",
    purposeDetails:
      "Fully funded by 6 lenders; awaiting final digital agreement confirmation before disbursement.",
    amountRequestedBDT: 50_000,
    amountFundedBDT: 50_000,
    lenderCount: 6,
    termMonths: 6,
    interestRate: 13,
    status: "funded_pending_disbursement",
    guarantorAttached: true,
    aiAssessmentFactors: [
      "100% funded by 6 fractional lenders.",
      "Funds held in authorized custody arrangement pending borrower and guarantor sign-off.",
    ],
    createdAt: "2026-11-27",
    installmentsPaid: 0,
  }),
  buildLoan({
    id: "CRX-2026-0412",
    borrowerId: "BRW-06",
    purposeTitle: "Cold-storage medicine shelving and billing counter upgrade",
    purposeDetails:
      "12-month expansion loan currently active with 7 of 12 installments paid.",
    amountRequestedBDT: 1_20_000,
    amountFundedBDT: 1_20_000,
    lenderCount: 12,
    termMonths: 12,
    interestRate: 14,
    status: "repaying",
    guarantorAttached: false,
    aiAssessmentFactors: [
      "7 of 12 installments cleared on time across 12 participating lenders.",
      "Next installment (৳11,400.00) due 2026-12-18.",
    ],
    createdAt: "2026-05-01",
    nextDueDate: "2026-12-18",
    installmentsPaid: 7,
  }),
];
