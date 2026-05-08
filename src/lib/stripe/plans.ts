import type { SubscriptionTier } from "@/types/user";

export interface Plan {
  tier: SubscriptionTier;
  name: string;
  price: number;
  priceId: string;
  projects: number | "unlimited";
  creditsPerMonth: number;
  agents: string[];
  features: string[];
  popular?: boolean;
}

export const PLANS: Plan[] = [
  {
    tier: "free",
    name: "Free",
    price: 0,
    priceId: "",
    projects: 1,
    creditsPerMonth: 3,
    agents: ["market-research"],
    features: ["Market research agent", "Basic insights", "1 project"],
  },
  {
    tier: "starter",
    name: "Starter",
    price: 29,
    priceId: process.env.STRIPE_STARTER_PRICE_ID!,
    projects: 5,
    creditsPerMonth: 30,
    agents: ["market-research", "competitor", "audience"],
    features: [
      "Market research agent",
      "Competitor analysis",
      "Audience research",
      "5 projects",
      "Export reports",
    ],
  },
  {
    tier: "pro",
    name: "Pro",
    price: 79,
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
    projects: 20,
    creditsPerMonth: 100,
    agents: [
      "market-research",
      "competitor",
      "audience",
      "copywriter",
      "landing-page",
    ],
    features: [
      "All 5 AI agents",
      "20 projects",
      "100 runs/month",
      "Ad copy generation",
      "Landing page builder",
      "Priority support",
    ],
    popular: true,
  },
  {
    tier: "agency",
    name: "Agency",
    price: 199,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID!,
    projects: "unlimited",
    creditsPerMonth: 500,
    agents: [
      "market-research",
      "competitor",
      "audience",
      "copywriter",
      "landing-page",
    ],
    features: [
      "Everything in Pro",
      "Unlimited projects",
      "500 runs/month",
      "API access",
      "White-label reports",
      "Team collaboration",
    ],
  },
];

export function getPlan(tier: SubscriptionTier): Plan {
  return PLANS.find((p) => p.tier === tier)!;
}

export function getAgentAccess(plan: Plan, agentType: string): boolean {
  return plan.agents.includes(agentType);
}
