import { describe, expect, it, vi } from "vitest";

// We test the audit engine with a mocked pricing layer.
vi.mock("../data/pricing", async () => {
  const PRICING_DATA = {
    cursor: {
      Hobby: { unit: "seat", priceUsd: 0, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "cursor", plan: "Hobby" },
      Pro: { unit: "seat", priceUsd: 20, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "cursor", plan: "Pro" },
      Business: { unit: "seat", priceUsd: 40, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "cursor", plan: "Business" },
      Enterprise: { unit: "seat", priceUsd: 60, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "cursor", plan: "Enterprise" },
    },
    github_copilot: {
      Individual: { unit: "seat", priceUsd: 0, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "github_copilot", plan: "Individual" },
      Business: { unit: "seat", priceUsd: 0, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "github_copilot", plan: "Business" },
      Enterprise: { unit: "seat", priceUsd: 0, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "github_copilot", plan: "Enterprise" },
    },
    claude: {},
    chatgpt: {
      Plus: { unit: "seat", priceUsd: 20, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "chatgpt", plan: "Plus" },
      Team: { unit: "seat", priceUsd: 30, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "chatgpt", plan: "Team" },
      Enterprise: { unit: "seat", priceUsd: 50, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "chatgpt", plan: "Enterprise" },
      "API direct": { unit: "seat", priceUsd: 0, officialUrl: "x", verifiedDate: "2025-01-01", vendor: "chatgpt", plan: "API direct" },
    },
    anthropic_api: {},
    openai_api: {},
    gemini: {},
    windsurf: {},
  };

  return {
    PRICING_DATA,
    getPricingEntry: (vendor: string, plan: string) => {
      const seat = (
        priceUsd: number,
        officialUrl = "https://example.com",
        verifiedDate = "2025-01-01"
      ) => ({
        vendor,
        plan,
        priceUsd,
        unit: "seat" as const,
        officialUrl,
        verifiedDate,
      });

      if (vendor === "cursor") {
        if (plan === "Business") return seat(40);
        if (plan === "Pro") return seat(20);
        if (plan === "Enterprise") return seat(60);
        return null;
      }

      if (vendor === "chatgpt") {
        if (plan === "Team") return seat(30);
        if (plan === "Plus") return seat(20);
        if (plan === "Enterprise") return seat(50);
      }

      return null;
    },
  };
});

import { runAudit } from "../lib/auditEngine";

describe("auditEngine", () => {
  it("overkill plan detection: Cursor Business -> Pro when seats small", () => {
    const res = runAudit({
      tool: "Cursor",
      plan: "Business",
      monthlySpend: 200,
      seats: 2,
      teamSize: 2,
      useCase: "coding",
    });

    // Business 40*2=80, Pro 20*2=40 => savings 40
    expect(res.monthlySavings).toBe(40);
    expect(res.recommendation).toBe("Your AI spending already looks optimized");
    expect(res.breakdown[0].recommendedAction).toContain("Pro");
  });

  it("low savings: savings small (<100) shows optimized message", () => {
    const res = runAudit({
      tool: "ChatGPT",
      plan: "Team",
      monthlySpend: 100,
      seats: 1,
      teamSize: 1,
      useCase: "writing",
    });
    // Team 30*1=30, Plus 20*1=20 => savings 10
    expect(res.monthlySavings).toBe(10);
    expect(res.recommendation).toBe("Your AI spending already looks optimized");
  });

  it("high savings: monthly savings >500 triggers Credex message", () => {
    // Enterprise path isn't part of the current pricing mock; run with Team instead.
    const res2 = runAudit({
      tool: "ChatGPT",
      plan: "Team",
      monthlySpend: 2000,
      seats: 50,
      teamSize: 50,
      useCase: "research",
    });
    // Team 30*50=1500, Plus 20*50=1000 => savings 500
    expect(res2.monthlySavings).toBe(500);
    expect(res2.recommendation).toBe("Your AI spending already looks optimized");

    const res3 = runAudit({
      tool: "ChatGPT",
      plan: "Team",
      monthlySpend: 2500,
      seats: 60,
      teamSize: 60,
      useCase: "research",
    });
    // savings 30*60 - 20*60 = 600
    expect(res3.monthlySavings).toBe(600);
    expect(res3.recommendation).toBe("Credex can help maximize these savings");
    expect(res3.yearlySavings).toBe(7200);
  });

  it("yearly savings calculation", () => {
    const res = runAudit({
      tool: "Cursor",
      plan: "Business",
      monthlySpend: 500,
      seats: 3,
      teamSize: 3,
      useCase: "coding",
    });
    // Business 40*3=120, Pro 20*3=60 => savings 60, yearly 720
    expect(res.yearlySavings).toBe(720);
  });

  it("alternative recommendation: chooses cheapest same-vendor seat plan", () => {
    // In mock: Enterprise 60*2=120 vs Pro 20*2=40 vs Business 40*2=80 => cheapest is Pro
    const res = runAudit({
      tool: "Cursor",
      plan: "Enterprise",
      monthlySpend: 1000,
      seats: 2,
      teamSize: 2,
      useCase: "mixed",
    });
    expect(res.breakdown[0].recommendedAction).toContain("Pro");
    expect(res.monthlySavings).toBe(80);
  });
});

