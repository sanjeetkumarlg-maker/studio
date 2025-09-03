import { z } from 'zod';

export const TVDataSchema = z.object({
  id: z.string(),
  companyName: z.string(),
  tvModel: z.string(),
  tvSerial: z.string(),
  pcbNo: z.string(),
  code: z.string(),
});
export type TVData = z.infer<typeof TVDataSchema>;

export const AddTVDataInputSchema = TVDataSchema.omit({ id: true });
export type AddTVDataInput = z.infer<typeof AddTVDataInputSchema>;

export const AddTVDataOutputSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
});
export type AddTVDataOutput = z.infer<typeof AddTVDataOutputSchema>;

export const SearchTVDataInputSchema = z.object({
  query: z.string(),
});
export type SearchTVDataInput = z.infer<typeof SearchTVDataInputSchema>;

export const SearchTVDataOutputSchema = z.object({
    results: z.array(TVDataSchema),
});
export type SearchTVDataOutput = z.infer<typeof SearchTVDataOutputSchema>;
