import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getAgent } from "@/lib/agents";
import type { AgentType } from "@/types/agent";

const PIPELINE: AgentType[] = [
  "market-research",
  "competitor",
  "audience",
  "copywriter",
  "landing-page",
];

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { projectId } = await request.json();

    const { data: profile } = await supabase
      .from("users")
      .select("credits_remaining")
      .eq("id", user.id)
      .single();

    if (!profile || profile.credits_remaining < PIPELINE.length) {
      return NextResponse.json({ error: "Insufficient credits for full pipeline" }, { status: 402 });
    }

    const results: Record<string, unknown> = {};

    for (const agentType of PIPELINE) {
      await supabase
        .from("users")
        .update({ credits_remaining: profile.credits_remaining - 1 })
        .eq("id", user.id);

      const { data: run } = await supabase
        .from("agent_runs")
        .insert({
          project_id: projectId,
          agent_type: agentType,
          status: "running",
          input_data: {},
        })
        .select()
        .single();

      const previousOutputs = { ...results };
      const agent = getAgent(agentType);
      const result = await agent.run({
        projectId,
        agentType,
        userInput: {},
        previousOutputs,
      });

      await supabase
        .from("agent_runs")
        .update({
          status: result.success ? "completed" : "failed",
          output_data: result.data,
          tokens_used: result.tokensUsed,
        })
        .eq("id", run!.id);

      await supabase.from("assets").insert({
        project_id: projectId,
        agent_run_id: run!.id,
        asset_type: agentType,
        title: `${agent.name} Report`,
        content: result.data,
      });

      results[agentType] = result.data;
      profile.credits_remaining--;
    }

    return NextResponse.json({ success: true, results });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
