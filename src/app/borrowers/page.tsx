import type { Metadata } from "next";
import { BorrowersClient } from "@/components/BorrowersClient";

export const metadata: Metadata = {
  title: "Borrowers | Credix",
  description:
    "Directory of simulated Bangladeshi small-business borrowers with KYC status and consented repayment capacity.",
};

export default function BorrowersPage() {
  return <BorrowersClient />;
}
