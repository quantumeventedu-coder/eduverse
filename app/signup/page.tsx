'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

function SignupForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next') || '/dashboard';
  const [form, setForm] = useState({ email: '', password: '', fullName: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { full_name: form.fullName } },
    });
    setLoading(false);
    if (error) setError(error.message);
    else router.push(next);
  }

  return (
    <form onSubmit={submit} className="mt-10 space-y-6">
      <div>
        <label className="eyebrow text-ink-500 block mb-2">Full name</label>
        <input
          type="text"
          required
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          className="w-full border-b-2 border-ink bg-transparent py-3 px-1 font-serif text-xl focus:outline-none"
        />
      </div>
      <div>
        <label className="eyebrow text-ink-500 block mb-2">Email</label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border-b-2 border-ink bg-transparent py-3 px-1 font-serif text-xl focus:outline-none"
        />
      </div>
      <div>
        <label className="eyebrow text-ink-500 block mb-2">Password</label>
        <input
          type="password"
          required
          minLength={8}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border-b-2 border-ink bg-transparent py-3 px-1 font-serif text-xl focus:outline-none"
        />
        <p className="numplate text-ink-400 mt-2">MIN 8 CHARACTERS</p>
      </div>
      {error && <p className="text-rust font-serif">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="eyebrow bg-ink text-sand-50 hover:bg-ink-700 transition px-7 py-4 rounded-full disabled:opacity-50"
      >
        {loading ? 'Creating account…' : 'Create account →'}
      </button>
    </form>
  );
}

export default function SignupPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <p className="eyebrow text-ink-500">Enrolment</p>
      <h1 className="font-display text-5xl md:text-6xl tracking-tight mt-4">Create your account</h1>
      <p className="font-serif text-xl italic text-ink-500 mt-4">One account. Every course. No spam.</p>

      <Suspense fallback={<p className="mt-10 font-serif text-ink-500">Loading…</p>}>
        <SignupForm />
      </Suspense>

      <p className="mt-8 font-serif text-lg text-ink-500">
        Already enrolled? <Link href="/login" className="underline">Sign in</Link>
      </p>
    </div>
  );
}
