"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { AgentRunner } from "@/components/agents/AgentRunner";
import { AgentOutput } from "@/components/agents/AgentOutput";
import { ArrowLeft, Layout } from "lucide-react";
import Link from "next/link";

export default function LandingPagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [ctaText, setCtaText] = useState("Get Started Free");
  const [colorScheme, setColorScheme] = useState("blue-purple");

  return (
    <div>
      <Link href={`/project/${id}`} className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="size-3" /> Back to Project
      </Link>

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20">
            <Layout className="size-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Landing Page Builder</h1>
            <p className="text-white/60">Generate a complete conversion-optimized landing page</p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-white/5 p-6">
          <h2 className="font-semibold text-white mb-4">Page Settings</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/80">CTA Text</Label>
              <Input value={ctaText} onChange={(e) => setCtaText(e.target.value)} className="bg-white/5 border-white/10 text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-white/80">Color Scheme</Label>
              <Select value={colorScheme} onValueChange={(v) => setColorScheme(v || "blue-purple")}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-background border-white/10">
                  <SelectItem value="blue-purple">Blue & Purple</SelectItem>
                  <SelectItem value="teal-orange">Teal & Orange</SelectItem>
                  <SelectItem value="pink-indigo">Pink & Indigo</SelectItem>
                  <SelectItem value="green-blue">Green & Blue</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <AgentRunner projectId={id} agentType="landing-page" onComplete={setResult} />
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
