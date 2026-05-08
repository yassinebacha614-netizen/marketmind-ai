"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { AgentRunner } from "@/components/agents/AgentRunner";
import { AgentOutput } from "@/components/agents/AgentOutput";
import { ArrowLeft, PenLine } from "lucide-react";
import Link from "next/link";

export default function CopywriterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [tone, setTone] = useState("professional");
  const [variants, setVariants] = useState("3");

  return (
    <div>
      <Link href={`/project/${id}`} className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="size-3" /> Back to Project
      </Link>

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500/20 to-yellow-500/20">
            <PenLine className="size-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Copywriter</h1>
            <p className="text-white/60">Generate high-converting ad copies</p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-white/5 p-6">
          <h2 className="font-semibold text-white mb-4">Copy Settings</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/80">Tone</Label>
              <Select value={tone} onValueChange={(v) => setTone(v || "professional")}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-background border-white/10">
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="casual">Casual</SelectItem>
                  <SelectItem value="bold">Bold</SelectItem>
                  <SelectItem value="empathetic">Empathetic</SelectItem>
                  <SelectItem value="humorous">Humorous</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-white/80">Variants per platform</Label>
              <Select value={variants} onValueChange={(v) => setVariants(v || "3")}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-background border-white/10">
                  <SelectItem value="1">1 variant</SelectItem>
                  <SelectItem value="2">2 variants</SelectItem>
                  <SelectItem value="3">3 variants</SelectItem>
                  <SelectItem value="5">5 variants</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <AgentRunner projectId={id} agentType="copywriter" onComplete={setResult} />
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
