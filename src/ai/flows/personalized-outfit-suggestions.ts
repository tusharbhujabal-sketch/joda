'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized outfit suggestions.
 *
 * - getPersonalizedOutfitSuggestions - A function that generates outfit suggestions based on user preferences, weather, and available items.
 * - PersonalizedOutfitSuggestionsInput - The input type for the getPersonalizedOutfitSuggestions function.
 * - PersonalizedOutfitSuggestionsOutput - The return type for the getPersonalizedOutfitSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedOutfitSuggestionsInputSchema = z.object({
  userStylePreferences: z
    .string()
    .describe('The user clothing style preferences e.g., casual, formal, bohemian.'),
  weather: z.string().describe('The current weather conditions e.g., sunny, rainy, cold.'),
  availableClothingItems: z
    .string()
    .describe('A list of available clothing items for rental, described as a comma separated list of strings.'),
  occasion: z.string().describe('The occasion the outfit is needed for e.g., party, work, date.'),
});
export type PersonalizedOutfitSuggestionsInput = z.infer<
  typeof PersonalizedOutfitSuggestionsInputSchema
>;

const PersonalizedOutfitSuggestionsOutputSchema = z.object({
  outfitSuggestion: z
    .string()
    .describe('A detailed outfit suggestion based on the input parameters.'),
  reasoning: z.string().describe('Explanation of why the outfit is suggested.'),
});
export type PersonalizedOutfitSuggestionsOutput = z.infer<
  typeof PersonalizedOutfitSuggestionsOutputSchema
>;

export async function getPersonalizedOutfitSuggestions(
  input: PersonalizedOutfitSuggestionsInput
): Promise<PersonalizedOutfitSuggestionsOutput> {
  return personalizedOutfitSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedOutfitSuggestionsPrompt',
  input: {schema: PersonalizedOutfitSuggestionsInputSchema},
  output: {schema: PersonalizedOutfitSuggestionsOutputSchema},
  prompt: `You are an AI fashion assistant that provides personalized outfit suggestions to users.

  Based on the user's style preferences, the current weather, available clothing items, and the occasion, you will suggest the perfect outfit.

  Style Preferences: {{{userStylePreferences}}}
  Weather: {{{weather}}}
  Available Items: {{{availableClothingItems}}}
  Occasion: {{{occasion}}}

  Provide a detailed outfit suggestion and explain your reasoning for the suggestion.
  Ensure that the outfit suggestion is coherent and makes sense with the weather and occasion.
`,
});

const personalizedOutfitSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedOutfitSuggestionsFlow',
    inputSchema: PersonalizedOutfitSuggestionsInputSchema,
    outputSchema: PersonalizedOutfitSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
