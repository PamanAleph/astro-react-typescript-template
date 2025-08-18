import { z } from 'zod';

export const todoFormSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  completed: z.boolean().default(false),
});

export type TodoFormSchema = z.infer<typeof todoFormSchema>;
