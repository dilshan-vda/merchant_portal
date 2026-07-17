import type { ReactNode } from "react";
import { MerchantFooter } from "../components/merchant/MerchantFooter";
import { MerchantHeader } from "../components/merchant/MerchantHeader";

type MerchantAuthLayoutProps = {
  children: ReactNode;
  footerVariant?: "terms" | "security";
};

export function MerchantAuthLayout({
  children,
  footerVariant = "terms",
}: MerchantAuthLayoutProps) {
  return (
    <div className="merchant-auth flex min-h-svh flex-col">
      <div className="merchant-auth-orb merchant-auth-orb-1" aria-hidden="true" />
      <div className="merchant-auth-orb merchant-auth-orb-2" aria-hidden="true" />
      <div className="merchant-auth-orb merchant-auth-orb-3" aria-hidden="true" />

      <MerchantHeader />
      <main className="relative z-10 flex flex-1 flex-col items-center px-4 py-10 sm:px-6 sm:py-14">
        {children}
      </main>
      <MerchantFooter variant={footerVariant} />
    </div>
  );
}
