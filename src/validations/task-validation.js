import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().min(3, "Title minimal 3 karakter"),
  description: z.string().min(5, "Description minimal 5 karakter"),
  status: z.enum(["todo", "in_progress", "done"]),
});

export const updateTaskSchema = createTaskSchema.partial();
