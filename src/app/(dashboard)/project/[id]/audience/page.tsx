"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { AgentRunner } from "@/components/agents/AgentRunner";
import { AgentOutput } from "@/components/agents/AgentOutput";
import { ArrowLeft, Users } from "lucide-react";
import Link from "next/link";

export default function AudiencePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);

  return (
    <div>
      <Link href={`/project/${id}`} className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="size-3" /> Back to Project
      </Link>

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20">
            <Users className="size-5 text-green-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Audience Research</h1>
            <p className="text-white/60">Build detailed buyer personas from market data</p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-white/5 p-6">
          <h2 className="font-semibold text-white mb-4">Run Audience Research</h2>
          <p className="text-sm text-white/60 mb-4">
            This agent uses your market research and competitor analysis to build 3-5 detailed buyer personas.
          </p>
          <AgentRunner projectId={id} agentType="audience" onComplete={setResult} />
        </Card>

        <div>
          <h2 className="font-semibold text-white mb-4">Results</h2>
          <AgentOutput data={result} />
        </div>
      </div>
    </div>
  );
}
