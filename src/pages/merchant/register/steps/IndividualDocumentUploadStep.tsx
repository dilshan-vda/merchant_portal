import { useState } from "react";
import { HiCheckCircle } from "react-icons/hi2";
import { FileUpload } from "../../../../components/merchant/FileUpload";
import { RegisterStepCard } from "../../../../components/merchant/RegisterStepCard";
import { RegistrationProgress } from "../../../../components/merchant/RegistrationProgress";
import type { UploadedFile } from "../../../../utils/fileUpload";

const TOTAL_STEPS = 5;

type IndividualDocumentUploadStepProps = {
  onBack: () => void;
  onSubmit?: () => void;
};

export function IndividualDocumentUploadStep({
  onBack,
  onSubmit,
}: IndividualDocumentUploadStepProps) {
  const [nicFront, setNicFront] = useState<UploadedFile | null>(null);
  const [nicBack, setNicBack] = useState<UploadedFile | null>(null);
  const [bankStatement, setBankStatement] = useState<UploadedFile | null>(null);
  const [confirmedAuthentic, setConfirmedAuthentic] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isValid =
    nicFront !== null &&
    nicBack !== null &&
    bankStatement !== null &&
    confirmedAuthentic;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    setSubmitted(true);
    onSubmit?.();
  }

  if (submitted) {
    return (
      <div className="flex w-full max-w-2xl flex-col items-center gap-10">
        <RegisterStepCard className="text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-50 to-teal-50 shadow-inner">
            <HiCheckCircle className="size-9 text-emerald-500" aria-hidden="true" />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-surface-900">
            Application Submitted
          </h1>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-slate-500">
            Your documents have been submitted for review. We&apos;ll notify you
            once your merchant account is approved.
          </p>
        </RegisterStepCard>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-10">
      <RegistrationProgress
        className="max-w-2xl"
        currentStep={5}
        totalSteps={TOTAL_STEPS}
        stepLabel="Document Upload"
      />

      <RegisterStepCard>
        <div className="mb-9">
          <h1 className="text-3xl font-bold text-surface-900">
            Submit Individual KYC Documents
          </h1>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-slate-500">
            Upload required documents to complete your individual verification
            for final approval.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="merchant-label mb-4">Document Upload</h2>
            <div className="space-y-6">
              <FileUpload
                label="NIC Front Side"
                value={nicFront}
                onChange={setNicFront}
                uploadLinkText="Upload NIC Front"
                showDragDrop={false}
                variant="compact"
                maxSizeMb={5}
              />
              <FileUpload
                label="NIC Back Side"
                value={nicBack}
                onChange={setNicBack}
                uploadLinkText="Upload NIC Back"
                showDragDrop={false}
                variant="compact"
                maxSizeMb={5}
              />
              <FileUpload
                label="Bank Statement / Passbook Page (with account details)"
                value={bankStatement}
                onChange={setBankStatement}
              />
            </div>
          </div>

          <div className="space-y-4 border-t border-slate-200/60 pt-6">
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/60 bg-white/40 px-4 py-3.5 backdrop-blur-sm">
              <input
                type="checkbox"
                checked={confirmedAuthentic}
                onChange={(e) => setConfirmedAuthentic(e.target.checked)}
                className="mt-0.5 size-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500/20"
              />
              <span className="text-sm font-medium text-slate-700">
                I confirm that the uploaded documents are authentic
              </span>
            </label>

            <p className="text-sm text-slate-500">
              By submitting, you agree to our{" "}
              <a
                href="#"
                className="font-semibold text-brand-500 transition-colors hover:text-brand-600"
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="#"
                className="font-semibold text-brand-500 transition-colors hover:text-brand-600"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onBack} className="merchant-btn-secondary">
              Back
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="merchant-btn-primary flex-1"
            >
              Submit for Approval
            </button>
          </div>
        </form>
      </RegisterStepCard>
    </div>
  );
}
