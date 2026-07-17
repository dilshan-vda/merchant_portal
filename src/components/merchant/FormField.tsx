import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { HiChevronDown } from "react-icons/hi2";

type FormFieldProps = {
  label: string;
  children: ReactNode;
};

export function FormField({ label, children }: FormFieldProps) {
  return (
    <div>
      <label className="merchant-label">{label}</label>
      {children}
    </div>
  );
}

type FormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function FormInput({ label, className, ...props }: FormInputProps) {
  return (
    <FormField label={label}>
      <input className={`merchant-input ${className ?? ""}`} {...props} />
    </FormField>
  );
}

type FormTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export function FormTextarea({ label, className, ...props }: FormTextareaProps) {
  return (
    <FormField label={label}>
      <textarea
        className={`merchant-input min-h-28 resize-y ${className ?? ""}`}
        {...props}
      />
    </FormField>
  );
}

type FormSelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  placeholder?: string;
};

export function FormSelect({
  label,
  placeholder,
  className,
  children,
  ...props
}: FormSelectProps) {
  return (
    <FormField label={label}>
      <div className="relative">
        <select
          className={`merchant-input appearance-none pr-10 ${className ?? ""} ${
            !props.value ? "text-slate-400" : ""
          }`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {children}
        </select>
        <HiChevronDown
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
      </div>
    </FormField>
  );
}
