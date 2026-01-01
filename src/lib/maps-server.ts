
import { Client, GeocodeCommand, GeocodeResult, Place } from "@googlemaps/google-maps-services-js";
import { GoogleAuth } from 'google-auth-library';
import type { Business } from "./types";

// This is a server-side only file.

const client = new Client({});

export async function getGeocode(params: { address: string }): Promise<GeocodeResult[]> {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    if (!apiKey) throw new Error("GOOGLE_MAPS_API_KEY environment variable not set.");

    const args = {
      params: {
        address: params.address,
        key: apiKey,
      },
    };
    const response = await client.geocode(args);
    if (response.data.status === 'OK') {
      return response.data.results;
    } else {
      console.error('Geocoding API Error:', response.data.status, response.data.error_message);
      throw new Error(response.data.error_message || `Geocoding failed with status: ${response.data.status}`);
    }
  } catch (error: any) {
    console.error('Detailed Error in getGeocode:', error.response ? error.response.data : error.message);
    throw error;
  }
}

export async function searchNearby(query: string, location: string): Promise<Business[]> {
    try {
        const geocodeResults = await getGeocode({ address: location });
        if (geocodeResults.length === 0) {
            console.log("No geocoding results found for location:", location);
            return [];
        }
        const { lat, lng } = geocodeResults[0].geometry.location;

        const requestBody = {
            textQuery: query,
            locationBias: {
                circle: {
                    center: { latitude: lat, longitude: lng },
                    radius: 8047, // ~5 miles in meters
                },
            },
        };

        const auth = new GoogleAuth({
            scopes: ['https://www.googleapis.com/auth/cloud-platform']
        });
        const client = await auth.getClient();
        const token = (await client.getAccessToken()).token;
        const apiKey = process.env.GOOGLE_MAPS_API_KEY;

        if (!token || !apiKey) {
            throw new Error("Failed to get authentication credentials for Places API.");
        }
        
        const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                'X-Goog-Api-Key': apiKey,
                'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.types,places.websiteUri,places.location,places.rating,places.userRatingCount,places.photos'
            },
            body: JSON.stringify(requestBody),
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('Places API (New) Error:', data);
            const errorMessage = data.error?.message || `Places search failed with status: ${response.status}`;
            throw new Error(errorMessage);
        }
        
        return (data.places || []).map((place: any) => mapNewPlaceToBusiness(place, apiKey));

    } catch (error: any) {
        console.error('Detailed Error in searchNearby:', error);
        throw error;
    }
}

function mapNewPlaceToBusiness(place: any, apiKey?: string): Business {
    const photoReference = place.photos?.[0]?.name;

    const imageUrl = photoReference && apiKey
      ? `https://places.googleapis.com/v1/${photoReference}/media?maxHeightPx=400&key=${apiKey}`
      : `https://picsum.photos/seed/${place.id || 'placeholder'}/400/300`;

    return {
        id: place.id,
        name: place.displayName?.text || 'Unknown Business',
        address: place.formattedAddress || 'Address not available',
        location: {
            lat: place.location?.latitude || 0,
            lng: place.location?.longitude || 0,
        },
        category: place.types?.[0]?.replace(/_/g, ' ') || 'business',
        imageUrl: imageUrl,
        imageHint: place.types?.[0] || 'business',
        rating: place.rating,
        user_ratings_total: place.userRatingCount,
        services: [], 
    };
}
