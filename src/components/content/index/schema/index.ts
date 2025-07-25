import { z } from 'zod';

export const todoSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string().min(1, 'Title is required'),
  completed: z.boolean(),
});

export const todoFormSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  completed: z.boolean().default(false),
});

export type TodoSchema = z.infer<typeof todoSchema>;
export type TodoFormSchema = z.infer<typeof todoFormSchema>;