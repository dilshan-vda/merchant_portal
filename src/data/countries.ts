export type Country = {
  code: string;
  name: string;
  dialCode: string;
  placeholder: string;
  maxLength: number;
};

export function getFlagEmoji(countryCode: string): string {
  const code = countryCode.toUpperCase();
  return String.fromCodePoint(
    ...[...code].map((char) => 0x1f1e6 + char.charCodeAt(0) - 65),
  );
}

export const countries: Country[] = [
  { code: "US", name: "United States", dialCode: "+1", placeholder: "000-000-0000", maxLength: 10 },
  { code: "GB", name: "United Kingdom", dialCode: "+44", placeholder: "0000 000000", maxLength: 10 },
  { code: "IN", name: "India", dialCode: "+91", placeholder: "00000 00000", maxLength: 10 },
  { code: "AU", name: "Australia", dialCode: "+61", placeholder: "000 000 000", maxLength: 9 },
  { code: "CA", name: "Canada", dialCode: "+1", placeholder: "000-000-0000", maxLength: 10 },
  { code: "DE", name: "Germany", dialCode: "+49", placeholder: "000 0000000", maxLength: 11 },
  { code: "FR", name: "France", dialCode: "+33", placeholder: "0 00 00 00 00", maxLength: 9 },
  { code: "AE", name: "United Arab Emirates", dialCode: "+971", placeholder: "00 000 0000", maxLength: 9 },
  { code: "SG", name: "Singapore", dialCode: "+65", placeholder: "0000 0000", maxLength: 8 },
  { code: "LK", name: "Sri Lanka", dialCode: "+94", placeholder: "00 000 0000", maxLength: 9 },
  { code: "AF", name: "Afghanistan", dialCode: "+93", placeholder: "00 000 0000", maxLength: 9 },
  { code: "AL", name: "Albania", dialCode: "+355", placeholder: "00 000 0000", maxLength: 9 },
  { code: "DZ", name: "Algeria", dialCode: "+213", placeholder: "000 00 00 00", maxLength: 9 },
  { code: "AR", name: "Argentina", dialCode: "+54", placeholder: "00 0000-0000", maxLength: 10 },
  { code: "AT", name: "Austria", dialCode: "+43", placeholder: "000 0000000", maxLength: 10 },
  { code: "BD", name: "Bangladesh", dialCode: "+880", placeholder: "0000-000000", maxLength: 10 },
  { code: "BE", name: "Belgium", dialCode: "+32", placeholder: "000 00 00 00", maxLength: 9 },
  { code: "BR", name: "Brazil", dialCode: "+55", placeholder: "00 00000-0000", maxLength: 11 },
  { code: "BG", name: "Bulgaria", dialCode: "+359", placeholder: "00 000 0000", maxLength: 9 },
  { code: "KH", name: "Cambodia", dialCode: "+855", placeholder: "00 000 000", maxLength: 8 },
  { code: "CL", name: "Chile", dialCode: "+56", placeholder: "0 0000 0000", maxLength: 9 },
  { code: "CN", name: "China", dialCode: "+86", placeholder: "000 0000 0000", maxLength: 11 },
  { code: "CO", name: "Colombia", dialCode: "+57", placeholder: "000 000 0000", maxLength: 10 },
  { code: "HR", name: "Croatia", dialCode: "+385", placeholder: "00 000 0000", maxLength: 9 },
  { code: "CZ", name: "Czech Republic", dialCode: "+420", placeholder: "000 000 000", maxLength: 9 },
  { code: "DK", name: "Denmark", dialCode: "+45", placeholder: "00 00 00 00", maxLength: 8 },
  { code: "EG", name: "Egypt", dialCode: "+20", placeholder: "000 000 0000", maxLength: 10 },
  { code: "FI", name: "Finland", dialCode: "+358", placeholder: "00 000 0000", maxLength: 10 },
  { code: "GR", name: "Greece", dialCode: "+30", placeholder: "000 000 0000", maxLength: 10 },
  { code: "HK", name: "Hong Kong", dialCode: "+852", placeholder: "0000 0000", maxLength: 8 },
  { code: "HU", name: "Hungary", dialCode: "+36", placeholder: "00 000 0000", maxLength: 9 },
  { code: "ID", name: "Indonesia", dialCode: "+62", placeholder: "000-0000-0000", maxLength: 10 },
  { code: "IE", name: "Ireland", dialCode: "+353", placeholder: "00 000 0000", maxLength: 9 },
  { code: "IL", name: "Israel", dialCode: "+972", placeholder: "00-000-0000", maxLength: 9 },
  { code: "IT", name: "Italy", dialCode: "+39", placeholder: "000 000 0000", maxLength: 10 },
  { code: "JP", name: "Japan", dialCode: "+81", placeholder: "00-0000-0000", maxLength: 10 },
  { code: "KE", name: "Kenya", dialCode: "+254", placeholder: "000 000000", maxLength: 9 },
  { code: "KR", name: "South Korea", dialCode: "+82", placeholder: "00-0000-0000", maxLength: 10 },
  { code: "MY", name: "Malaysia", dialCode: "+60", placeholder: "00-000 0000", maxLength: 9 },
  { code: "MX", name: "Mexico", dialCode: "+52", placeholder: "00 0000 0000", maxLength: 10 },
  { code: "NL", name: "Netherlands", dialCode: "+31", placeholder: "0 00 00 00 00", maxLength: 9 },
  { code: "NZ", name: "New Zealand", dialCode: "+64", placeholder: "00 000 0000", maxLength: 9 },
  { code: "NG", name: "Nigeria", dialCode: "+234", placeholder: "000 000 0000", maxLength: 10 },
  { code: "NO", name: "Norway", dialCode: "+47", placeholder: "000 00 000", maxLength: 8 },
  { code: "PK", name: "Pakistan", dialCode: "+92", placeholder: "000 0000000", maxLength: 10 },
  { code: "PH", name: "Philippines", dialCode: "+63", placeholder: "000 000 0000", maxLength: 10 },
  { code: "PL", name: "Poland", dialCode: "+48", placeholder: "000 000 000", maxLength: 9 },
  { code: "PT", name: "Portugal", dialCode: "+351", placeholder: "000 000 000", maxLength: 9 },
  { code: "QA", name: "Qatar", dialCode: "+974", placeholder: "0000 0000", maxLength: 8 },
  { code: "RO", name: "Romania", dialCode: "+40", placeholder: "000 000 000", maxLength: 9 },
  { code: "RU", name: "Russia", dialCode: "+7", placeholder: "000 000-00-00", maxLength: 10 },
  { code: "SA", name: "Saudi Arabia", dialCode: "+966", placeholder: "00 000 0000", maxLength: 9 },
  { code: "ZA", name: "South Africa", dialCode: "+27", placeholder: "00 000 0000", maxLength: 9 },
  { code: "ES", name: "Spain", dialCode: "+34", placeholder: "000 00 00 00", maxLength: 9 },
  { code: "SE", name: "Sweden", dialCode: "+46", placeholder: "00-000 00 00", maxLength: 9 },
  { code: "CH", name: "Switzerland", dialCode: "+41", placeholder: "00 000 00 00", maxLength: 9 },
  { code: "TW", name: "Taiwan", dialCode: "+886", placeholder: "000 000 000", maxLength: 9 },
  { code: "TH", name: "Thailand", dialCode: "+66", placeholder: "00 000 0000", maxLength: 9 },
  { code: "TR", name: "Turkey", dialCode: "+90", placeholder: "000 000 0000", maxLength: 10 },
  { code: "UA", name: "Ukraine", dialCode: "+380", placeholder: "00 000 0000", maxLength: 9 },
  { code: "VN", name: "Vietnam", dialCode: "+84", placeholder: "000 000 0000", maxLength: 10 },
];

export const defaultCountry = countries[0]!;

export function findCountryByCode(code: string): Country | undefined {
  return countries.find((c) => c.code === code);
}
