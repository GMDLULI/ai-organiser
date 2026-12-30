import { z } from "zod";

export const NoteSchema = z.object({
  text: z.string().trim().min(1).max(12000),
  today: z.iso.date(),
});

export const ActionItemSchema = z.object({
  task: z.string(),
  owner: z.string().nullable(),
  dueDate: z.string().nullable(),
  priority: z.enum(["high", "medium", "low"]),
  sourceQuote: z.string(),
});

export const ExtractionSchema = z.object({
  summary: z.string(),
  actionItems: z.array(ActionItemSchema),
});

export type Note = z.infer<typeof NoteSchema>;
export type Extraction = z.infer<typeof ExtractionSchema>;
export type Task = z.infer<typeof ActionItemSchema> & {
  id: string;
  noteId: string;
  done: boolean;
  verified: boolean;
  doneAt?: string;
};
