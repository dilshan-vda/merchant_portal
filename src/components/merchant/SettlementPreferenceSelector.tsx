export type SettlementPreference = "instant" | "weekly";

type SettlementPreferenceSelectorProps = {
  value: SettlementPreference;
  onChange: (value: SettlementPreference) => void;
};

function RadioIndicator({ selected }: { selected: boolean }) {
  return (
    <span
      className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${
        selected ? "border-brand-500" : "border-slate-300"
      }`}
      aria-hidden="true"
    >
      {selected && <span className="size-2.5 rounded-full bg-brand-500" />}
    </span>
  );
}

export function SettlementPreferenceSelector({
  value,
  onChange,
}: SettlementPreferenceSelectorProps) {
  return (
    <div>
      <p className="merchant-label mb-2">
        Settlement Preference
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onChange("instant")}
          aria-pressed={value === "instant"}
          className={`merchant-tile flex items-center justify-between px-4 py-4 text-left ${
            value === "instant"
              ? "merchant-tile-selected"
              : ""
          }`}
        >
          <div>
            <p
              className={`font-semibold ${
                value === "instant" ? "text-brand-700" : "text-slate-800"
              }`}
            >
              Instant
            </p>
            <p className="mt-0.5 text-sm text-slate-500">Fee applies</p>
          </div>
          <RadioIndicator selected={value === "instant"} />
        </button>

        <button
          type="button"
          onClick={() => onChange("weekly")}
          aria-pressed={value === "weekly"}
          className={`merchant-tile relative flex items-center justify-between px-4 py-4 pt-5 text-left ${
            value === "weekly"
              ? "merchant-tile-selected"
              : ""
          }`}
        >
          <span className="absolute -top-2.5 left-4 rounded-full bg-gradient-to-r from-brand-500 to-accent-periwinkle px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase shadow-sm shadow-brand-500/25">
            Recommended
          </span>
          <div>
            <p
              className={`font-semibold ${
                value === "weekly" ? "text-brand-700" : "text-slate-800"
              }`}
            >
              Weekly
            </p>
            <p className="mt-0.5 text-sm font-medium text-emerald-600">Free</p>
          </div>
          <RadioIndicator selected={value === "weekly"} />
        </button>
      </div>
    </div>
  );
}
