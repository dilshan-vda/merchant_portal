import { useState } from "react";
import { HiTruck } from "react-icons/hi2";
import { FormInput } from "../../../../components/merchant/FormField";
import { MapPlaceholder } from "../../../../components/merchant/MapPlaceholder";
import { RegisterStepCard } from "../../../../components/merchant/RegisterStepCard";
import { RegistrationProgress } from "../../../../components/merchant/RegistrationProgress";

const TOTAL_STEPS = 5;

type OperationalPreferencesStepProps = {
  onBack: () => void;
  onContinue?: () => void;
};

export function OperationalPreferencesStep({
  onBack,
  onContinue,
}: OperationalPreferencesStepProps) {
  const [unitAptNo, setUnitAptNo] = useState("");
  const [floor, setFloor] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [addressLine3, setAddressLine3] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [sameReturnAddress, setSameReturnAddress] = useState(true);

  const isValid =
    addressLine1.trim().length > 0 &&
    city.trim().length > 0 &&
    district.trim().length > 0 &&
    postalCode.trim().length > 0;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    onContinue?.();
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-10">
      <RegistrationProgress
        className="max-w-2xl"
        currentStep={4}
        totalSteps={TOTAL_STEPS}
        stepLabel="Operational Preferences"
      />

      <RegisterStepCard>
        <div className="mb-9">
          <h1 className="text-3xl font-bold text-surface-900">
            Operational Preferences
          </h1>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-slate-500">
            Configure your logistics preferences.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-brand-50">
                <HiTruck className="size-5 text-brand-500" aria-hidden="true" />
              </div>
              <h2 className="text-sm font-semibold text-slate-800">
                Default Pickup Location
              </h2>
            </div>

            <div className="space-y-6">
              <MapPlaceholder />

              <div className="grid gap-6 sm:grid-cols-2">
                <FormInput
                  label="Unit / Aptt No"
                  placeholder="e.g. 4B"
                  value={unitAptNo}
                  onChange={(e) => setUnitAptNo(e.target.value)}
                />
                <FormInput
                  label="Floor"
                  placeholder="e.g. 2nd Floor"
                  value={floor}
                  onChange={(e) => setFloor(e.target.value)}
                />
              </div>

              <FormInput
                label="Address Line 1"
                placeholder="Street address, P.O. box"
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
              />

              <FormInput
                label="Address Line 2"
                placeholder="Apartment, suite, unit, building, etc."
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
              />

              <FormInput
                label="Address Line 3"
                placeholder="Landmark or other details"
                value={addressLine3}
                onChange={(e) => setAddressLine3(e.target.value)}
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <FormInput
                  label="City"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
                <FormInput
                  label="District"
                  placeholder="District"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                />
              </div>

              <FormInput
                label="Postal Code"
                placeholder="Postal / Zip Code"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/60 bg-white/40 px-4 py-3.5 backdrop-blur-sm">
            <input
              type="checkbox"
              checked={sameReturnAddress}
              onChange={(e) => setSameReturnAddress(e.target.checked)}
              className="size-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500/20"
            />
            <span className="text-sm font-medium text-slate-700">
              Return Address is the same as Pickup
            </span>
          </label>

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
