type RegistrationProgressProps = {
  currentStep: number;
  totalSteps: number;
  stepLabel: string;
  className?: string;
};

export function RegistrationProgress({
  currentStep,
  totalSteps,
  stepLabel,
  className = "max-w-xl",
}: RegistrationProgressProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className={`w-full ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[0.6875rem] font-bold tracking-[0.14em] text-slate-500 uppercase">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-[0.6875rem] font-bold tracking-[0.14em] text-brand-500/80 uppercase">
          {stepLabel}
        </span>
      </div>
      <div className="merchant-progress-track">
        <div
          className="merchant-progress-fill"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          aria-label={`Registration progress: step ${currentStep} of ${totalSteps}`}
        />
      </div>
    </div>
  );
}
