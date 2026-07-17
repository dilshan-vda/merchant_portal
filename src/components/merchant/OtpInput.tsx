import { useEffect, useId, useState } from "react";
import { HiLockClosed } from "react-icons/hi2";

const OTP_LENGTH = 6;
const DEFAULT_DURATION_SECONDS = 5 * 60;

type OtpInputProps = {
  value: string;
  onChange: (value: string) => void;
  expiresInSeconds?: number;
  onResend?: () => void;
};

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function OtpInput({
  value,
  onChange,
  expiresInSeconds = DEFAULT_DURATION_SECONDS,
  onResend,
}: OtpInputProps) {
  const inputId = useId();
  const [remaining, setRemaining] = useState(expiresInSeconds);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  function handleResend() {
    onResend?.();
    onChange("");
  }

  return (
    <div>
      <label htmlFor={inputId} className="merchant-label">
        OTP Number
      </label>
      <div className="relative">
        <input
          id={inputId}
          type="password"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={OTP_LENGTH}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH))}
          placeholder="••••••"
          className="merchant-input pr-12 tracking-[0.35em] placeholder:tracking-normal"
        />
        <HiLockClosed
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-brand-500"
          aria-hidden="true"
        />
      </div>
      <div className="mt-2.5 flex items-center justify-between text-sm">
        <span className="text-slate-500">
          {remaining > 0 ? (
            <>
              Code expires in{" "}
              <span className="font-medium tabular-nums text-slate-700">
                {formatCountdown(remaining)}
              </span>
            </>
          ) : (
            <span className="text-slate-400">Code expired</span>
          )}
        </span>
        <button
          type="button"
          onClick={handleResend}
          disabled={remaining > 0}
          className="font-semibold text-brand-500 transition-colors hover:text-brand-600 disabled:cursor-not-allowed disabled:text-slate-300"
        >
          Resend OTP
        </button>
      </div>
    </div>
  );
}

export const OTP_CODE_LENGTH = OTP_LENGTH;
