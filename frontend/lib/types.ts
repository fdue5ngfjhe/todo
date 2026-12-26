export type TaskPriority = "low" | "medium" | "high";

export type Task = {
  id: number;
  title: string;
  description: string | null;
  status: "incomplete" | "in_progress" | "completed";
  priority: TaskPriority;
  created_at: string;
  updated_at: string;
};

export type CreateTaskInput = {
  title: string;
  description?: string;
  priority?: TaskPriority;
};

export type UpdateTaskInput = {
  title?: string;
  description?: string | null;
  status?: "incomplete" | "in_progress" | "completed";
  priority?: TaskPriority;
};