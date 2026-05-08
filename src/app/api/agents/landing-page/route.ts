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

    const { data: profile } = await supabase
      .from("users")
      .select("credits_remaining")
      .eq("id", user.id)
      .single();

    if (!profile || profile.credits_remaining < 1) {
      return NextResponse.json({ error: "Insufficient credits" }, { status: 402 });
    }

    await supabase
      .from("users")
      .update({ credits_remaining: profile.credits_remaining - 1 })
      .eq("id", user.id);

    const { data: run } = await supabase
      .from("agent_runs")
      .insert({
        project_id: projectId,
        agent_type: "landing-page",
        status: "running",
        input_data: userInput,
      })
      .select()
      .single();

    const agent = getAgent("landing-page");
    const result = await agent.run({ projectId, agentType: "landing-page", userInput, previousOutputs });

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
      asset_type: "landing-page",
      title: "Landing Page",
      content: result.data,
      html_content: result.data?.html || "",
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
