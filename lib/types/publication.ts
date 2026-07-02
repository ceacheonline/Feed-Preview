import { z } from "zod";

export const publicationSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  coverUrl: z.string().url(),
  feed: z.number().int().nonnegative(),
});

export type Publication = z.infer<typeof publicationSchema>;

export const publicationListSchema = z.array(publicationSchema);
