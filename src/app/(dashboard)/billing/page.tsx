"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PLANS } from "@/lib/stripe/plans";
import { Check, Zap, CreditCard, ArrowUpRight } from "lucide-react";

export default function BillingPage() {
  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <CreditCard className="size-6 text-purple-400" />
          Billing & Plans
        </h1>
        <p className="text-white/60 mt-1">Manage your subscription and credits</p>
      </motion.div>

      {/* Current usage */}
      <Card className="border-white/10 bg-white/5 p-6 mb-8">
        <h2 className="font-semibold text-white mb-4">Credit Usage</h2>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-white/60">Free plan · 1 of 3 credits used</span>
          <span className="text-sm text-white/60">33%</span>
        </div>
        <Progress value={33} className="h-2 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-blue-500 [&>div]:to-purple-600" />
        <p className="text-xs text-white/40 mt-2">Credits reset monthly</p>
      </Card>

      {/* Pricing table */}
      <h2 className="text-xl font-semibold text-white mb-4">Plans</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.tier}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className={`relative border p-6 h-full bg-white/5 backdrop-blur-xl ${plan.popular ? "border-blue-500/30 bg-blue-500/5" : "border-white/10"}`}>
              {plan.popular && (
                <Badge className="absolute -top-2 right-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
                  Popular
                </Badge>
              )}
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <div className="mt-2 mb-4">
                <span className="text-3xl font-bold text-white">${plan.price}</span>
                <span className="text-white/40 text-sm">/mo</span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-white/60">
                    <Check className="size-3 text-green-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={plan.popular ? "default" : "outline"}
              >
                {plan.price === 0 ? "Current Plan" : "Upgrade"}
                {plan.price > 0 && <ArrowUpRight className="size-3 ml-1" />}
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
