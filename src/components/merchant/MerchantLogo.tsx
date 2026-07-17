export function MerchantLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-periwinkle shadow-sm shadow-brand-500/20">
        <svg
          width="20"
          height="20"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
        >
          <rect x="3" y="16" width="5" height="9" rx="1.5" fill="white" fillOpacity="0.9" />
          <rect x="11" y="10" width="5" height="15" rx="1.5" fill="white" fillOpacity="0.75" />
          <rect x="19" y="4" width="5" height="21" rx="1.5" fill="white" fillOpacity="0.6" />
        </svg>
      </div>
      <span className="text-lg font-bold tracking-tight text-surface-900">
        Merchant Portal
      </span>
    </div>
  );
}
