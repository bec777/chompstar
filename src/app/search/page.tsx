'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { List, MapPin, Search as SearchIcon, Star, LocateFixed, Loader2 } from 'lucide-react';
import type { Business } from '@/lib/types';
import MapView from '@/components/shared/map-view';
import { useDebounce } from '@/hooks/use-debounce';
import { useToast } from '@/hooks/use-toast';
import { placesSearch } from '@/ai/flows/places-search-flow';

interface LatLng {
  lat: number;
  lng: number;
}

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationSearch, setLocationSearch] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [mapCenter, setMapCenter] = useState<LatLng | null>(null);
  
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  const debouncedLocationSearch = useDebounce(locationSearch, 500);

  const { toast } = useToast();

  const performSearch = useCallback(async () => {
    if (!debouncedLocationSearch) return;

    setIsSearching(true);
    setBusinesses([]);
    try {
      const query = debouncedSearchTerm || 'restaurants';
      const results = await placesSearch({ query, location: debouncedLocationSearch });
      setBusinesses(results);
      if (results.length > 0) {
        // Center the map on the first result
        setMapCenter(results[0].location);
      } else {
        // If no results, still try to center the map on the searched location
        // This would require another geocoding call, so for now we'll just clear the map center
        setMapCenter(null);
      }
    } catch (error) {
      console.error('Search error:', error);
      toast({
        variant: 'destructive',
        title: 'Search Failed',
        description: 'Could not fetch businesses. Please try again.',
      });
      setBusinesses([]);
      setMapCenter(null);
    } finally {
      setIsSearching(false);
    }
  }, [debouncedLocationSearch, debouncedSearchTerm, toast]);

  useEffect(() => {
    if(debouncedLocationSearch) {
      performSearch();
    }
  }, [performSearch, debouncedLocationSearch]);
  
  const handleUseMyLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const locationString = `${latitude},${longitude}`;
          setLocationSearch(locationString); // This will trigger the debounced search
          setMapCenter({ lat: latitude, lng: longitude });
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting user location:", error);
           toast({
                variant: 'destructive',
                title: 'Location Error',
                description: "Could not get your location. Please enable location services."
           });
          setIsLocating(false);
        }
      );
    } else {
        toast({
            variant: 'destructive',
            title: 'Location Error',
            description: "Geolocation is not supported by this browser."
        });
      setIsLocating(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <div className="p-4 border-b space-y-4">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search businesses or services..."
            className="w-full pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
            <div className="relative flex-grow">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="City or Zip Code"
                    className="w-full pl-10"
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                />
            </div>
            <Button variant="outline" size="icon" onClick={handleUseMyLocation} aria-label="Use my location">
                {isLocating ? <Loader2 className="animate-spin" /> : <LocateFixed />}
            </Button>
        </div>
      </div>

      <Tabs defaultValue="list" className="flex flex-col flex-grow">
        <div className="p-4 pb-0">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">
              <List className="mr-2 h-4 w-4" />
              List
            </TabsTrigger>
            <TabsTrigger value="map">
              <MapPin className="mr-2 h-4 w-4" />
              Map
            </TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="list" className="flex-grow overflow-y-auto p-4">
          <div className="space-y-4">
            {isSearching && (
              <div className="flex justify-center items-center py-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {!isSearching && businesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
            {!isSearching && businesses.length === 0 && (
                <div className="text-center py-10">
                    <p className="text-muted-foreground">No businesses found. Try a different search or location.</p>
                </div>
            )}
          </div>
        </TabsContent>
        <TabsContent value="map" className="flex-grow m-4 mt-0 rounded-lg overflow-hidden">
          <MapView businesses={businesses} customCenter={mapCenter} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function BusinessCard({ business }: { business: Business }) {
  const averageRating = business.rating?.toFixed(1) || 'N/A';
  const reviewCount = business.user_ratings_total || 0;

  return (
    <Link href={`/business/${business.id}`} className="block">
      <Card className="hover:bg-card/95 dark:hover:bg-card/80 transition-colors shadow-sm">
        <div className="flex">
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
            <Image
              src={business.imageUrl}
              alt={business.name}
              fill
              className="object-cover rounded-l-lg"
              data-ai-hint={business.imageHint}
              unoptimized
            />
          </div>
          <div className="flex-grow">
            <CardHeader className="p-3 sm:p-4">
              <CardTitle className="text-base sm:text-lg">{business.name}</CardTitle>
              <CardDescription className="text-xs sm:text-sm capitalize">{business.category}</CardDescription>
            </CardHeader>
            <CardContent className="p-3 pt-0 sm:p-4 sm:pt-0">
              <div className="flex items-center mt-1">
                <Star className="h-4 w-4 mr-1 text-accent" fill="currentColor" />
                <span className="text-sm font-semibold">{averageRating}</span>
                <span className="text-xs text-muted-foreground ml-2">({reviewCount} reviews)</span>
              </div>
            </CardContent>
          </div>
        </div>
      </Card>
    </Link>
  );
}
