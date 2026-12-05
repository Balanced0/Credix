import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard | Credix",
  description:
    "Simulated Credix administrator dashboard for KYC review, AI fraud alerts, Shield Fund reserve monitoring, and repayment charts.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
