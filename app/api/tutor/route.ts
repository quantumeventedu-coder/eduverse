import { NextRequest } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  const { enrollmentId, messages } = await req.json();
  if (!enrollmentId || !Array.isArray(messages)) {
    return new Response('Bad request', { status: 400 });
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new Response('Unauthorized', { status: 401 });

  // Verify the enrollment belongs to this student and load the system prompt
  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('id,courses(tutor_system_prompt,title,code)')
    .eq('id', enrollmentId)
    .eq('student_id', user.id)
    .single();

  if (!enrollment) return new Response('Forbidden', { status: 403 });
  const course = enrollment.courses as any;

  const systemPrompt = course?.tutor_system_prompt ||
    `You are the tutor for ${course?.title || 'this course'}. Teach Socratically. Always check understanding.`;

  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

  const claudeMessages = messages
    .filter((m: any) => m.role === 'user' || m.role === 'assistant')
    .map((m: any) => ({ role: m.role, content: m.content }));

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const response = await anthropic.messages.stream({
          model: 'claude-sonnet-4-6',
          max_tokens: 1500,
          system: systemPrompt,
          messages: claudeMessages,
        });
        for await (const event of response) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(new TextEncoder().encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err: any) {
        controller.enqueue(new TextEncoder().encode(`\n\n[Error: ${err.message}]`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
