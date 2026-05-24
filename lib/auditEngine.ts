import {
  getPricingEntry,
  PricingEntry,
  Vendor,
  PRICING_DATA,
} from "../data/pricing";


export type PrimaryUseCase =
  | "coding"
  | "writing"
  | "research"
  | "data"
  | "mixed";

export type ToolKey =
  | "Cursor"
  | "GitHub Copilot"
  | "Claude"
  | "ChatGPT"
  | "Anthropic API direct"
  | "OpenAI API direct"
  | "Gemini"
  | "Windsurf";

export type AuditInput = {
  tool: ToolKey;
  plan: string;
  monthlySpend: string | number;
  seats: string | number;
  teamSize: string | number;
  useCase: string;
};

export type AuditRecommendation = {
  currentPlanCostUsd: number | null;
  recommendedPlan: string;
  savingsUsd: number; // monthly
  yearlySavingsUsd: number;
  reason: string;
};

function normalizeNumber(x: unknown): number {
const n =
    typeof x === "number" ? x : Number(String(x).trim());
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

function toolToVendor(tool: ToolKey): Vendor {
  switch (tool) {
    case "Cursor":
      return "cursor";
    case "GitHub Copilot":
      return "github_copilot";
    case "Claude":
      return "claude";
    case "ChatGPT":
      return "chatgpt";
    case "Anthropic API direct":
      return "anthropic_api";
    case "OpenAI API direct":
      return "openai_api";
    case "Gemini":
      return "gemini";
    case "Windsurf":
      return "windsurf";
    default:
      return "chatgpt";
  }
}

function canSeatCompute(entry: PricingEntry | null): entry is PricingEntry {
  if (!entry) return false;
  return entry.unit === "seat" && typeof entry.priceUsd === "number";
}

function computeSeatCostUsd(entry: PricingEntry, seats: number): number {
  return entry.priceUsd * seats;
}

export function runAudit(data: AuditInput) {
  const seats = normalizeNumber(data.seats) || normalizeNumber(data.teamSize);
  const monthlySpendUsd = normalizeNumber(data.monthlySpend);

  const vendor = toolToVendor(data.tool);
  const currentPlan = data.plan;

  const currentEntry = getPricingEntry(vendor, currentPlan);


  if (!canSeatCompute(currentEntry)) {
    const recommendation = "Your AI spending already looks optimized";
    const reason =
      "Pricing for the selected tool/plan is not available for this audit run. Provide verified pricing data to compute savings.";

    return {
      monthlySavings: 0,
      yearlySavings: 0,
      recommendation,
      reason,
      breakdown: [
        {
          currentPlan,
          recommendedAction: "No recommendation available",
          savingsUsd: 0,
          reason,
        },
      ],
      confidence: "low" as const,
      monthlySpendUsd,
      currentPlanCostUsd: null,
    };
  }

  const currentPlanCostUsd = computeSeatCostUsd(currentEntry, seats);

 
  let bestCandidate: { plan: string; entry: PricingEntry; costUsd: number } | null =
    null;

  const vendorPlans = Object.keys(PRICING_DATA?.[vendor] || {}).filter(
    (p) => p !== "Hobby"
  );

  if (vendorPlans.length === 0) {
    return {
      monthlySavings: 0,
      yearlySavings: 0,
      recommendation: "Your AI spending already looks optimized",
      reason:
        "No cheaper same-vendor seat plan detected with verified pricing data.",
      breakdown: [
        {
          currentPlan,
          recommendedAction: "No recommendation available",
          savingsUsd: 0,
          reason:
            "No cheaper same-vendor seat plan detected with verified pricing data.",
        },
      ],
      confidence: "medium" as const,
      monthlySpendUsd,
      currentPlanCostUsd,
    };
  }
  for (const plan of vendorPlans) {
    if (plan === currentPlan) continue;
    const entry = getPricingEntry(vendor, plan);
    if (!canSeatCompute(entry)) continue;

    const costUsd = computeSeatCostUsd(entry, seats);
    if (bestCandidate === null || costUsd < bestCandidate.costUsd) {
      bestCandidate = { plan, entry, costUsd };
    }
  }

  if (!bestCandidate) {
    const recommendation = "Your AI spending already looks optimized";
    const reason =
      "No cheaper same-vendor seat plan detected with verified pricing data.";

    return {
      monthlySavings: 0,
      yearlySavings: 0,
      recommendation,
      reason,
      breakdown: [
        {
          currentPlan,
          recommendedAction: "No recommendation available",
          savingsUsd: 0,
          reason,
        },
      ],
      confidence: "medium" as const,
      monthlySpendUsd,
      currentPlanCostUsd,
    };
  }

  const savingsUsd = Math.max(0, currentPlanCostUsd - bestCandidate.costUsd);
  const yearlySavingsUsd = savingsUsd * 12;

  let recommendation = "Your AI spending already looks optimized";
  if (savingsUsd > 500) {
    recommendation = "Credex can help maximize these savings";
  }

  const reason =
    savingsUsd > 0
      ? `Switch from ${currentPlan} to ${bestCandidate.plan} for an estimated monthly savings of $${Math.round(
          savingsUsd
        ).toLocaleString()} based on verified seat pricing.`
      : "Your spending already looks optimized";

  return {
    monthlySavings: savingsUsd,
    yearlySavings: yearlySavingsUsd,
    recommendation,
    reason,
    breakdown: [
      {
        currentPlan,
        recommendedAction: savingsUsd > 0 ? `Recommend ${bestCandidate.plan}` : "No recommendation available",
        savingsUsd,
        reason,
      },
    ],
    confidence: savingsUsd > 0 ? "high" : "medium",
    monthlySpendUsd,
    currentPlanCostUsd,
  };
}

