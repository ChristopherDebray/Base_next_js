import { z } from "zod";

export const itemStatusSchema = z.enum(["active", "archived"]);

export const itemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().nullable(),
  status: itemStatusSchema,
});

export const itemsSchema = z.array(itemSchema);

export type Item = z.infer<typeof itemSchema>;
export type ItemStatus = z.infer<typeof itemStatusSchema>;
