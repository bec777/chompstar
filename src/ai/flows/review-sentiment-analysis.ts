'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the sentiment of a user review.
 *
 * The flow takes a review text as input and returns a sentiment analysis (positive, negative, or neutral).
 * - analyzeReviewSentiment - The function to analyze the sentiment of a review.
 * - ReviewSentimentInput - The input type for the analyzeReviewSentiment function.
 * - ReviewSentimentOutput - The output type for the analyzeReviewSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReviewSentimentInputSchema = z.object({
  reviewText: z.string().describe('The text of the review to analyze.'),
});
export type ReviewSentimentInput = z.infer<typeof ReviewSentimentInputSchema>;

const ReviewSentimentOutputSchema = z.object({
  sentiment: z
    .string()
    .describe(
      'The sentiment of the review, which can be positive, negative, or neutral.'
    ),
});
export type ReviewSentimentOutput = z.infer<typeof ReviewSentimentOutputSchema>;

export async function analyzeReviewSentiment(
  input: ReviewSentimentInput
): Promise<ReviewSentimentOutput> {
  return analyzeReviewSentimentFlow(input);
}

const reviewSentimentPrompt = ai.definePrompt({
  name: 'reviewSentimentPrompt',
  input: {schema: ReviewSentimentInputSchema},
  output: {schema: ReviewSentimentOutputSchema},
  prompt: `Analyze the sentiment of the following review and classify it as positive, negative, or neutral.\n\nReview: {{{reviewText}}}`,
});

const analyzeReviewSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeReviewSentimentFlow',
    inputSchema: ReviewSentimentInputSchema,
    outputSchema: ReviewSentimentOutputSchema,
  },
  async input => {
    const {output} = await reviewSentimentPrompt(input);
    return output!;
  }
);
