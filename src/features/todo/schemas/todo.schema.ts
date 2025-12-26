import { z } from "zod";

export const subtaskSchema = z.array(
  z.object({
    title: z
      .string("title is required")
      .min(1, "Title length should be at 1 character length")
      .trim(),
    status: z.boolean().default(false),
    _id: z.string().optional(),
  })
);

export const todoBodySchema = z.object({
  title: z
    .string("title is required")
    .min(1, "Title length should be at 1 character length")
    .trim(),
  description: z
    .string("description must be a string")
    .nullable()
    .default(null),
  status: z.boolean().default(false),
  subtasks: subtaskSchema.optional().default([]),
});

export const todosSchema = z.array(todoBodySchema);

export type TodoBodyType = z.infer<typeof todoBodySchema>;
export type SubtaskType = z.infer<typeof subtaskSchema>;
export type TodosType = z.infer<typeof todosSchema>;
