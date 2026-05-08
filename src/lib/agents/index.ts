import type { AgentType } from "@/types/agent";
import { BaseAgent } from "./base-agent";
import { MarketResearchAgent } from "./market-research";
import { CompetitorAgent } from "./competitor";
import { AudienceAgent } from "./audience";
import { CopywriterAgent } from "./copywriter";
import { LandingPageAgent } from "./landing-page";

const agentRegistry: Record<AgentType, BaseAgent> = {
  "market-research": new MarketResearchAgent(),
  competitor: new CompetitorAgent(),
  audience: new AudienceAgent(),
  copywriter: new CopywriterAgent(),
  "landing-page": new LandingPageAgent(),
};

export function getAgent(agentType: AgentType): BaseAgent {
  return agentRegistry[agentType];
}

export { BaseAgent } from "./base-agent";
export { MarketResearchAgent } from "./market-research";
export { CompetitorAgent } from "./competitor";
export { AudienceAgent } from "./audience";
export { CopywriterAgent } from "./copywriter";
export { LandingPageAgent } from "./landing-page";
