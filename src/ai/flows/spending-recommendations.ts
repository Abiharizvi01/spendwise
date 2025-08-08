'use server';

/**
 * @fileOverview AI-powered spending recommendation flow.
 *
 * This file defines a Genkit flow that analyzes user spending data
 * and provides personalized recommendations for saving money.
 *
 * @exports {
 *   spendingRecommendations,
 *   SpendingRecommendationsInput,
 *   SpendingRecommendationsOutput,
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the spending recommendations flow.
 */
const SpendingRecommendationsInputSchema = z.object({
  spendingData: z
    .string()
    .describe(
      'A JSON string containing the user\'s past spending data, including categories and amounts.'
    ),
});

export type SpendingRecommendationsInput = z.infer<
  typeof SpendingRecommendationsInputSchema
>;

/**
 * Output schema for the spending recommendations flow.
 */
const SpendingRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A list of personalized spending recommendations based on the user\'s spending data.'
    ),
});

export type SpendingRecommendationsOutput = z.infer<
  typeof SpendingRecommendationsOutputSchema
>;

/**
 * Main function to generate spending recommendations.
 * @param input - The input data containing user spending information.
 * @returns A promise resolving to the spending recommendations.
 */
export async function spendingRecommendations(
  input: SpendingRecommendationsInput
): Promise<SpendingRecommendationsOutput> {
  return spendingRecommendationsFlow(input);
}

const spendingRecommendationsPrompt = ai.definePrompt({
  name: 'spendingRecommendationsPrompt',
  input: {schema: SpendingRecommendationsInputSchema},
  output: {schema: SpendingRecommendationsOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the following spending data and provide personalized recommendations to help the user save money.

Spending Data: {{{spendingData}}}

Provide clear and actionable recommendations, focusing on areas where the user can reduce spending based on their tagged categories.`,
});

const spendingRecommendationsFlow = ai.defineFlow(
  {
    name: 'spendingRecommendationsFlow',
    inputSchema: SpendingRecommendationsInputSchema,
    outputSchema: SpendingRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await spendingRecommendationsPrompt(input);
    return output!;
  }
);
