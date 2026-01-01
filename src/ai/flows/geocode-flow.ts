'use server';

/**
 * @fileOverview This file defines a Genkit flow for geocoding an address string.
 *
 * - geocodeAddress - A function to geocode an address.
 * - GeocodeAddressInput - The input type for the geocodeAddress function.
 * - GeocodeAddressOutput - The output type for the geocodeAddress function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { getGeocode } from '@/lib/maps-server';

const GeocodeAddressInputSchema = z.object({
  address: z.string().describe('The address to geocode.'),
});
export type GeocodeAddressInput = z.infer<typeof GeocodeAddressInputSchema>;

const GeocodeAddressOutputSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});
export type GeocodeAddressOutput = z.infer<typeof GeocodeAddressOutputSchema>;

export async function geocodeAddress(input: GeocodeAddressInput): Promise<GeocodeAddressOutput> {
  return geocodeFlow(input);
}

const geocodeFlow = ai.defineFlow(
  {
    name: 'geocodeFlow',
    inputSchema: GeocodeAddressInputSchema,
    outputSchema: GeocodeAddressOutputSchema,
  },
  async ({ address }) => {
    try {
      const results = await getGeocode({ address });
      if (results.length > 0) {
        return results[0].geometry.location;
      }
      throw new Error('No results found for the address.');
    } catch (error: any) {
      console.error('Geocoding flow error:', error);
      throw new Error(`Failed to geocode address: ${error.message}`);
    }
  }
);
