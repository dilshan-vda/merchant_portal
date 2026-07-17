import { useState } from "react";
import { FormInput, FormSelect } from "../../../../components/merchant/FormField";
import { InfoBanner } from "../../../../components/merchant/InfoBanner";
import { RegisterStepCard } from "../../../../components/merchant/RegisterStepCard";
import { RegistrationProgress } from "../../../../components/merchant/RegistrationProgress";
import {
  SettlementPreferenceSelector,
  type SettlementPreference,
} from "../../../../components/merchant/SettlementPreferenceSelector";
import { banks, findBankById } from "../../../../data/banks";

const TOTAL_STEPS = 5;

type BankDetailsStepProps = {
  onBack: () => void;
  onContinue?: () => void;
};

export function BankDetailsStep({ onBack, onContinue }: BankDetailsStepProps) {
  const [bankId, setBankId] = useState("");
  const [branchId, setBranchId] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolderName, setAccountHolderName] = useState("");
  const [settlementPreference, setSettlementPreference] =
    useState<SettlementPreference>("weekly");

  const selectedBank = findBankById(bankId);
  const branches = selectedBank?.branches ?? [];

  const isValid =
    bankId.length > 0 &&
    branchId.length > 0 &&
    accountNumber.trim().length > 0 &&
    accountHolderName.trim().length > 0;

  function handleBankChange(nextBankId: string) {
    setBankId(nextBankId);
    setBranchId("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    onContinue?.();
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-10">
      <RegistrationProgress
        className="max-w-2xl"
        currentStep={3}
        totalSteps={TOTAL_STEPS}
        stepLabel="Bank Details"
      />

      <RegisterStepCard>
        <div className="mb-9">
          <h1 className="text-3xl font-bold text-surface-900">Bank Details</h1>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-slate-500">
            Enter the bank account details where you want to receive your
            payouts.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <FormSelect
            label="Bank Name"
            placeholder="Select your bank"
            value={bankId}
            onChange={(e) => handleBankChange(e.target.value)}
          >
            {banks.map((bank) => (
              <option key={bank.id} value={bank.id}>
                {bank.name}
              </option>
            ))}
          </FormSelect>

          <FormSelect
            label="Branch"
            placeholder="Select your branch"
            value={branchId}
            onChange={(e) => setBranchId(e.target.value)}
            disabled={!bankId}
          >
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </FormSelect>

          <FormInput
            label="Account Number"
            placeholder="Enter your account number"
            inputMode="numeric"
            value={accountNumber}
            onChange={(e) =>
              setAccountNumber(e.target.value.replace(/\D/g, ""))
            }
          />

          <FormInput
            label="Account Holder Name"
            placeholder="Enter the account holder name"
            value={accountHolderName}
            onChange={(e) => setAccountHolderName(e.target.value)}
          />

          <InfoBanner title="Important Requirement:">
            The account holder&apos;s name must exactly match the business
            registration name provided in the previous steps to ensure
            successful verification.
          </InfoBanner>

          <SettlementPreferenceSelector
            value={settlementPreference}
            onChange={setSettlementPreference}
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
