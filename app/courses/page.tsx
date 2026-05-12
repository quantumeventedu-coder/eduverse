import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export const revalidate = 60;

export default async function CoursesPage() {
  const supabase = createClient();
  const { data: courses } = await supabase
    .from('courses')
    .select('slug,code,title,subtitle,duration_weeks,credit_hours,level,pricing_model,departments(name,schools(name,slug))')
    .eq('status', 'published')
    .order('code');

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="border-b border-ink/15 pb-12 mb-12">
        <p className="eyebrow text-ink-500">The Catalogue</p>
        <h1 className="font-display text-6xl md:text-8xl tracking-tight mt-4">All courses</h1>
        <p className="font-serif text-2xl text-ink-500 mt-6 max-w-3xl leading-snug">
          The current term. New courses are added every month.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
        {courses?.map((c: any) => (
          <Link
            key={c.slug}
            href={`/courses/${c.slug}`}
            className="group bg-sand-50 hover:bg-ink hover:text-sand-50 transition-all duration-500 p-8 flex flex-col"
          >
            <div className="flex justify-between numplate text-ink-400 group-hover:text-sand-50/60">
              <span>{c.code}</span>
              <span>{c.level.toUpperCase()}</span>
            </div>
            <h2 className="font-display text-2xl mt-4 leading-tight tracking-tight flex-grow">{c.title}</h2>
            <p className="font-serif text-lg italic text-ink-500 group-hover:text-sand-50/70 mt-3 leading-snug">
              {c.subtitle}
            </p>
            <div className="mt-8 pt-4 border-t border-ink/15 group-hover:border-sand-50/20 flex justify-between numplate text-ink-400 group-hover:text-sand-50/60">
              <span>{c.departments?.schools?.name}</span>
              <span>{c.duration_weeks}W · {c.credit_hours}CR</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
