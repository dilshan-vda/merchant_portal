import { useId } from "react";
import { defaultCountry, type Country } from "../../data/countries";
import { formatPhoneNumber } from "../../utils/phoneFormat";
import { CountrySelector } from "./CountrySelector";

type PhoneInputProps = {
  value: string;
  onChange: (value: string) => void;
  country?: Country;
  onCountryChange?: (country: Country) => void;
};

export function PhoneInput({
  value,
  onChange,
  country = defaultCountry,
  onCountryChange,
}: PhoneInputProps) {
  const inputId = useId();

  function handleCountrySelect(next: Country) {
    onCountryChange?.(next);
    onChange("");
  }

  return (
    <div>
      <label
        htmlFor={inputId}
        className="merchant-label"
      >
        Mobile Number
      </label>
      <div className="merchant-input-group relative flex overflow-visible">
        <CountrySelector selected={country} onSelect={handleCountrySelect} />
        <input
          id={inputId}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder={country.placeholder}
          value={value}
          onChange={(e) =>
            onChange(formatPhoneNumber(e.target.value, country))
          }
          className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-base text-slate-900 placeholder:text-slate-400 outline-none"
        />
      </div>
    </div>
  );
}
