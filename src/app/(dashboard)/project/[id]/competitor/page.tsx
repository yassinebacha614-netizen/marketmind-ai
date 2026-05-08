"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AgentRunner } from "@/components/agents/AgentRunner";
import { AgentOutput } from "@/components/agents/AgentOutput";
import { ArrowLeft, Swords, Plus, X } from "lucide-react";
import Link from "next/link";

export default function CompetitorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [competitors, setCompetitors] = useState<{ name: string; url: string }[]>([]);
  const [newName, setNewName] = useState("");
  const [newUrl, setNewUrl] = useState("");

  const addCompetitor = () => {
    if (!newName.trim()) return;
    setCompetitors([...competitors, { name: newName, url: newUrl }]);
    setNewName("");
    setNewUrl("");
  };

  return (
    <div>
      <Link href={`/project/${id}`} className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="size-3" /> Back to Project
      </Link>

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-500/20 to-orange-500/20">
            <Swords className="size-5 text-red-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Competitor Analysis</h1>
            <p className="text-white/60">Analyze competitors and find market gaps</p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-white/5 p-6">
          <h2 className="font-semibold text-white mb-4">Competitors</h2>
          <div className="flex gap-2 mb-4">
            <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Competitor name" className="bg-white/5 border-white/10 text-white flex-1" />
            <Input value={newUrl} onChange={(e) => setNewUrl(e.target.value)} placeholder="URL (optional)" className="bg-white/5 border-white/10 text-white flex-1" />
            <Button onClick={addCompetitor} variant="outline" size="icon" className="border-white/10 text-white/60">
              <Plus className="size-4" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {competitors.map((c, i) => (
              <Badge key={i} className="flex items-center gap-1 bg-white/5 text-white/80 border-white/10">
                {c.name}
                <X className="size-3 cursor-pointer" onClick={() => setCompetitors(competitors.filter((_, j) => j !== i))} />
              </Badge>
            ))}
          </div>

          <AgentRunner projectId={id} agentType="competitor" onComplete={setResult} disabled={competitors.length === 0} />
        </Card>

        <div>
          <h2 className="font-semibold text-white mb-4">Results</h2>
          <AgentOutput data={result} />
        </div>
      </div>
    </div>
  );
}
