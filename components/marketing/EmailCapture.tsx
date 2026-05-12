'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export function EmailCapture() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle');
  const [message, setMessage] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    const supabase = createClient();
    const { error } = await supabase
      .from('prospects')
      .insert({ email, source: 'homepage' });
    if (error) {
      // duplicate is fine — still tell them they're subscribed
      if (error.code === '23505') {
        setStatus('ok');
        setMessage('You are already on the list. We will write soon.');
      } else {
        setStatus('err');
        setMessage(error.message);
      }
    } else {
      setStatus('ok');
      setMessage('You are on the list. We will write soon.');
      setEmail('');
    }
  }

  if (status === 'ok') {
    return (
      <p className="font-serif text-2xl italic text-gold-light border-l-2 border-gold pl-6 py-2">
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="flex-1 bg-transparent border-b-2 border-sand-50/40 focus:border-gold focus:outline-none py-3 px-1 font-serif text-xl placeholder:text-sand-50/30 text-sand-50"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="eyebrow bg-gold text-ink hover:bg-gold-light transition px-7 py-3 rounded-full disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending…' : 'Notify me'}
      </button>
      {status === 'err' && <p className="text-rust text-sm">{message}</p>}
    </form>
  );
}
