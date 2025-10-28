
'use server';
import { generateResponse } from '@/ai/flows/generate-response';

export async function askQuestion(query: string): Promise<{ answer?: string; error?: string }> {
  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    return { error: 'Invalid query provided.' };
  }

  try {
    const result = await generateResponse({ query });
    if (!result || !result.answer) {
      return { error: 'The AI did not provide a response.' };
    }
    return { answer: result.answer };
  } catch (e) {
    console.error('Error calling generateResponse flow:', e);
    return { error: 'An unexpected error occurred while processing your request.' };
  }
}
