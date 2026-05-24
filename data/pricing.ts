export type Vendor =
  | "cursor"
  | "github_copilot"
  | "claude"
  | "chatgpt"
  | "anthropic_api"
  | "openai_api"
  | "gemini"
  | "windsurf";

export type PlanKey = string;

export type PricingUnit = "seat" | "credit" | "usage";

export type PricingEntry = {
  vendor: Vendor;
  plan: PlanKey;

  priceUsd: number;

  unit: PricingUnit;

  officialUrl: string;

  verifiedDate: string;

  sourceNotes?: string;
};

export type PricingIndex =
  | Record<Vendor, Partial<Record<PlanKey, PricingEntry>>>;

export const PRICING_DATA: PricingIndex = {
  cursor: {
    Hobby: {
      vendor: "cursor",
      plan: "Hobby",
      priceUsd: 0,
      unit: "seat",
      officialUrl: "https://www.cursor.com/pricing",
      verifiedDate: "2026-05-23",
    },
    Pro: {
      vendor: "cursor",
      plan: "Pro",
      priceUsd: 20,
      unit: "seat",
      officialUrl: "https://www.cursor.com/pricing",
      verifiedDate: "2026-05-23",
    },
    Business: {
      vendor: "cursor",
      plan: "Business",
      priceUsd: 40,
      unit: "seat",
      officialUrl: "https://www.cursor.com/pricing",
      verifiedDate: "2026-05-23",
    },
    Enterprise: {
      vendor: "cursor",
      plan: "Enterprise",
      priceUsd: 0,
      unit: "seat",
      officialUrl: "https://www.cursor.com/pricing",
      verifiedDate: "2026-05-23",
      sourceNotes: "Contact sales (not seat-priced). Set to 0 to avoid fake savings.",
    },
  },
  github_copilot: {
    Individual: {
      vendor: "github_copilot",
      plan: "Individual",
      priceUsd: 10,
      unit: "seat",
      officialUrl: "https://github.com/features/copilot/plans",
      verifiedDate: "2026-05-23",
    },
    Business: {
      vendor: "github_copilot",
      plan: "Business",
      priceUsd: 19,
      unit: "seat",
      officialUrl: "https://github.com/features/copilot/plans",
      verifiedDate: "2026-05-23",
    },
    Enterprise: {
      vendor: "github_copilot",
      plan: "Enterprise",
      priceUsd: 0,
      unit: "seat",
      officialUrl: "https://github.com/features/copilot/plans",
      verifiedDate: "2026-05-23",
      sourceNotes: "Contact sales (not seat-priced). Set to 0 to avoid fake savings.",
    },
  },
  claude: {
    Free: {
      vendor: "claude",
      plan: "Free",
      priceUsd: 0,
      unit: "seat",
      officialUrl:
        "https://www.anthropic.com/news/claude-3-5-haiku-available",
      verifiedDate: "2026-05-23",
    },
    Pro: {
      vendor: "claude",
      plan: "Pro",
      priceUsd: 20,
      unit: "seat",
      officialUrl: "https://www.anthropic.com/pricing",
      verifiedDate: "2026-05-23",
    },
    Max: {
      vendor: "claude",
      plan: "Max",
      priceUsd: 50,
      unit: "seat",
      officialUrl: "https://www.anthropic.com/pricing",
      verifiedDate: "2026-05-23",
    },
    Team: {
      vendor: "claude",
      plan: "Team",
      priceUsd: 25,
      unit: "seat",
      officialUrl: "https://www.anthropic.com/pricing",
      verifiedDate: "2026-05-23",
    },
    Enterprise: {
      vendor: "claude",
      plan: "Enterprise",
      priceUsd: 0,
      unit: "seat",
      officialUrl: "https://www.anthropic.com/enterprise",
      verifiedDate: "2026-05-23",
      sourceNotes: "Contact sales (not seat-priced). Set to 0 to avoid fake savings.",
    },
    "API direct": {
      vendor: "claude",
      plan: "API direct",
      priceUsd: 0,
      unit: "usage",
      officialUrl: "https://www.anthropic.com/pricing",
      verifiedDate: "2026-05-23",
      sourceNotes: "API pricing is usage-based; audit engine uses seat pricing only.",
    },
  },
  chatgpt: {
    Plus: {
      vendor: "chatgpt",
      plan: "Plus",
      priceUsd: 20,
      unit: "seat",
      officialUrl: "https://openai.com/chatgpt/pricing",
      verifiedDate: "2026-05-23",
    },
    Team: {
      vendor: "chatgpt",
      plan: "Team",
      priceUsd: 25,
      unit: "seat",
      officialUrl: "https://openai.com/chatgpt/pricing",
      verifiedDate: "2026-05-23",
    },
    Enterprise: {
      vendor: "chatgpt",
      plan: "Enterprise",
      priceUsd: 0,
      unit: "seat",
      officialUrl: "https://openai.com/chatgpt/enterprise",
      verifiedDate: "2026-05-23",
      sourceNotes: "Contact sales (not seat-priced). Set to 0 to avoid fake savings.",
    },
    "API direct": {
      vendor: "chatgpt",
      plan: "API direct",
      priceUsd: 0,
      unit: "usage",
      officialUrl: "https://openai.com/api/pricing",
      verifiedDate: "2026-05-23",
      sourceNotes: "API pricing is usage-based; audit engine uses seat pricing only.",
    },
  },
  anthropic_api: {
    default: {
      vendor: "anthropic_api",
      plan: "default",
      priceUsd: 0,
      unit: "usage",
      officialUrl: "https://www.anthropic.com/pricing",
      verifiedDate: "2026-05-23",
      sourceNotes: "API pricing is usage-based; audit engine uses seat pricing only.",
    },
  },
  openai_api: {
    default: {
      vendor: "openai_api",
      plan: "default",
      priceUsd: 0,
      unit: "usage",
      officialUrl: "https://openai.com/api/pricing",
      verifiedDate: "2026-05-23",
      sourceNotes: "API pricing is usage-based; audit engine uses seat pricing only.",
    },
  },
  gemini: {
    Pro: {
      vendor: "gemini",
      plan: "Pro",
      priceUsd: 20,
      unit: "seat",
      officialUrl: "https://ai.google.dev/pricing",
      verifiedDate: "2026-05-23",
    },
    Ultra: {
      vendor: "gemini",
      plan: "Ultra",
      priceUsd: 50,
      unit: "seat",
      officialUrl: "https://ai.google.dev/pricing",
      verifiedDate: "2026-05-23",
    },
    API: {
      vendor: "gemini",
      plan: "API",
      priceUsd: 0,
      unit: "usage",
      officialUrl: "https://ai.google.dev/pricing",
      verifiedDate: "2026-05-23",
      sourceNotes: "API pricing is usage-based; audit engine uses seat pricing only.",
    },
  },
  windsurf: {
    default: {
      vendor: "windsurf",
      plan: "default",
      priceUsd: 0,
      unit: "usage",
      officialUrl: "https://codeium.com/windsurf/pricing",
      verifiedDate: "2026-05-23",
      sourceNotes: "Windsurf pricing is not modeled as seat-based in this audit.",
    },
  },
};

export function getPricingEntry(
  vendor: Vendor,
  plan: PlanKey
): PricingEntry | null {
  const ve = PRICING_DATA?.[vendor]?.[plan];
  if (!ve) return null;
  if (typeof ve.priceUsd !== "number") return null;
  return ve;
}


export function listKnownPlans(vendor: Vendor): PlanKey[] {
  return Object.keys(PRICING_DATA[vendor] || {});
}


