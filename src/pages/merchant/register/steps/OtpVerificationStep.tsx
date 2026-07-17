import { useState } from "react";
import { OtpInput, OTP_CODE_LENGTH } from "../../../../components/merchant/OtpInput";
import { ReadOnlyPhoneDisplay } from "../../../../components/merchant/ReadOnlyPhoneDisplay";
import { RegisterStepCard } from "../../../../components/merchant/RegisterStepCard";
import { RegistrationProgress } from "../../../../components/merchant/RegistrationProgress";
import type { Country } from "../../../../data/countries";

const TOTAL_STEPS = 5;

type OtpVerificationStepProps = {
  phone: string;
  country: Country;
  onGoBack: () => void;
  onVerified?: () => void;
};

export function OtpVerificationStep({
  phone,
  country,
  onGoBack,
  onVerified,
}: OtpVerificationStepProps) {
  const [otp, setOtp] = useState("");
  const [resendKey, setResendKey] = useState(0);
  const isValid = otp.length === OTP_CODE_LENGTH;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    onVerified?.();
  }

  function handleResend() {
    setOtp("");
    setResendKey((prev) => prev + 1);
  }

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-10">
      <RegistrationProgress
        currentStep={1}
        totalSteps={TOTAL_STEPS}
        stepLabel="Mobile Verification"
      />

      <RegisterStepCard>
        <div className="mb-9">
          <h1 className="text-3xl font-bold text-surface-900">
            Verify Mobile Number
          </h1>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-slate-500">
            We have sent a 6-digit verification code to your mobile number.
            Please enter it below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <ReadOnlyPhoneDisplay phone={phone} country={country} />

          <OtpInput
            key={resendKey}
            value={otp}
            onChange={setOtp}
            onResend={handleResend}
          />

          <button
            type="submit"
            disabled={!isValid}
            className="merchant-btn-primary w-full"
          >
            Verify &amp; Continue
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          Wrong number?{" "}
          <button
            type="button"
            onClick={onGoBack}
            className="font-semibold text-brand-500 transition-colors hover:text-brand-600"
          >
            Go back
          </button>
        </p>
      </RegisterStepCard>
    </div>
  );
}
