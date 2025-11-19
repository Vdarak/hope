import { getEnhancedSystemPrompt } from '@/lib/utils/prompts';
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const { messages, currentTime } = await req.json();

    const now = currentTime ? new Date(currentTime) : new Date();
    const enhancedSystemPrompt = getEnhancedSystemPrompt(now);

    const result = streamText({
      model: openai('gpt-4-turbo'),
      system: enhancedSystemPrompt,
      messages,
      temperature: 0.7,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process chat request',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}
