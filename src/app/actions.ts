'use server';

import { getPersonalizedStyleSuggestions, type PersonalizedStyleSuggestionsInput } from '@/ai/flows/personalized-style-suggestions';

export async function getSuggestionsAction(input: PersonalizedStyleSuggestionsInput) {
  try {
    const result = await getPersonalizedStyleSuggestions(input);
    return result;
  } catch (error) {
    console.error(error);
    return { suggestions: "Sorry, I couldn't generate suggestions at this time. Please try again later." };
  }
}
