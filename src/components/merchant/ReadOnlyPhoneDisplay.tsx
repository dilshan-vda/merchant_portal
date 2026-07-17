import { getFlagEmoji, type Country } from "../../data/countries";

type ReadOnlyPhoneDisplayProps = {
  phone: string;
  country: Country;
};

export function ReadOnlyPhoneDisplay({
  phone,
  country,
}: ReadOnlyPhoneDisplayProps) {
  return (
    <div>
      <p className="merchant-label">Mobile Number</p>
      <div className="merchant-input-group flex overflow-hidden">
        <div className="flex shrink-0 items-center gap-1.5 border-r border-slate-200 px-3.5 py-3.5 text-sm font-medium text-slate-500">
          <span className="text-base leading-none" aria-hidden="true">
            {getFlagEmoji(country.code)}
          </span>
          <span>{country.dialCode}</span>
        </div>
        <div className="flex min-w-0 flex-1 items-center px-4 py-3.5 text-base text-slate-600">
          {phone}
        </div>
      </div>
    </div>
  );
}
