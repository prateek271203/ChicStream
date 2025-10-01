'use server';

/**
 * @fileOverview An AI agent for providing personalized style suggestions based on user history and preferences.
 *
 * - getPersonalizedStyleSuggestions - A function that returns personalized style suggestions.
 * - PersonalizedStyleSuggestionsInput - The input type for the getPersonalizedStyleSuggestions function.
 * - PersonalizedStyleSuggestionsOutput - The return type for the getPersonalizedStyleSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedStyleSuggestionsInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe(
      'A detailed history of the user browsing activity, including viewed items, categories, and time spent browsing.'
    ),
  preferences: z
    .string()
    .describe(
      'User preferences regarding clothing styles, sizes, colors, brands, and any specific requirements or interests.'
    ),
  currentTrends: z
    .string()
    .optional()
    .describe(
      'Optional: Information about current fashion trends to incorporate into the suggestions.'
    ),
});
export type PersonalizedStyleSuggestionsInput = z.infer<
  typeof PersonalizedStyleSuggestionsInputSchema
>;

const PersonalizedStyleSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A list of suggested clothing items with descriptions and reasons for the suggestion based on user history and current trends.'
    ),
});
export type PersonalizedStyleSuggestionsOutput = z.infer<
  typeof PersonalizedStyleSuggestionsOutputSchema
>;

export async function getPersonalizedStyleSuggestions(
  input: PersonalizedStyleSuggestionsInput
): Promise<PersonalizedStyleSuggestionsOutput> {
  return personalizedStyleSuggestionsFlow(input);
}

const refineRecommendations = ai.defineTool({
  name: 'refineRecommendations',
  description: 'Refines the clothing suggestions based on current fashion trends.',
  inputSchema: z.object({
    suggestions: z.string().describe('The initial clothing suggestions.'),
    currentTrends: z
      .string()
      .describe('Information about current fashion trends.'),
  }),
  outputSchema: z.string().describe('The refined clothing suggestions.'),
},
async input => {
  // Placeholder implementation for refining recommendations based on trends.
  // In a real application, this would involve calling an external API
  // or using a more sophisticated algorithm to analyze trends and update
  // the suggestions accordingly.
  return `Refined suggestions: ${input.suggestions} incorporating trends: ${input.currentTrends}`;
});

const prompt = ai.definePrompt({
  name: 'personalizedStyleSuggestionsPrompt',
  input: {schema: PersonalizedStyleSuggestionsInputSchema},
  output: {schema: PersonalizedStyleSuggestionsOutputSchema},
  tools: [refineRecommendations],
  prompt: `You are a personal stylist providing personalized clothing suggestions to users based on their browsing history and preferences.

  Analyze the user's browsing history and preferences to understand their style and needs.
  Consider current fashion trends to provide up-to-date suggestions.

  Browsing History: {{{browsingHistory}}}
  Preferences: {{{preferences}}}
  Current Trends: {{{currentTrends}}}

  Based on this information, suggest clothing items that match the user's taste and are currently trending.

  {{#if currentTrends}}
  The current fashion trends are: {{{currentTrends}}}
  Use the refineRecommendations tool to get more accurate results
  {{/if}}

  Return a list of suggested clothing items with descriptions and reasons for the suggestion.
`,
});

const personalizedStyleSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedStyleSuggestionsFlow',
    inputSchema: PersonalizedStyleSuggestionsInputSchema,
    outputSchema: PersonalizedStyleSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

