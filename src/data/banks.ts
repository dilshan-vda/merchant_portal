export type BankBranch = {
  id: string;
  name: string;
};

export type Bank = {
  id: string;
  name: string;
  branches: BankBranch[];
};

export const banks: Bank[] = [
  {
    id: "bofa",
    name: "Bank of America",
    branches: [
      { id: "bofa-ny", name: "New York — Manhattan" },
      { id: "bofa-la", name: "Los Angeles — Downtown" },
      { id: "bofa-chi", name: "Chicago — Loop" },
    ],
  },
  {
    id: "chase",
    name: "Chase Bank",
    branches: [
      { id: "chase-ny", name: "New York — Midtown" },
      { id: "chase-sf", name: "San Francisco — Financial District" },
      { id: "chase-hou", name: "Houston — Galleria" },
    ],
  },
  {
    id: "wells",
    name: "Wells Fargo",
    branches: [
      { id: "wells-sea", name: "Seattle — Pioneer Square" },
      { id: "wells-den", name: "Denver — Downtown" },
      { id: "wells-mia", name: "Miami — Brickell" },
    ],
  },
  {
    id: "citi",
    name: "Citibank",
    branches: [
      { id: "citi-ny", name: "New York — Wall Street" },
      { id: "citi-bos", name: "Boston — Back Bay" },
      { id: "citi-dal", name: "Dallas — Uptown" },
    ],
  },
  {
    id: "usbank",
    name: "U.S. Bank",
    branches: [
      { id: "usbank-min", name: "Minneapolis — Downtown" },
      { id: "usbank-pdx", name: "Portland — Pearl District" },
      { id: "usbank-phx", name: "Phoenix — Central" },
    ],
  },
  {
    id: "pnc",
    name: "PNC Bank",
    branches: [
      { id: "pnc-pit", name: "Pittsburgh — Downtown" },
      { id: "pnc-phl", name: "Philadelphia — Center City" },
      { id: "pnc-bal", name: "Baltimore — Inner Harbor" },
    ],
  },
];

export function findBankById(id: string): Bank | undefined {
  return banks.find((bank) => bank.id === id);
}
