"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatRelativeTime } from "@/lib/utils";
import { Folder, ArrowRight } from "lucide-react";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const STATUS_COLORS: Record<string, string> = {
  draft: "bg-gray-500/10 text-gray-400",
  in_progress: "bg-blue-500/10 text-blue-400",
  completed: "bg-green-500/10 text-green-400",
  archived: "bg-red-500/10 text-red-400",
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/project/${project.id}`}>
        <Card className="group relative overflow-hidden border-white/10 bg-white/5 p-6 transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                <Folder className="size-5 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white truncate">
                  {project.name}
                </h3>
                <p className="text-xs text-white/40">
                  {formatRelativeTime(project.updated_at)}
                </p>
              </div>
            </div>

            <p className="text-sm text-white/60 line-clamp-2 mb-4">
              {project.description || "No description"}
            </p>

            <div className="flex items-center justify-between">
              <Badge
                className={STATUS_COLORS[project.status] || STATUS_COLORS.draft}
              >
                {project.status.replace("_", " ")}
              </Badge>
              <ArrowRight className="size-4 text-white/40 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
