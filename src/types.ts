import { z } from "zod";

export const ActionItemSchema = z.object({
  task: z.string(),
  owner: z.string().nullable(),
  dueDate: z.string().nullable(), // YYYY-MM-DD
  priority: z.enum(["high", "medium", "low"]),
  sourceQuote: z.string(),
});

export const ExtractionSchema = z.object({
  summary: z.string(),
  actionItems: z.array(ActionItemSchema),
});

export type Extraction = z.infer<typeof ExtractionSchema>;

export type Task = z.infer<typeof ActionItemSchema> & {
  id: string;
  noteId: string;
  done: boolean;
};