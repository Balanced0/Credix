import type { Metadata } from "next";
import { BorrowerFlowClient } from "@/components/borrower-flow/BorrowerFlowClient";

export const metadata: Metadata = {
  title: "Borrower Flow | Credix",
  description:
    "Four-step Credix borrower experience: KYC upload, consented financial assessment, risk-based simple-interest loan application, and repayment dashboard.",
};

export default function BorrowerFlowPage() {
  return <BorrowerFlowClient />;
}
