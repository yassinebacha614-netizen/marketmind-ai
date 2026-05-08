import type { AgentConfig } from "@/types/agent";

export const AGENT_CONFIGS: AgentConfig[] = [
  {
    id: "market-research",
    name: "Market Research",
    description: "Analyze your market size, trends, and opportunities",
    icon: "TrendingUp",
    color: "blue",
    tier: "free",
  },
  {
    id: "competitor",
    name: "Competitor Analysis",
    description: "Deep dive into competitor strategies and gaps",
    icon: "Swords",
    color: "red",
    tier: "starter",
  },
  {
    id: "audience",
    name: "Audience Research",
    description: "Build detailed buyer personas and understand your audience",
    icon: "Users",
    color: "green",
    tier: "starter",
  },
  {
    id: "copywriter",
    name: "Copywriter",
    description: "Generate high-converting ad copies for all platforms",
    icon: "PenLine",
    color: "amber",
    tier: "pro",
  },
  {
    id: "landing-page",
    name: "Landing Page Builder",
    description: "Build complete conversion-optimized landing pages",
    icon: "Layout",
    color: "purple",
    tier: "pro",
  },
];
