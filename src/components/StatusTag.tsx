import type { KycVerificationStatus, LoanStatus } from "@/mock";
import { AlertTriangleIcon, CheckCircleIcon, InfoIcon } from "./Icons";

export function LoanStatusTag({ status }: { status: LoanStatus }) {
  const config: Record<
    LoanStatus,
    { label: string; bg: string; fg: string; border: string; icon: "check" | "warn" | "info" }
  > = {
    funding_open: {
      label: "Open for funding",
      bg: "var(--brand-tint)",
      fg: "var(--brand-ink)",
      border: "var(--brand-primary)",
      icon: "info",
    },
    funded_pending_disbursement: {
      label: "Pending disbursement",
      bg: "var(--status-info-tint)",
      fg: "var(--status-info-ink)",
      border: "var(--status-info)",
      icon: "info",
    },
    repaying: {
      label: "Repaying",
      bg: "var(--status-success-tint)",
      fg: "var(--status-success-ink)",
      border: "var(--status-success)",
      icon: "check",
    },
    completed: {
      label: "Repaid in full",
      bg: "var(--navy-tint)",
      fg: "var(--navy-ink)",
      border: "var(--navy-primary)",
      icon: "check",
    },
    human_review: {
      label: "Human review",
      bg: "var(--status-warning-tint)",
      fg: "var(--status-warning-ink)",
      border: "var(--status-warning)",
      icon: "warn",
    },
  };

  const c = config[status];

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium"
      style={{
        backgroundColor: c.bg,
        color: c.fg,
        border: `1px solid ${c.border}`,
        borderRadius: "var(--radius-xs)",
      }}
    >
      {c.icon === "check" && <CheckCircleIcon className="h-3.5 w-3.5 shrink-0" />}
      {c.icon === "warn" && <AlertTriangleIcon className="h-3.5 w-3.5 shrink-0" />}
      {c.icon === "info" && <InfoIcon className="h-3.5 w-3.5 shrink-0" />}
      <span>{c.label}</span>
    </span>
  );
}

export function KycStatusTag({ status }: { status: KycVerificationStatus }) {
  const isVerified = status === "verified";
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium"
      style={{
        backgroundColor: isVerified ? "var(--status-success-tint)" : "var(--status-warning-tint)",
        color: isVerified ? "var(--status-success-ink)" : "var(--status-warning-ink)",
        border: `1px solid ${isVerified ? "var(--status-success)" : "var(--status-warning)"}`,
        borderRadius: "var(--radius-xs)",
      }}
    >
      {isVerified ? (
        <CheckCircleIcon className="h-3.5 w-3.5 shrink-0" />
      ) : (
        <AlertTriangleIcon className="h-3.5 w-3.5 shrink-0" />
      )}
      <span>{isVerified ? "Verified KYC" : "KYC under review"}</span>
    </span>
  );
}
