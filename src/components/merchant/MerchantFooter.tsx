type MerchantFooterProps = {
  variant?: "terms" | "security";
};

export function MerchantFooter({ variant = "terms" }: MerchantFooterProps) {
  if (variant === "security") {
    return (
      <footer className="relative z-10 px-6 py-8 text-center sm:px-8">
        <p className="merchant-footer-text">
          Secure 256-bit SSL encrypted connection. Your information is safe
          with us.
        </p>
      </footer>
    );
  }

  return (
    <footer className="relative z-10 px-6 py-8 text-center sm:px-8">
      <p className="merchant-footer-text">
        By continuing, you agree to our{" "}
        <a
          href="#"
          className="font-medium text-slate-600 underline decoration-slate-300/80 underline-offset-2 transition-colors hover:text-slate-800"
        >
          Terms of Service
        </a>{" "}
        and{" "}
        <a
          href="#"
          className="font-medium text-slate-600 underline decoration-slate-300/80 underline-offset-2 transition-colors hover:text-slate-800"
        >
          Privacy Policy
        </a>
        .
      </p>
    </footer>
  );
}
