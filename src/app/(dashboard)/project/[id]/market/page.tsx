"use client";

import { useState, use, useEffect } from "react";
import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { AgentRunner } from "@/components/agents/AgentRunner";
import { AgentOutput } from "@/components/agents/AgentOutput";
import { ArrowLeft, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function MarketResearchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [industry, setIndustry] = useState("");
  const [keywords, setKeywords] = useState("");
  const [region, setRegion] = useState("");

  useEffect(() => {
    fetch(`/api/projects/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.industry) setIndustry(data.industry);
      });
  }, [id]);

  return (
    <div>
      <Link href={`/project/${id}`} className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="size-3" /> Back to Project
      </Link>

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
            <TrendingUp className="size-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Market Research</h1>
            <p className="text-white/60">Analyze market size, trends, and opportunities</p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-white/5 p-6">
          <h2 className="font-semibold text-white mb-4">Input Parameters</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/80">Industry / Niche</Label>
              <Input value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="e.g., SaaS, E-commerce" className="bg-white/5 border-white/10 text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-white/80">Keywords</Label>
              <Textarea value={keywords} onChange={(e) => setKeywords(e.target.value)} placeholder="Enter target keywords, one per line" className="bg-white/5 border-white/10 text-white min-h-[80px]" />
            </div>
            <div className="space-y-2">
              <Label className="text-white/80">Target Region</Label>
              <Select value={region} onValueChange={(v) => setRegion(v || "global")}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Select region" />
                </SelectTrigger>
                <SelectContent className="bg-background border-white/10">
                  <SelectItem value="global">Global</SelectItem>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="eu">Europe</SelectItem>
                  <SelectItem value="asia">Asia Pacific</SelectItem>
                  <SelectItem value="latam">Latin America</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <AgentRunner projectId={id} agentType="market-research" onComplete={setResult} disabled={!industry && !keywords} />
          </div>
        </Card>

        <div>
          <h2 className="font-semibold text-white mb-4">Results</h2>
          <AgentOutput data={result} />
        </div>
      </div>
    </div>
  );
}
