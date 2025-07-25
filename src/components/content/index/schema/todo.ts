import { z } from 'zod';

export const todoSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string().min(1, 'Title is required'),
  completed: z.boolean(),
});

export type TodoSchema = z.infer<typeof todoSchema>;
