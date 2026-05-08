import Anthropic from "@anthropic-ai/sdk";
import type { AgentInput, AgentOutput, AgentType } from "@/types/agent";

let anthropicInstance: Anthropic | null = null;

function getAnthropic(): Anthropic {
  if (!anthropicInstance) {
    anthropicInstance = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY!,
    });
  }
  return anthropicInstance;
}

export abstract class BaseAgent {
  abstract name: string;
  abstract agentType: AgentType;
  abstract systemPrompt: string;

  async run(input: AgentInput): Promise<AgentOutput> {
    const startTime = Date.now();

    const userMessage = JSON.stringify({
      userInput: input.userInput,
      previousOutputs: input.previousOutputs || {},
    });

    const anthropic = getAnthropic();
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 8000,
      temperature: 0.7,
      system: this.systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    });

    const textContent =
      response.content
        .filter((c) => c.type === "text")
        .map((c) => c.text)
        .join("\n") || "";

    const jsonMatch = textContent.match(/\{[\s\S]*\}/);
    const data = jsonMatch ? JSON.parse(jsonMatch[0]) : { raw: textContent };

    const tokensUsed =
      (response.usage?.input_tokens || 0) +
      (response.usage?.output_tokens || 0);

    return {
      success: true,
      data,
      tokensUsed,
      duration: Date.now() - startTime,
    };
  }
}
