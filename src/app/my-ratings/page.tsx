import PageHeader from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { myRatings, businesses } from '@/lib/mock-data';
import StarRatingDisplay from '@/components/shared/star-rating-display';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import Image from 'next/image';

export default function MyRatingsPage() {
  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <div className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm z-10 pt-4 px-4 pb-2 border-b">
         <h1 className="text-2xl font-bold font-headline">My Ratings</h1>
      </div>
      
      <div className="pt-20">
        {myRatings.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">You haven't rated any services yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {myRatings.map((rating) => {
              const business = businesses.find((b) => b.id === rating.businessId);
              const service = business?.services.find((s) => s.id === rating.serviceId);
              if (!business || !service) return null;

              return (
                <Card key={rating.id}>
                  <CardHeader>
                    <CardTitle>{service.name}</CardTitle>
                    <CardDescription>at {business.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <StarRatingDisplay rating={rating.rating} />
                    <p className="mt-4 text-foreground/90">{rating.review}</p>
                    {rating.photos.length > 0 && (
                       <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {rating.photos.map((photo, index) => (
                             <div key={index} className="relative aspect-square">
                                 <Image src={photo} alt={`Review photo ${index+1}`} fill className="rounded-md object-cover" data-ai-hint={rating.photoHints[index]} />
                             </div>
                          ))}
                       </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-between items-center">
                      <p className="text-xs text-muted-foreground">
                          Rated on {new Date(rating.createdAt).toLocaleDateString()}
                      </p>
                      <div className="flex gap-2">
                          <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                              <span className="sr-only">Edit rating</span>
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Delete rating</span>
                          </Button>
                      </div>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
