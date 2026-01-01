'use client';

import Image from 'next/image';
import Link from 'next/link';
import { businesses } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Star } from 'lucide-react';
import PageHeader from '@/components/shared/page-header';
import { useState, useEffect } from 'react';

function ServiceCard({ businessId, service }: { businessId: string; service: (typeof businesses)[0]['services'][0] }) {
    const [averageRating, setAverageRating] = useState('0.0');
    const [reviewCount, setReviewCount] = useState(0);

    useEffect(() => {
        setAverageRating((Math.random() * 2 + 3).toFixed(1));
        setReviewCount(Math.floor(Math.random() * 100));
    }, []);
    
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <CardTitle>{service.name}</CardTitle>
                        <CardDescription className="mt-1">{service.description}</CardDescription>
                    </div>
                    <Link href={`/business/${businessId}/rate/${service.id}`} className="flex-shrink-0">
                        <Button variant="outline">Rate</Button>
                    </Link>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex items-center text-sm">
                    <Star className="h-4 w-4 mr-1 text-accent fill-accent" />
                    <span className="font-semibold">{averageRating}</span>
                    <span className="text-muted-foreground ml-2">({reviewCount} ratings)</span>
                </div>
            </CardContent>
        </Card>
    );
}


export default function BusinessDetailsPage({ params }: { params: { id: string } }) {
  const business = businesses.find((b) => b.id === params.id);

  if (!business) {
    notFound();
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <PageHeader title={business.name} backHref="/search" />

      <div className="relative h-48 w-full rounded-lg overflow-hidden mb-4">
        <Image src={business.imageUrl} alt={business.name} fill className="object-cover" data-ai-hint={business.imageHint} />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{business.name}</CardTitle>
          <CardDescription>{business.category}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
            {business.address}
          </div>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-bold mb-4 font-headline">Services & Products</h2>
      <div className="space-y-4">
        {business.services.map((service) => (
          <ServiceCard key={service.id} businessId={business.id} service={service} />
        ))}
      </div>
    </div>
  );
}
