export type ProjectStatus = "draft" | "in_progress" | "completed" | "archived";

export interface Project {
  id: string;
  user_id: string;
  name: string;
  industry: string;
  description: string;
  status: ProjectStatus;
  created_at: string;
  updated_at: string;
}
