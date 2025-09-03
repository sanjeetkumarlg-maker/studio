
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const TVDataSchema = z.object({
  id: z.string(),
  companyName: z.string(),
  tvModel: z.string(),
  tvSerial: z.string(),
  pcbNo: z.string(),
  code: z.string(),
});
export type TVData = z.infer<typeof TVDataSchema>;

const AddTVDataInputSchema = TVDataSchema.omit({ id: true });
export type AddTVDataInput = z.infer<typeof AddTVDataInputSchema>;

const AddTVDataOutputSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
});
export type AddTVDataOutput = z.infer<typeof AddTVDataOutputSchema>;

// In-memory store for TV data.
// In a real application, you would replace this with a database.
const tvDataStore: TVData[] = [];
let idCounter = 1;

export async function addTVData(input: AddTVDataInput): Promise<AddTVDataOutput> {
  return addTVDataFlow(input);
}

const addTVDataFlow = ai.defineFlow(
  {
    name: 'addTVDataFlow',
    inputSchema: AddTVDataInputSchema,
    outputSchema: AddTVDataOutputSchema,
  },
  async (input) => {
    const newEntry: TVData = {
      ...input,
      id: (idCounter++).toString(),
    };
    tvDataStore.push(newEntry);
    console.log('Current TV Data Store:', tvDataStore);
    return { success: true, message: 'TV data added successfully.' };
  }
);

const SearchTVDataInputSchema = z.object({
  query: z.string(),
});
export type SearchTVDataInput = z.infer<typeof SearchTVDataInputSchema>;

const SearchTVDataOutputSchema = z.object({
    results: z.array(TVDataSchema),
});
export type SearchTVDataOutput = z.infer<typeof SearchTVDataOutputSchema>;

export async function searchTVData(input: SearchTVDataInput): Promise<SearchTVDataOutput> {
    return searchTVDataFlow(input);
}

const searchTVDataFlow = ai.defineFlow(
    {
        name: 'searchTVDataFlow',
        inputSchema: SearchTVDataInputSchema,
        outputSchema: SearchTVDataOutputSchema,
    },
    async (input) => {
        const query = input.query.toLowerCase();
        if (!query) {
            return { results: tvDataStore };
        }
        const results = tvDataStore.filter(entry => 
            entry.companyName.toLowerCase().includes(query) ||
            entry.tvModel.toLowerCase().includes(query) ||
            entry.tvSerial.toLowerCase().includes(query) ||
            entry.pcbNo.toLowerCase().includes(query) ||
            entry.code.toLowerCase().includes(query)
        );
        return { results };
    }
);
