import { z } from "zod";

export const urlSchema = z.object({
  id: z.number(),
  _id: z.string(),
  token: z.string(),
  url: z.string().url(),
  user: z.string(),
});

export const urlsSchema = z.object({
  data: z.array(urlSchema),
  pagination: z.object({
    total: z.number(),
    page: z.number(),
    limit: z.number(),
    totalPages: z.number(),
    hasNextPage: z.boolean(),
    hasPrevPage: z.boolean(),
  }),
});

export type UrlType = z.infer<typeof urlSchema>;
export type UrlsType = z.infer<typeof urlsSchema>;
