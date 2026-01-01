'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { businesses } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDebounce } from '@/hooks/use-debounce';
import { analyzeReviewSentiment } from '@/ai/flows/review-sentiment-analysis';

import PageHeader from '@/components/shared/page-header';
import StarRating from '@/components/shared/star-rating';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Camera, Loader2, Smile, Frown, Meh } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ratingFormSchema = z.object({
  rating: z.number().min(1, 'Please select a rating').max(5),
  review: z.string().min(10, 'Review must be at least 10 characters').max(500, 'Review must be less than 500 characters'),
});

type RatingFormValues = z.infer<typeof ratingFormSchema>;

type SentimentState = {
  loading: boolean;
  sentiment: 'positive' | 'negative' | 'neutral' | null;
}

const sentimentMap = {
  positive: { icon: <Smile className="h-5 w-5 text-green-500" />, text: 'Positive' },
  negative: { icon: <Frown className="h-5 w-5 text-red-500" />, text: 'Negative' },
  neutral: { icon: <Meh className="h-5 w-5 text-yellow-500" />, text: 'Neutral' },
};


export default function RateServicePage({ params }: { params: { id: string; serviceId: string } }) {
  const router = useRouter();
  const { toast } = useToast();

  const business = useMemo(() => businesses.find((b) => b.id === params.id), [params.id]);
  const service = useMemo(() => business?.services.find((s) => s.id === params.serviceId), [business, params.serviceId]);

  const [sentimentState, setSentimentState] = useState<SentimentState>({ loading: false, sentiment: null });

  const form = useForm<RatingFormValues>({
    resolver: zodResolver(ratingFormSchema),
    defaultValues: {
      rating: 0,
      review: '',
    },
    mode: 'onChange'
  });

  const reviewText = form.watch('review');
  const debouncedReviewText = useDebounce(reviewText, 1000);

  useEffect(() => {
    if (debouncedReviewText && debouncedReviewText.length >= 10) {
      setSentimentState({ loading: true, sentiment: null });
      analyzeReviewSentiment({ reviewText: debouncedReviewText })
        .then((result) => {
          const sentiment = result.sentiment.toLowerCase() as SentimentState['sentiment'];
          setSentimentState({ loading: false, sentiment });
        })
        .catch((error) => {
          console.error("Sentiment analysis failed:", error);
          setSentimentState({ loading: false, sentiment: null });
          toast({
            variant: "destructive",
            title: "AI Analysis Error",
            description: "Could not analyze review sentiment.",
          });
        });
    } else {
      setSentimentState({ loading: false, sentiment: null });
    }
  }, [debouncedReviewText, toast]);

  if (!business || !service) {
    notFound();
  }

  function onSubmit(data: RatingFormValues) {
    console.log(data);
    toast({
      title: "Review Submitted!",
      description: "Thank you for your feedback.",
    });
    router.push(`/business/${business?.id}`);
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <PageHeader title={`Rate ${service.name}`} backHref={`/business/${business.id}`} />

      <Card>
        <CardHeader>
          <CardTitle>Your Review for {service.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="rating"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Overall Rating</FormLabel>
                    <FormControl>
                      <StarRating value={field.value} onChange={field.onChange} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="review"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Write a review</FormLabel>
                    <FormControl>
                      <Textarea placeholder="What did you like or dislike?" {...field} rows={5} />
                    </FormControl>
                    <div className="flex items-center justify-between text-sm text-muted-foreground h-5">
                        <div className="flex items-center gap-2">
                            {sentimentState.loading && <Loader2 className="h-5 w-5 animate-spin" />}
                            {sentimentState.sentiment && sentimentMap[sentimentState.sentiment] && (
                                <>
                                    {sentimentMap[sentimentState.sentiment].icon}
                                    <span>{sentimentMap[sentimentState.sentiment].text}</span>
                                </>
                            )}
                        </div>
                        <span>{field.value.length} / 500</span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormItem>
                <FormLabel>Add Photos</FormLabel>
                <FormControl>
                  <Button type="button" variant="outline">
                    <Camera className="mr-2 h-4 w-4" />
                    Upload Photos
                  </Button>
                </FormControl>
              </FormItem>

              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? <Loader2 className="animate-spin" /> : 'Submit Review'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
