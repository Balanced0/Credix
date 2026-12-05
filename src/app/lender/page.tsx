import type { Metadata } from "next";
import { MarketplaceClient } from "@/components/MarketplaceClient";

export const metadata: Metadata = {
  title: "Lender Marketplace | Credix",
  description:
    "Browse simulated Bangladeshi small-business loan requests, inspect consented repayment capacity, and commit fractional BDT contributions.",
};

export default function LenderPage() {
  return <MarketplaceClient />;
}
