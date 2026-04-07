import { createGroq } from '@ai-sdk/groq';
import { streamText } from 'ai';
import { SURYA_GOD_PROMPT } from '@/lib/prompt';

export const maxDuration = 60; // Allow enough time for Claude's response

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Safety: Only send the last 15 messages to prevent context overflow or slow performance
    const conversationHistory = messages.length > 15 
      ? messages.slice(-15) 
      : messages;

    const groq = createGroq({
      apiKey: process.env.GROQ_API_KEY,
    });

    console.log(`[ChatAPI] Processing request with ${conversationHistory.length} messages...`);

    const result = await streamText({
      model: groq('llama-3.3-70b-versatile'),
      system: SURYA_GOD_PROMPT,
      messages: conversationHistory,
      temperature: 0.7,
      maxTokens: 1024,
    });

    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error('Chat API Detailed Error:', error?.message || error);
    return new Response(JSON.stringify({ 
      error: 'Failed to process chat request',
      details: error?.message || 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
