export type QuriaServiceTier = "standard" | "premium";

export type QuriaServiceProduct = {
  id: string;
  name: string;
  description: string;
  tier: QuriaServiceTier;
};

export const quriaMiscellaneousProducts: QuriaServiceProduct[] = [
  {
    id: "special-handling",
    name: "Special Handling",
    description: "Fragile, oversized, or high-value item handling.",
    tier: "premium",
  },
  {
    id: "custom-packaging",
    name: "Custom Packaging",
    description: "Branded or protective packaging for outbound orders.",
    tier: "premium",
  },
  {
    id: "priority-dispatch",
    name: "Priority Dispatch",
    description: "Accelerated pickup and handoff for urgent shipments.",
    tier: "premium",
  },
  {
    id: "returns-management",
    name: "Returns Management",
    description: "Reverse logistics and customer return processing.",
    tier: "standard",
  },
  {
    id: "cod-settlement",
    name: "COD Settlement Support",
    description: "Cash-on-delivery collection and reconciliation.",
    tier: "standard",
  },
  {
    id: "value-added",
    name: "Value-Added Services",
    description: "Labeling, kitting, and light assembly upon request.",
    tier: "standard",
  },
];
