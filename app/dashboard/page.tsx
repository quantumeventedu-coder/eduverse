import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?next=/dashboard');

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .single();

  const { data: enrollments } = await supabase
    .from('enrollments')
    .select('id,status,enrolled_at,courses(slug,code,title,subtitle,duration_weeks,credit_hours)')
    .eq('student_id', user.id)
    .order('enrolled_at', { ascending: false });

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="border-b border-ink/15 pb-12 mb-12">
        <p className="eyebrow text-ink-500">Student dashboard</p>
        <h1 className="font-display text-5xl md:text-7xl tracking-tight mt-4">
          Welcome, <span className="italic font-light">{profile?.full_name?.split(' ')[0] || 'student'}.</span>
        </h1>
      </div>

      <h2 className="eyebrow text-ink-500 mb-6">My courses</h2>

      {!enrollments || enrollments.length === 0 ? (
        <div className="border-2 border-dashed border-ink/30 p-12 text-center">
          <p className="font-serif text-2xl text-ink-500 italic">No enrolments yet.</p>
          <Link href="/courses" className="eyebrow inline-block mt-6 bg-ink text-sand-50 px-6 py-3 rounded-full">
            Browse the catalogue →
          </Link>
        </div>
      ) : (
        <div className="space-y-px bg-ink/15 border border-ink/15">
          {enrollments.map((e: any) => (
            <div key={e.id} className="bg-sand-50 p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-2 numplate text-ink-500">{e.courses?.code}</div>
              <div className="md:col-span-7">
                <h3 className="font-display text-2xl tracking-tight">{e.courses?.title}</h3>
                <p className="font-serif text-lg italic text-ink-500">{e.courses?.subtitle}</p>
              </div>
              <div className="md:col-span-3 flex flex-col gap-2">
                <Link
                  href={`/courses/${e.courses?.slug}`}
                  className="eyebrow text-center bg-ink text-sand-50 px-4 py-2.5 rounded-full hover:bg-ink-700 transition"
                >
                  Continue →
                </Link>
                <Link
                  href={`/dashboard/tutor/${e.id}`}
                  className="eyebrow text-center border border-ink px-4 py-2.5 rounded-full hover:bg-ink hover:text-sand-50 transition"
                >
                  Ask the tutor
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
