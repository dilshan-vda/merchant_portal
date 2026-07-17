import { useState } from "react";
import {
  BusinessTypeSelector,
  type BusinessType,
} from "../../../../components/merchant/BusinessTypeSelector";
import { FormInput, FormTextarea } from "../../../../components/merchant/FormField";
import { RegisterStepCard } from "../../../../components/merchant/RegisterStepCard";
import { RegistrationProgress } from "../../../../components/merchant/RegistrationProgress";

const TOTAL_STEPS = 5;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type BusinessDetailsStepProps = {
  businessType: BusinessType;
  onBusinessTypeChange: (type: BusinessType) => void;
  onBack: () => void;
  onContinue?: () => void;
};

export function BusinessDetailsStep({
  businessType,
  onBusinessTypeChange,
  onBack,
  onContinue,
}: BusinessDetailsStepProps) {
  const [businessName, setBusinessName] = useState("");
  const [contactPersonName, setContactPersonName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [taxVatId, setTaxVatId] = useState("");
  const [registeredAddress, setRegisteredAddress] = useState("");

  const isValid =
    businessName.trim().length > 0 &&
    contactPersonName.trim().length > 0 &&
    emailPattern.test(businessEmail.trim()) &&
    registrationNumber.trim().length > 0 &&
    taxVatId.trim().length > 0 &&
    registeredAddress.trim().length > 0;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    onContinue?.();
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-10">
      <RegistrationProgress
        className="max-w-2xl"
        currentStep={2}
        totalSteps={TOTAL_STEPS}
        stepLabel="Business Details"
      />

      <RegisterStepCard>
        <div className="mb-9">
          <h1 className="text-3xl font-bold text-surface-900">
            Tell us about your business
          </h1>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-slate-500">
            Please provide your business registration details and address.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <BusinessTypeSelector
            value={businessType}
            onChange={onBusinessTypeChange}
          />

          <FormInput
            label="Business Name"
            placeholder="Enter your business name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />

          <div className="grid gap-6 sm:grid-cols-2">
            <FormInput
              label="Contact Person Name"
              placeholder="Enter full name"
              value={contactPersonName}
              onChange={(e) => setContactPersonName(e.target.value)}
            />
            <FormInput
              label="Business Email"
              type="email"
              placeholder="name@company.com"
              autoComplete="email"
              value={businessEmail}
              onChange={(e) => setBusinessEmail(e.target.value)}
            />
          </div>

          <FormInput
            label="Business Registration Number"
            placeholder="Enter Registration Number"
            value={registrationNumber}
            onChange={(e) => setRegistrationNumber(e.target.value)}
          />

          <FormInput
            label="Tax/VAT ID"
            placeholder="Enter Tax or VAT ID"
            value={taxVatId}
            onChange={(e) => setTaxVatId(e.target.value)}
          />

          <FormTextarea
            label="Registered Address"
            placeholder="Enter your registered business address"
            value={registeredAddress}
            onChange={(e) => setRegisteredAddress(e.target.value)}
          />

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onBack} className="merchant-btn-secondary">
              Back
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="merchant-btn-primary flex-1"
            >
              Continue
            </button>
          </div>
        </form>
      </RegisterStepCard>
    </div>
  );
}
