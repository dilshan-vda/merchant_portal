import {
  HiBuildingOffice2,
  HiIdentification,
  HiUser,
  HiUserGroup,
} from "react-icons/hi2";

export type BusinessType =
  | "sole_prop"
  | "partnership"
  | "company"
  | "individual";

const businessTypes: {
  value: BusinessType;
  label: string;
  icon: typeof HiUser;
}[] = [
  { value: "sole_prop", label: "Sole Prop.", icon: HiUser },
  { value: "partnership", label: "Partnership", icon: HiUserGroup },
  { value: "company", label: "Company", icon: HiBuildingOffice2 },
  { value: "individual", label: "Individual", icon: HiIdentification },
];

type BusinessTypeSelectorProps = {
  value: BusinessType;
  onChange: (value: BusinessType) => void;
};

export function BusinessTypeSelector({
  value,
  onChange,
}: BusinessTypeSelectorProps) {
  return (
    <div>
      <p className="mb-2 merchant-label">Business Type</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {businessTypes.map(({ value: typeValue, label, icon: Icon }) => {
          const selected = value === typeValue;

          return (
            <button
              key={typeValue}
              type="button"
              onClick={() => onChange(typeValue)}
              aria-pressed={selected}
              className={`merchant-tile flex flex-col items-center gap-2 px-3 py-4 text-sm font-medium ${
                selected
                  ? "merchant-tile-selected text-brand-600"
                  : "text-slate-500"
              }`}
            >
              <Icon
                className={`size-6 ${selected ? "text-brand-500" : "text-slate-400"}`}
                aria-hidden="true"
              />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
