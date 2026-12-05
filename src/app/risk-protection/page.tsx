import type { Metadata } from "next";
import { RiskProtectionClient } from "@/components/RiskProtectionClient";

export const metadata: Metadata = {
  title: "Trust & Protection | Credix",
  description:
    "Voluntary Trust Ladder limits, conditional Shield Fund reserve disclosure, and conventional simple-interest pricing structure notes.",
};

export default function RiskProtectionPage() {
  return <RiskProtectionClient />;
}
