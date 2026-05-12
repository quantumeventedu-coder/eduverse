'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export function EnrollButton({ courseId, courseSlug }: { courseId: string; courseSlug: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function enroll() {
    setLoading(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push(`/signup?next=/courses/${courseSlug}`);
      return;
    }
    const { error } = await supabase
      .from('enrollments')
      .insert({ student_id: user.id, course_id: courseId });
    if (error && error.code !== '23505') {
      alert(error.message);
      setLoading(false);
      return;
    }
    router.push('/dashboard');
  }

  return (
    <button
      onClick={enroll}
      disabled={loading}
      className="w-full eyebrow bg-gold text-ink hover:bg-gold-light transition px-7 py-4 rounded-full disabled:opacity-50"
    >
      {loading ? 'Enrolling…' : 'Enrol in this course →'}
    </button>
  );
}
