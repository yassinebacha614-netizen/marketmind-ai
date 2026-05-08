"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ReactMarkdown from "react-markdown";

interface AgentOutputProps {
  data: Record<string, unknown> | null;
  loading?: boolean;
}

function renderValue(value: unknown, depth = 0): React.ReactNode {
  if (value === null || value === undefined) return null;
  if (typeof value === "string") {
    return <p className="text-white/80 text-sm">{value}</p>;
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return <span className="text-white/60 text-sm">{String(value)}</span>;
  }
  if (Array.isArray(value)) {
    return (
      <div className="space-y-2">
        {value.map((item, i) => (
          <div key={i}>{renderValue(item, depth + 1)}</div>
        ))}
      </div>
    );
  }
  if (typeof value === "object") {
    const keys = Object.keys(value as Record<string, unknown>);
    if (keys.length === 0) return null;
    return (
      <div className={depth > 0 ? "ml-4" : ""}>
        {keys.map((key) => (
          <div key={key} className="mb-3">
            <Badge className="mb-1 text-xs bg-white/5 text-white/60 font-normal">
              {key.replace(/_/g, " ")}
            </Badge>
            <div>{renderValue((value as Record<string, unknown>)[key], depth + 1)}</div>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

export function AgentOutput({ data, loading }: AgentOutputProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-20 animate-pulse rounded-lg bg-white/5"
          />
        ))}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-white/40">
        <p>Run the agent to see results</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="border-white/10 bg-white/5 p-6">
        {data.html ? (
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Generated Landing Page</h3>
            <div className="rounded-lg border border-white/10 overflow-hidden">
              <iframe
                srcDoc={data.html as string}
                className="w-full h-[500px]"
                title="Landing page preview"
              />
            </div>
          </div>
        ) : data.raw ? (
          <div className="prose prose-invert prose-sm max-w-none text-white/80">
            <ReactMarkdown>{data.raw as string}</ReactMarkdown>
          </div>
        ) : (
          renderValue(data)
        )}
      </Card>
    </motion.div>
  );
}
