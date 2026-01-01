'use server';

/**
 * @fileOverview This file defines a Genkit flow for searching nearby places using Google Places API.
 *
 * - placesSearch - A function to search for businesses.
 * - PlacesSearchInput - The input type for the placesSearch function.
 * - PlacesSearchOutput - The output type for the placesSearch function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { searchNearby } from '@/lib/maps-server';
import type { Business } from '@/lib/types';

const PlacesSearchInputSchema = z.object({
  query: z.string().describe('The search query for businesses.'),
  location: z.string().describe('The address, city, or zip code to search near.'),
});
export type PlacesSearchInput = z.infer<typeof PlacesSearchInputSchema>;

// We are not using a Zod schema for the output because Business[] is complex and defined elsewhere.
export type PlacesSearchOutput = Business[];

export async function placesSearch(input: PlacesSearchInput): Promise<PlacesSearchOutput> {
  return placesSearchFlow(input);
}

const placesSearchFlow = ai.defineFlow(
  {
    name: 'placesSearchFlow',
    inputSchema: PlacesSearchInputSchema,
    // No output schema needed here as we are returning a complex type defined manually.
  },
  async ({ query, location }) => {
    try {
      const businesses = await searchNearby(query, location);
      return businesses;
    } catch (error: any) {
      console.error('Places Search flow error:', error);
      throw new Error(`Failed to search for places: ${error.message}`);
    }
  }
);
