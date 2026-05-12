'use client';

import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

type Msg = { role: 'user' | 'assistant'; content: string };

export function TutorChat({ enrollmentId, courseCode }: { enrollmentId: string; courseCode: string }) {
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'assistant', content: `Hello. I am your tutor for ${courseCode}. Where shall we begin? You can ask me anything from the syllabus, or paste a problem you are stuck on.` },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const next: Msg[] = [...messages, { role: 'user', content: input }];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enrollmentId, messages: next }),
      });
      if (!res.ok || !res.body) {
        const err = await res.text();
        setMessages([...next, { role: 'assistant', content: `Sorry — I had trouble reaching my reasoning system. (${err})` }]);
        setLoading(false);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = '';
      setMessages([...next, { role: 'assistant', content: '' }]);
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...next, { role: 'assistant', content: acc }]);
      }
    } catch (err: any) {
      setMessages([...next, { role: 'assistant', content: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-[70vh]">
      <div className="flex-1 overflow-y-auto space-y-6 pr-2">
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}>
            <div className={
              m.role === 'user'
                ? 'bg-ink text-sand-50 px-5 py-3 rounded-2xl rounded-tr-sm max-w-[80%] font-serif text-lg'
                : 'bg-sand-100 border border-ink/10 px-5 py-4 rounded-2xl rounded-tl-sm max-w-[90%] prose-academic prose-sm'
            }>
              {m.role === 'assistant' ? (
                <ReactMarkdown>{m.content || '…'}</ReactMarkdown>
              ) : (
                m.content
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={send} className="mt-6 border-t border-ink/15 pt-4 flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask your tutor anything…"
          className="flex-1 bg-transparent border-b-2 border-ink/30 focus:border-ink focus:outline-none py-3 px-1 font-serif text-xl"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="eyebrow bg-ink text-sand-50 hover:bg-ink-700 transition px-6 py-3 rounded-full disabled:opacity-50"
        >
          {loading ? '…' : 'Send'}
        </button>
      </form>
    </div>
  );
}
