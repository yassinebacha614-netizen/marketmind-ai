"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { Plus, Sparkles, TrendingUp } from "lucide-react";
import type { Project } from "@/types/project";

export default function DashboardPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", industry: "", description: "" });

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProjects(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const createProject = async () => {
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProject),
    });
    if (res.ok) {
      const project = await res.json();
      setProjects([project, ...projects]);
      setDialogOpen(false);
      setNewProject({ name: "", industry: "", description: "" });
      router.push(`/project/${project.id}`);
    }
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="size-6 text-blue-400" />
            Your Projects
          </h1>
          <p className="text-white/60 mt-1">
            Create a project and run AI marketing agents
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger
            render={
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                <Plus className="size-4 mr-2" />
                New Project
              </Button>
            }
          />
          <DialogContent className="border-white/10 bg-background/95 backdrop-blur-xl sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-white">Create Project</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white/80">Name</Label>
                <Input id="name" value={newProject.name} onChange={(e) => setNewProject({ ...newProject, name: e.target.value })} placeholder="My SaaS launch" className="bg-white/5 border-white/10 text-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry" className="text-white/80">Industry</Label>
                <Input id="industry" value={newProject.industry} onChange={(e) => setNewProject({ ...newProject, industry: e.target.value })} placeholder="SaaS / E-commerce / Health" className="bg-white/5 border-white/10 text-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="text-white/80">Description</Label>
                <Input id="description" value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} placeholder="Brief description of your project" className="bg-white/5 border-white/10 text-white" />
              </div>
              <Button onClick={createProject} className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white" disabled={!newProject.name}>
                Create Project
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-48 bg-white/5 rounded-xl" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-600/10 mb-4">
            <TrendingUp className="size-8 text-blue-400" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">
            No projects yet
          </h2>
          <p className="text-white/60 max-w-sm">
            Create your first project and let AI analyze your market, competitors,
            and audience.
          </p>
        </motion.div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
