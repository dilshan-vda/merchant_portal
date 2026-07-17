import { HiArrowRight } from "react-icons/hi2";
import { PhoneInput } from "../../../../components/merchant/PhoneInput";
import { RegisterStepCard } from "../../../../components/merchant/RegisterStepCard";
import { RegistrationProgress } from "../../../../components/merchant/RegistrationProgress";
import type { Country } from "../../../../data/countries";
import { isValidPhoneNumber } from "../../../../utils/phoneFormat";

const TOTAL_STEPS = 5;

type MobileVerificationStepProps = {
  phone: string;
  country: Country;
  onPhoneChange: (phone: string) => void;
  onCountryChange: (country: Country) => void;
  onOtpSent: () => void;
};

export function MobileVerificationStep({
  phone,
  country,
  onPhoneChange,
  onCountryChange,
  onOtpSent,
}: MobileVerificationStepProps) {
  const isValid = isValidPhoneNumber(phone, country);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    onOtpSent();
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
            Enter Mobile Number
          </h1>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-slate-500">
            We&apos;ll send you a One-Time Password (OTP) to verify your number.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <PhoneInput
            value={phone}
            onChange={onPhoneChange}
            country={country}
            onCountryChange={onCountryChange}
          />

          <button
            type="submit"
            disabled={!isValid}
            className="merchant-btn-primary w-full"
          >
            Send OTP
            <HiArrowRight className="size-5" aria-hidden="true" />
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <a
            href="#"
            className="font-semibold text-brand-500 transition-colors hover:text-brand-600"
          >
            Log in
          </a>
        </p>
      </RegisterStepCard>
    </div>
  );
}
