import { MerchantLogo } from "./MerchantLogo";

export function MerchantHeader() {
  return (
    <header className="merchant-glass-header">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4 sm:px-8">
        <MerchantLogo />
        <p className="text-sm text-slate-600">
          Need help?{" "}
          <a
            href="#"
            className="font-semibold text-brand-500 transition-colors hover:text-brand-600"
          >
            Contact Support
          </a>
        </p>
      </div>
    </header>
  );
}
