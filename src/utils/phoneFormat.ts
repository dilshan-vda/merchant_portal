import type { Country } from "../data/countries";

function formatUsCa(digits: string): string {
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function formatGrouped(digits: string, groups: number[]): string {
  const parts: string[] = [];
  let index = 0;

  for (const size of groups) {
    if (index >= digits.length) break;
    parts.push(digits.slice(index, index + size));
    index += size;
  }

  if (index < digits.length) {
    parts.push(digits.slice(index));
  }

  return parts.join(" ");
}

const formatters: Record<string, (digits: string) => string> = {
  US: formatUsCa,
  CA: formatUsCa,
  GB: (d) => formatGrouped(d, [4, 6]),
  IN: (d) => formatGrouped(d, [5, 5]),
  AU: (d) => formatGrouped(d, [3, 3, 3]),
  DE: (d) => formatGrouped(d, [3, 7]),
  FR: (d) => formatGrouped(d, [1, 2, 2, 2, 2]),
  AE: (d) => formatGrouped(d, [2, 3, 4]),
  SG: (d) => formatGrouped(d, [4, 4]),
  LK: (d) => formatGrouped(d, [2, 3, 4]),
  IL: (d) => {
    if (d.length <= 2) return d;
    if (d.length <= 5) return `${d.slice(0, 2)}-${d.slice(2)}`;
    return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`;
  },
  JP: (d) => {
    if (d.length <= 2) return d;
    if (d.length <= 6) return `${d.slice(0, 2)}-${d.slice(2)}`;
    return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6)}`;
  },
  KR: (d) => {
    if (d.length <= 2) return d;
    if (d.length <= 6) return `${d.slice(0, 2)}-${d.slice(2)}`;
    return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6)}`;
  },
  ID: (d) => {
    if (d.length <= 3) return d;
    if (d.length <= 7) return `${d.slice(0, 3)}-${d.slice(3)}`;
    return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  },
  BD: (d) => {
    if (d.length <= 4) return d;
    return `${d.slice(0, 4)}-${d.slice(4)}`;
  },
  BR: (d) => {
    if (d.length <= 2) return d;
    if (d.length <= 7) return `${d.slice(0, 2)} ${d.slice(2)}`;
    return `${d.slice(0, 2)} ${d.slice(2, 7)}-${d.slice(7)}`;
  },
  MX: (d) => formatGrouped(d, [2, 4, 4]),
  MY: (d) => {
    if (d.length <= 2) return d;
    return `${d.slice(0, 2)}-${d.slice(2)}`;
  },
  NL: (d) => formatGrouped(d, [1, 2, 2, 2, 2]),
  SE: (d) => {
    if (d.length <= 2) return d;
    if (d.length <= 5) return `${d.slice(0, 2)}-${d.slice(2)}`;
    if (d.length <= 7) return `${d.slice(0, 2)}-${d.slice(2, 5)} ${d.slice(5)}`;
    return `${d.slice(0, 2)}-${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7)}`;
  },
  RU: (d) => {
    if (d.length <= 3) return d;
    if (d.length <= 6) return `${d.slice(0, 3)} ${d.slice(3)}`;
    if (d.length <= 8) return `${d.slice(0, 3)} ${d.slice(3, 6)}-${d.slice(6)}`;
    return `${d.slice(0, 3)} ${d.slice(3, 6)}-${d.slice(6, 8)}-${d.slice(8)}`;
  },
};

export function formatPhoneNumber(raw: string, country: Country): string {
  const digits = raw.replace(/\D/g, "").slice(0, country.maxLength);
  const formatter = formatters[country.code];

  if (formatter) return formatter(digits);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

export function getPhoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function isValidPhoneNumber(value: string, country: Country): boolean {
  const digits = getPhoneDigits(value);
  return digits.length === country.maxLength;
}

export function getFullPhoneNumber(value: string, country: Country): string {
  return `${country.dialCode}${getPhoneDigits(value)}`;
}
