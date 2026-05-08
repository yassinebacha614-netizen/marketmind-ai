import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getAgent } from "@/lib/agents";

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { projectId, userInput, previousOutputs } = await request.json();

    // Credit check
    const { data: profile } = await supabase
      .from("users")
      .select("credits_remaining")
      .eq("id", user.id)
      .single();

    if (!profile || profile.credits_remaining < 1) {
      return NextResponse.json({ error: "Insufficient credits" }, { status: 402 });
    }

    // Deduct credit
    await supabase
      .from("users")
      .update({ credits_remaining: profile.credits_remaining - 1 })
      .eq("id", user.id);

    // Create run record
    const { data: run } = await supabase
      .from("agent_runs")
      .insert({
        project_id: projectId,
        agent_type: "market-research",
        status: "running",
        input_data: userInput,
      })
      .select()
      .single();

    // Run agent
    const agent = getAgent("market-research");
    const result = await agent.run({ projectId, agentType: "market-research", userInput, previousOutputs });

    // Save result
    await supabase
      .from("agent_runs")
      .update({
        status: result.success ? "completed" : "failed",
        output_data: result.data,
        tokens_used: result.tokensUsed,
      })
      .eq("id", run!.id);

    // Save asset
    await supabase.from("assets").insert({
      project_id: projectId,
      agent_run_id: run!.id,
      asset_type: "market-research",
      title: "Market Research Report",
      content: result.data,
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
