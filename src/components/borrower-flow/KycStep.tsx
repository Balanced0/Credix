"use client";

import { useEffect, useRef, useState } from "react";
import { DEMO_KYC_RESULT } from "@/mock";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoIcon,
  ShieldCheckIcon,
} from "../Icons";

export interface KycFileNames {
  nidFront: string;
  nidBack: string;
  selfie: string;
}

interface KycStepProps {
  filenames: KycFileNames;
  onChangeFilenames: (next: KycFileNames) => void;
  verified: boolean;
  onVerified: () => void;
  onNext: () => void;
}

export function KycStep({
  filenames,
  onChangeFilenames,
  verified,
  onVerified,
  onNext,
}: KycStepProps) {
  const [isVerifying, setIsVerifying] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleFilePick = (field: keyof KycFileNames, file: File | undefined) => {
    if (!file) return;
    setValidationError(null);
    onChangeFilenames({
      ...filenames,
      [field]: file.name,
    });
  };

  const handleLoadSampleFiles = () => {
    setValidationError(null);
    onChangeFilenames({ ...DEMO_KYC_RESULT.sampleFilenames });
  };

  const handleVerify = () => {
    if (!filenames.nidFront || !filenames.nidBack || !filenames.selfie) {
      setValidationError(
        "Select NID front, NID back, and selfie filenames (or load sample demo filenames) before verifying."
      );
      return;
    }

    setValidationError(null);
    setIsVerifying(true);
    timerRef.current = window.setTimeout(() => {
      setIsVerifying(false);
      onVerified();
    }, 1500);
  };

  const slots: Array<{
    key: keyof KycFileNames;
    id: string;
    label: string;
    helper: string;
  }> = [
    {
      key: "nidFront",
      id: "kyc-nid-front",
      label: "National ID (NID) front",
      helper: "Shows photo, full name, and date of birth",
    },
    {
      key: "nidBack",
      id: "kyc-nid-back",
      label: "National ID (NID) back",
      helper: "Shows permanent address and barcode",
    },
    {
      key: "selfie",
      id: "kyc-selfie",
      label: "Live selfie capture",
      helper: "Compared against NID photo via verification partner",
    },
  ];

  return (
    <section
      aria-labelledby="step-kyc-heading"
      className="border p-5 sm:p-6 space-y-6"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-default)",
        borderRadius: "var(--radius-md)",
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1">
          <h2
            id="step-kyc-heading"
            className="section-heading"
            style={{ color: "var(--ink-primary)" }}
          >
            Step 1: Identity Verification (KYC)
          </h2>
          <p className="text-sm max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
            Select your NID front, NID back, and selfie files. Files stay on your device in this prototype and are never read or uploaded anywhere.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadSampleFiles}
          className="inline-flex items-center justify-center min-h-[44px] px-3.5 text-xs font-medium border shrink-0"
          style={{
            backgroundColor: "var(--bg-subtle)",
            color: "var(--ink-primary)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          Use sample filenames (demo)
        </button>
      </div>

      {/* File Upload Slots */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {slots.map((slot) => {
          const selectedName = filenames[slot.key];
          return (
            <div
              key={slot.key}
              className="border p-4 flex flex-col justify-between gap-3"
              style={{
                backgroundColor: "var(--bg-subtle)",
                borderColor: selectedName
                  ? "var(--brand-primary)"
                  : "var(--border-default)",
                borderRadius: "var(--radius-lg)",
              }}
            >
              <div className="space-y-1">
                <label
                  htmlFor={slot.id}
                  className="block text-sm font-semibold"
                  style={{ color: "var(--ink-primary)" }}
                >
                  {slot.label}
                </label>
                <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                  {slot.helper}
                </p>
              </div>

              <div className="space-y-2">
                <input
                  id={slot.id}
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFilePick(slot.key, e.target.files?.[0])}
                  className="sr-only"
                />
                <label
                  htmlFor={slot.id}
                  className="w-full inline-flex items-center justify-center min-h-[44px] px-3 text-xs font-medium border text-center"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    color: "var(--ink-primary)",
                    borderColor: "var(--border-strong)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  {selectedName ? "Replace file" : "Choose file"}
                </label>
                <p
                  className="font-mono-code text-xs break-all min-h-[1.25rem]"
                  style={{
                    color: selectedName
                      ? "var(--brand-text)"
                      : "var(--ink-muted)",
                  }}
                >
                  {selectedName || "No file selected"}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {validationError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 text-sm border"
          style={{
            backgroundColor: "var(--status-danger-tint)",
            color: "var(--status-danger-ink)",
            borderColor: "var(--status-danger)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <AlertTriangleIcon className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{validationError}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleVerify}
          disabled={isVerifying}
          className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium transition-colors"
          style={{
            backgroundColor: "var(--brand-primary)",
            color: "var(--brand-on-primary)",
            borderRadius: "var(--radius-sm)",
            opacity: isVerifying ? 0.7 : 1,
          }}
        >
          {isVerifying ? "Verifying..." : "Verify"}
        </button>

        {verified && !isVerifying && (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-medium border"
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--ink-primary)",
              borderColor: "var(--border-default)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            Continue to financial assessment
          </button>
        )}
      </div>

      {/* 1.5s Loading Skeleton / Spinner */}
      {isVerifying && (
        <div
          role="status"
          aria-live="polite"
          className="border p-5 space-y-4"
          style={{
            backgroundColor: "var(--bg-subtle)",
            borderColor: "var(--border-default)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-block h-4 w-4 border-2 border-t-transparent animate-spin"
              style={{
                borderColor: "var(--brand-primary)",
                borderTopColor: "transparent",
                borderRadius: "var(--radius-full)",
              }}
            />
            <p className="text-sm font-medium" style={{ color: "var(--ink-primary)" }}>
              AI extracting details...
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="h-14 animate-pulse border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Hardcoded Extraction Result */}
      {verified && !isVerifying && (
        <div
          className="border p-5 space-y-4"
          style={{
            backgroundColor: "var(--bg-subtle)",
            borderColor: "var(--brand-primary)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
              Extracted identity record
            </h3>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--status-info-tint)",
                color: "var(--status-info-ink)",
                border: "1px solid var(--status-info)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <InfoIcon className="h-3.5 w-3.5" />
              {DEMO_KYC_RESULT.demoLabel}
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div
              className="p-3 border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>
                Full name
              </dt>
              <dd className="font-semibold" style={{ color: "var(--ink-primary)" }}>
                {DEMO_KYC_RESULT.fullName}
              </dd>
            </div>
            <div
              className="p-3 border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>
                Date of birth
              </dt>
              <dd className="font-semibold" style={{ color: "var(--ink-primary)" }}>
                {DEMO_KYC_RESULT.dateOfBirth}
              </dd>
            </div>
            <div
              className="p-3 border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <dt className="text-xs" style={{ color: "var(--ink-muted)" }}>
                NID number
              </dt>
              <dd className="font-mono-code font-semibold" style={{ color: "var(--ink-primary)" }}>
                {DEMO_KYC_RESULT.nidNumber}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border"
              style={{
                backgroundColor: "var(--status-success-tint)",
                color: "var(--status-success-ink)",
                borderColor: "var(--status-success)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <CheckCircleIcon className="h-3.5 w-3.5 shrink-0" />
              {DEMO_KYC_RESULT.documentConsistencyLabel}
            </span>

            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border"
              style={{
                backgroundColor: "var(--brand-tint)",
                color: "var(--brand-ink)",
                borderColor: "var(--brand-primary)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0" />
              Liveness: {DEMO_KYC_RESULT.livenessStatusLabel}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
