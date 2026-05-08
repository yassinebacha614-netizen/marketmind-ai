"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowUpRight } from "lucide-react";
import { PLANS } from "@/lib/stripe/plans";
import Link from "next/link";

export function PricingSection() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Simple,{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              transparent pricing
            </span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto mb-8">
            Start free, upgrade when you need more firepower.
          </p>

          <div className="inline-flex items-center gap-3 rounded-full bg-white/5 border border-white/10 p-1">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                !yearly ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white" : "text-white/40"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                yearly ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white" : "text-white/40"
              }`}
            >
              Yearly <span className="text-xs">(-20%)</span>
            </button>
          </div>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.tier}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div
                className={`relative h-full rounded-2xl border p-6 bg-white/5 backdrop-blur-xl ${
                  plan.popular
                    ? "border-blue-500/30 bg-blue-500/5"
                    : "border-white/10"
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-2 right-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
                    Popular
                  </Badge>
                )}
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <div className="mt-2 mb-6">
                  <span className="text-4xl font-bold text-white">
                    ${yearly ? Math.round(plan.price * 0.8) : plan.price}
                  </span>
                  <span className="text-white/40 text-sm">
                    {plan.price > 0 ? "/mo" : ""}
                  </span>
                </div>

                <ul className="space-y-2 mb-8">
                  {plan.features.map((f, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-2 text-sm text-white/60"
                    >
                      <Check className="size-3 text-green-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href={plan.price === 0 ? "/signup" : "/signup"}>
                  <Button
                    className="w-full"
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.price === 0 ? "Get Started" : "Start Trial"}
                    {plan.price > 0 && (
                      <ArrowUpRight className="size-3 ml-1" />
                    )}
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
