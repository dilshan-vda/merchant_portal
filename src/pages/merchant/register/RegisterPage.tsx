import { useState } from "react";
import type { BusinessType } from "../../../components/merchant/BusinessTypeSelector";
import { QuriaMascot } from "../../../components/merchant/QuriaMascot";
import { MerchantAuthLayout } from "../../../layouts/MerchantAuthLayout";
import { defaultCountry, type Country } from "../../../data/countries";
import { BankDetailsStep } from "./steps/BankDetailsStep";
import { BusinessDetailsStep } from "./steps/BusinessDetailsStep";
import { DocumentUploadStep } from "./steps/DocumentUploadStep";
import { IndividualDocumentUploadStep } from "./steps/IndividualDocumentUploadStep";
import { MobileVerificationStep } from "./steps/MobileVerificationStep";
import { OperationalPreferencesStep } from "./steps/OperationalPreferencesStep";
import { OtpVerificationStep } from "./steps/OtpVerificationStep";

type RegisterPhase =
  | "phone"
  | "otp"
  | "business"
  | "bank"
  | "operational"
  | "documents";

function getFooterVariant(phase: RegisterPhase): "terms" | "security" {
  return phase === "phone" || phase === "otp" ? "terms" : "security";
}

export function RegisterPage() {
  const [phase, setPhase] = useState<RegisterPhase>("phone");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState<Country>(defaultCountry);
  const [businessType, setBusinessType] = useState<BusinessType>("sole_prop");

  return (
    <MerchantAuthLayout footerVariant={getFooterVariant(phase)}>
      <QuriaMascot />
      {phase === "phone" && (
        <MobileVerificationStep
          phone={phone}
          country={country}
          onPhoneChange={setPhone}
          onCountryChange={setCountry}
          onOtpSent={() => setPhase("otp")}
        />
      )}

      {phase === "otp" && (
        <OtpVerificationStep
          phone={phone}
          country={country}
          onGoBack={() => setPhase("phone")}
          onVerified={() => setPhase("business")}
        />
      )}

      {phase === "business" && (
        <BusinessDetailsStep
          businessType={businessType}
          onBusinessTypeChange={setBusinessType}
          onBack={() => setPhase("otp")}
          onContinue={() => setPhase("bank")}
        />
      )}

      {phase === "bank" && (
        <BankDetailsStep
          onBack={() => setPhase("business")}
          onContinue={() => setPhase("operational")}
        />
      )}

      {phase === "operational" && (
        <OperationalPreferencesStep
          onBack={() => setPhase("bank")}
          onContinue={() => setPhase("documents")}
        />
      )}

      {phase === "documents" &&
        (businessType === "individual" ? (
          <IndividualDocumentUploadStep
            onBack={() => setPhase("operational")}
          />
        ) : (
          <DocumentUploadStep onBack={() => setPhase("operational")} />
        ))}
    </MerchantAuthLayout>
  );
}
