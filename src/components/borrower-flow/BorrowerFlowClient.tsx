"use client";

import { useState } from "react";
import { DEMO_LOAN_APPLICATION_DEFAULTS } from "@/mock";
import { ApplyStep, type LoanApplicationDraft } from "./ApplyStep";
import { AssessmentStep } from "./AssessmentStep";
import { BorrowerDashboardStep } from "./BorrowerDashboardStep";
import { KycStep, type KycFileNames } from "./KycStep";
import { StepIndicator, type BorrowerStepId } from "./StepIndicator";

export function BorrowerFlowClient() {
  const [currentStep, setCurrentStep] = useState<BorrowerStepId>(1);
  const [filenames, setFilenames] = useState<KycFileNames>({
    nidFront: "",
    nidBack: "",
    selfie: "",
  });
  const [kycVerified, setKycVerified] = useState(false);

  const [consented, setConsented] = useState(false);
  const [assessmentAnalysed, setAssessmentAnalysed] = useState(false);

  const [applicationDraft, setApplicationDraft] = useState<LoanApplicationDraft>({
    principalBDT: DEMO_LOAN_APPLICATION_DEFAULTS.principalBDT,
    purpose: DEMO_LOAN_APPLICATION_DEFAULTS.purpose,
    tenureMonths: DEMO_LOAN_APPLICATION_DEFAULTS.tenureMonths,
    interestRatePct: DEMO_LOAN_APPLICATION_DEFAULTS.interestRatePct,
    guarantorEnabled: DEMO_LOAN_APPLICATION_DEFAULTS.guarantorEnabled,
    guarantorName: DEMO_LOAN_APPLICATION_DEFAULTS.guarantorName,
    guarantorRelation: DEMO_LOAN_APPLICATION_DEFAULTS.guarantorRelation,
  });
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const completedSteps: Record<BorrowerStepId, boolean> = {
    1: kycVerified,
    2: assessmentAnalysed,
    3: applicationSubmitted,
    4: false,
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="page-title" style={{ color: "var(--ink-primary)" }}>
          Borrower Application &amp; Repayment Flow
        </h1>
        <p className="text-sm sm:text-base max-w-[65ch]" style={{ color: "var(--ink-secondary)" }}>
          Walk through identity verification, consented cash-flow assessment, risk-based simple-interest loan application, and live repayment tracking. All AI outputs are hardcoded demo data.
        </p>
      </header>

      <StepIndicator
        currentStep={currentStep}
        completedSteps={completedSteps}
        onSelectStep={setCurrentStep}
      />

      {currentStep === 1 && (
        <KycStep
          filenames={filenames}
          onChangeFilenames={setFilenames}
          verified={kycVerified}
          onVerified={() => setKycVerified(true)}
          onNext={() => setCurrentStep(2)}
        />
      )}

      {currentStep === 2 && (
        <AssessmentStep
          consented={consented}
          onChangeConsent={setConsented}
          analysed={assessmentAnalysed}
          onAnalysed={() => setAssessmentAnalysed(true)}
          onBack={() => setCurrentStep(1)}
          onNext={() => setCurrentStep(3)}
        />
      )}

      {currentStep === 3 && (
        <ApplyStep
          draft={applicationDraft}
          onChangeDraft={setApplicationDraft}
          onBack={() => setCurrentStep(2)}
          onSubmit={(submitted) => {
            setApplicationDraft(submitted);
            setApplicationSubmitted(true);
            setCurrentStep(4);
          }}
        />
      )}

      {currentStep === 4 && (
        <BorrowerDashboardStep
          application={applicationDraft}
          kycVerified={kycVerified}
          onEditApplication={() => setCurrentStep(3)}
        />
      )}
    </div>
  );
}
