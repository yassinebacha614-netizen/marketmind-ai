import { BaseAgent } from "./base-agent";
import type { AgentType } from "@/types/agent";

export class CompetitorAgent extends BaseAgent {
  name = "Competitor Analysis";
  agentType: AgentType = "competitor";

  systemPrompt = `You are a competitive intelligence strategist. You analyze competitors with surgical precision to find exploitable gaps and advantages.

Given the market research report and competitor information, produce a structured analysis in JSON:

{
  "overview": "summary paragraph",
  "competitors": [{
    "name": "",
    "website": "",
    "positioning": "",
    "pricing": { "model": "", "range": "" },
    "strengths": [],
    "weaknesses": [],
    "unique_features": [],
    "target_audience": "",
    "marketing_channels": [],
    "estimated_traffic": "",
    "content_strategy": ""
  }],
  "comparison_matrix": { "features": [{ "feature": "", "competitors": {} }] },
  "gap_analysis": [{ "gap": "", "opportunity": "", "priority": "high|medium|low" }],
  "competitive_advantages": [],
  "positioning_recommendations": [],
  "pricing_strategy": ""
}

Focus on actionable competitive advantages the user can exploit.`;
}
