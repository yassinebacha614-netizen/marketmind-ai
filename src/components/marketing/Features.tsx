"use client";

import { motion } from "framer-motion";
import { TrendingUp, Swords, Users, PenLine, Layout, Zap } from "lucide-react";

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Market Research Agent",
    description: "Get comprehensive market analysis including size, trends, SWOT, and key players in your industry.",
    color: "from-blue-500/20 to-cyan-500/20 text-blue-400",
  },
  {
    icon: Swords,
    title: "Competitor Analysis",
    description: "Deep-dive into competitors with detailed comparison matrices, gap analysis, and strategic positioning.",
    color: "from-red-500/20 to-orange-500/20 text-red-400",
  },
  {
    icon: Users,
    title: "Audience Research",
    description: "Build detailed buyer personas, understand pain points, and discover the best channels to reach them.",
    color: "from-green-500/20 to-emerald-500/20 text-green-400",
  },
  {
    icon: PenLine,
    title: "AI Copywriter",
    description: "Generate Facebook ads, Google ads, email sequences, and social posts that actually convert.",
    color: "from-amber-500/20 to-yellow-500/20 text-amber-400",
  },
  {
    icon: Layout,
    title: "Landing Page Builder",
    description: "Get complete HTML/CSS landing pages with lead capture forms, built for conversion.",
    color: "from-purple-500/20 to-pink-500/20 text-purple-400",
  },
  {
    icon: Zap,
    title: "Full Pipeline",
    description: "Run all 5 agents in sequence and get a complete marketing strategy in under 5 minutes.",
    color: "from-cyan-500/20 to-blue-500/20 text-cyan-400",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            5 AI Agents,{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Endless Insights
            </span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Each agent is an expert in its domain. Together, they form your complete marketing intelligence team.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className={`flex size-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                <feature.icon className="size-6" />
              </div>
              <h3 className="font-semibold text-white text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
