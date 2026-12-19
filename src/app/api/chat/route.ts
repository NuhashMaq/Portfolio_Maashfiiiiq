import { createGroq } from '@ai-sdk/groq';
import {
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
} from 'ai';
import { SYSTEM_PROMPT } from './prompt';
import { answerFromProfile } from '@/data/answers';

export const maxDuration = 30;
type Turn = { role: 'user' | 'assistant'; content: string };
function normalize(input: unknown): Turn[] {
  if (!Array.isArray(input)) return [];
  return input.slice(-8).flatMap((m) => {
    if (m?.role !== 'user' && m?.role !== 'assistant') return [];
    const text = Array.isArray(m.parts)
      ? m.parts
          .map((v: { type?: string; text?: string }) =>
            v?.type === 'text' && typeof v.text === 'string' ? v.text : ''
          )
          .join(' ')
      : m.content;
    if (typeof text !== 'string' || !text.trim()) return [];
    return [{ role: m.role, content: text.trim().slice(0, 700) }];
  });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const messages = normalize(body?.messages);
  const last = messages.at(-1);
  if (!last || last.role !== 'user')
    return new Response('A question is required.', { status: 400 });
  const key = process.env.GROQ_API_KEY;
  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      const id = 'answer';
      writer.write({ type: 'text-start', id });
      const write = (delta: string) =>
        writer.write({ type: 'text-delta', id, delta });
      let started = false;
      if (key) {
        try {
          const groq = createGroq({ apiKey: key });
          const result = streamText({
            model: groq('openai/gpt-oss-120b'),
            system: SYSTEM_PROMPT.content,
            messages,
            maxOutputTokens: 650,
            maxRetries: 0,
            abortSignal: AbortSignal.any([
              req.signal,
              AbortSignal.timeout(20000),
            ]),
            onError: () => console.warn('Portfolio model request failed'),
          });
          for await (const chunk of result.textStream) {
            if (chunk.trim()) started = true;
            write(chunk);
          }
        } catch {
          if (req.signal.aborted) return;
          if (started)
            write(
              '\n\n*The response was interrupted. Please retry or [browse the portfolio](/).*'
            );
        }
      }
      if (!started)
        write('*From my portfolio*\n\n' + answerFromProfile(last.content));
      writer.write({ type: 'text-end', id });
    },
    onError: () => 'Unable to answer right now. Please browse the portfolio.',
  });
  return createUIMessageStreamResponse({ stream });
}
