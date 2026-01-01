'use client';

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import type { Business } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import Link from 'next/link';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface LatLng {
    lat: number;
    lng: number;
}
  
export default function MapView({ businesses, customCenter }: { businesses: Business[], customCenter?: LatLng | null }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [center, setCenter] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    if (customCenter) {
        setCenter(customCenter);
        setLocationError(null);
        return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCenter({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Error getting user location:", error);
          setLocationError("Could not get your location. Showing default results.");
          // Fallback to first business or default
          setCenter(businesses.length > 0 ? businesses[0].location : { lat: 40.7128, lng: -74.0060 });
        }
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
       // Fallback to first business or default
      setCenter(businesses.length > 0 ? businesses[0].location : { lat: 40.7128, lng: -74.0060 });
    }
  }, [businesses, customCenter]);

  if (!apiKey) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
        <div className="text-center text-muted-foreground p-4">
          <p className="font-semibold">Google Maps API Key not configured.</p>
          <p className="text-xs">Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your environment to view the map.</p>
        </div>
      </div>
    );
  }

  if (locationError && !customCenter) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg p-4">
            <Alert variant="destructive">
                <AlertTitle>Location Error</AlertTitle>
                <AlertDescription>{locationError}</AlertDescription>
            </Alert>
        </div>
      );
  }

  if (!center) {
    return <Skeleton className="h-full w-full rounded-lg" />;
  }

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        center={center}
        defaultZoom={12}
        mapId="servicerate-map"
        className="h-full w-full rounded-lg"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        key={JSON.stringify(center)} // Re-render map when center changes
      >
        {businesses.map((business) => (
          <BusinessMarker key={business.id} business={business} />
        ))}
      </Map>
    </APIProvider>
  );
}

function BusinessMarker({ business }: { business: Business }) {
    const [infowindowOpen, setInfowindowOpen] = useState(false);

    return (
        <AdvancedMarker
            position={business.location}
            onClick={() => setInfowindowOpen(b => !b)}
        >
            <div className="relative">
                {infowindowOpen && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 z-10">
                    <Card className="shadow-lg animate-in fade-in-0 zoom-in-95">
                        <CardHeader className="p-2">
                            <CardTitle className="text-sm">{business.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-2 pt-0">
                            <p className="text-xs text-muted-foreground">{business.category}</p>
                            <Link href={`/business/${business.id}`} passHref>
                                <Button variant="link" className="h-auto p-0 text-xs text-primary hover:underline mt-1">
                                    View Details
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                 </div>
                )}
                <div className="w-6 h-6 rounded-full bg-primary border-2 border-background flex items-center justify-center cursor-pointer transform transition-transform hover:scale-110">
                    <div className="w-2 h-2 rounded-full bg-primary-foreground"></div>
                </div>
            </div>
        </AdvancedMarker>
    );
}
