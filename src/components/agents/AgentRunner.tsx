"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Loader2 } from "lucide-react";

interface AgentRunnerProps {
  projectId: string;
  agentType: string;
  onComplete: (result: Record<string, unknown>) => void;
  disabled?: boolean;
}

export function AgentRunner({
  projectId,
  agentType,
  onComplete,
  disabled,
}: AgentRunnerProps) {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const handleRun = async () => {
    setRunning(true);
    setError("");
    setProgress(15);

    try {
      const res = await fetch(`/api/agents/${agentType}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, userInput: {} }),
      });

      setProgress(70);
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Agent failed");
      }

      setProgress(100);
      onComplete(data.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setProgress(0);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button
        onClick={handleRun}
        disabled={running || disabled}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
      >
        {running ? (
          <>
            <Loader2 className="size-4 mr-2 animate-spin" />
            Running Agent...
          </>
        ) : (
          <>
            <Play className="size-4 mr-2" />
            Run Agent
          </>
        )}
      </Button>

      {running && (
        <Progress value={progress} className="h-1.5 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-blue-500 [&>div]:to-purple-600" />
      )}

      {error && (
        <p className="text-sm text-red-400 text-center">{error}</p>
      )}
    </div>
  );
}
