import { redirect, notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { TutorChat } from '@/components/marketing/TutorChat';

export default async function TutorPage({ params }: { params: { enrollmentId: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('id,courses(id,code,title,subtitle,tutor_system_prompt)')
    .eq('id', params.enrollmentId)
    .eq('student_id', user.id)
    .single();

  if (!enrollment) notFound();

  const course = enrollment.courses as any;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="border-b border-ink/15 pb-6 mb-6">
        <p className="numplate text-ink-500">{course.code} · AI TUTOR</p>
        <h1 className="font-display text-3xl md:text-4xl tracking-tight mt-2">{course.title}</h1>
        <p className="font-serif italic text-ink-500 mt-1">{course.subtitle}</p>
      </div>
      <TutorChat enrollmentId={enrollment.id} courseCode={course.code} />
    </div>
  );
}
