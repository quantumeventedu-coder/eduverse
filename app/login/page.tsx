'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next') || '/dashboard';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) setError(error.message);
    else router.push(next);
  }

  return (
    <form onSubmit={submit} className="mt-10 space-y-6">
      <div>
        <label className="eyebrow text-ink-500 block mb-2">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border-b-2 border-ink bg-transparent py-3 px-1 font-serif text-xl focus:outline-none"
        />
      </div>
      <div>
        <label className="eyebrow text-ink-500 block mb-2">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border-b-2 border-ink bg-transparent py-3 px-1 font-serif text-xl focus:outline-none"
        />
      </div>
      {error && <p className="text-rust font-serif">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="eyebrow bg-ink text-sand-50 hover:bg-ink-700 transition px-7 py-4 rounded-full disabled:opacity-50"
      >
        {loading ? 'Signing in…' : 'Sign in →'}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <p className="eyebrow text-ink-500">Sign in</p>
      <h1 className="font-display text-5xl md:text-6xl tracking-tight mt-4">Welcome back</h1>

      <Suspense fallback={<p className="mt-10 font-serif text-ink-500">Loading…</p>}>
        <LoginForm />
      </Suspense>

      <p className="mt-8 font-serif text-lg text-ink-500">
        New here? <Link href="/signup" className="underline">Create an account</Link>
      </p>
    </div>
  );
}
