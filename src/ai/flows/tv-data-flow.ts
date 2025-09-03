
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import {
    AddTVDataInputSchema,
    AddTVDataOutputSchema,
    SearchTVDataInputSchema,
    SearchTVDataOutputSchema,
    TVDataSchema,
    type AddTVDataInput,
    type AddTVDataOutput,
    type SearchTVDataInput,
    type SearchTVDataOutput,
    type TVData
} from '@/ai/schemas/tv-data';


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
