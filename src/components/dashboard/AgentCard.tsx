"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { TrendingUp, Swords, Users, PenLine, Layout, Play, CheckCircle, Clock } from "lucide-react";
import type { AgentConfig } from "@/types/agent";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  Swords,
  Users,
  PenLine,
  Layout,
};

const COLOR_MAP: Record<string, string> = {
  blue: "from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/20",
  red: "from-red-500/20 to-orange-500/20 text-red-400 border-red-500/20",
  green: "from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/20",
  amber: "from-amber-500/20 to-yellow-500/20 text-amber-400 border-amber-500/20",
  purple: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/20",
};

interface AgentCardProps {
  agent: AgentConfig;
  projectId: string;
  status: "not_started" | "running" | "completed" | "failed";
  index: number;
  lastOutput?: Record<string, unknown> | null;
}

export function AgentCard({
  agent,
  projectId,
  status,
  index,
}: AgentCardProps) {
  const Icon = ICONS[agent.icon] || TrendingUp;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
    >
      <Link href={`/project/${projectId}/${agent.id}`}>
        <Card
          className={cn(
            "group relative overflow-hidden border p-6 transition-all duration-300 hover:scale-[1.02] cursor-pointer",
            "border-white/10 bg-white/5 hover:bg-white/10"
          )}
        >
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity",
              COLOR_MAP[agent.color]?.split(" ")
                .filter(Boolean)
                .slice(0, 1)
                .join(" ")
            )}
          />

          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-lg bg-gradient-to-br",
                  COLOR_MAP[agent.color]
                )}
              >
                <Icon className="size-5" />
              </div>
              <StatusBadge status={status} />
            </div>

            <h3 className="font-semibold text-white mb-1">{agent.name}</h3>
            <p className="text-sm text-white/60">{agent.description}</p>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

function StatusBadge({
  status,
}: {
  status: "not_started" | "running" | "completed" | "failed";
}) {
  if (status === "completed") {
    return (
      <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
        <CheckCircle className="size-3 mr-1" /> Done
      </Badge>
    );
  }
  if (status === "running") {
    return (
      <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
        <span className="size-2 rounded-full bg-blue-400 animate-pulse mr-1.5" />
        Running
      </Badge>
    );
  }
  return (
    <Badge className="bg-white/5 text-white/40 border-white/10">
      <Clock className="size-3 mr-1" /> Ready
    </Badge>
  );
}
