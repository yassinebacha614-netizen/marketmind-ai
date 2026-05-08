"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { AgentCard } from "@/components/dashboard/AgentCard";
import { AGENT_CONFIGS } from "@/lib/agents/config";
import { ArrowLeft, Play, Loader2 } from "lucide-react";
import type { Project } from "@/types/project";
import type { AgentRun } from "@/types/agent";

export default function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [runs, setRuns] = useState<AgentRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [runningPipeline, setRunningPipeline] = useState(false);
  const [pipelineResult, setPipelineResult] = useState<string>("");

  useEffect(() => {
    fetch(`/api/projects/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProject(data);
        setRuns(data.runs || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const runFullPipeline = async () => {
    setRunningPipeline(true);
    setPipelineResult("");
    try {
      const res = await fetch("/api/agents/full-pipeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: id }),
      });
      const data = await res.json();
      if (data.success) {
        setPipelineResult("Full pipeline completed!");
        window.location.reload();
      } else {
        setPipelineResult(data.error || "Pipeline failed");
      }
    } catch {
      setPipelineResult("Something went wrong");
    } finally {
      setRunningPipeline(false);
    }
  };

  const getAgentStatus = (agentType: string) => {
    const agentRuns = runs.filter((r) => r.agent_type === agentType);
    if (agentRuns.length === 0) return "not_started";
    const last = agentRuns[0];
    return last.status === "running" ? "running" : last.status === "completed" ? "completed" : "not_started";
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48 bg-white/5" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-40 bg-white/5 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-4 transition-colors"
        >
          <ArrowLeft className="size-3" /> Back to Dashboard
        </button>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">{project?.name}</h1>
            <div className="flex items-center gap-3 mt-2">
              <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                {project?.industry || "No industry"}
              </Badge>
              <span className="text-sm text-white/40">
                {runs.length} agent runs
              </span>
            </div>
          </div>
          <Button
            onClick={runFullPipeline}
            disabled={runningPipeline}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
          >
            {runningPipeline ? (
              <>
                <Loader2 className="size-4 mr-2 animate-spin" />
                Running Pipeline...
              </>
            ) : (
              <>
                <Play className="size-4 mr-2" />
                Run All Agents
              </>
            )}
          </Button>
        </div>

        {pipelineResult && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm"
          >
            {pipelineResult}
          </motion.div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AGENT_CONFIGS.map((agent, i) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              projectId={id}
              status={getAgentStatus(agent.id) as "not_started" | "running" | "completed"}
              index={i}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
