export type AgentType =
  | "market-research"
  | "competitor"
  | "audience"
  | "copywriter"
  | "landing-page";

export type AgentRunStatus = "pending" | "running" | "completed" | "failed";

export interface AgentInput {
  projectId: string;
  agentType: AgentType;
  userInput: Record<string, unknown>;
  previousOutputs?: Record<string, unknown>;
}

export interface AgentOutput {
  success: boolean;
  data: Record<string, unknown>;
  tokensUsed: number;
  duration: number;
}

export interface AgentRun {
  id: string;
  project_id: string;
  agent_type: AgentType;
  status: AgentRunStatus;
  input_data: Record<string, unknown>;
  output_data: Record<string, unknown> | null;
  tokens_used: number;
  created_at: string;
  updated_at: string;
}

export interface AgentConfig {
  id: AgentType;
  name: string;
  description: string;
  icon: string;
  color: string;
  tier: "free" | "starter" | "pro";
}
