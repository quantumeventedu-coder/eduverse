import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export const revalidate = 60;

export default async function SchoolPage({ params }: { params: { slug: string } }) {
  const supabase = createClient();
  const { data: school } = await supabase
    .from('schools')
    .select('id,slug,name,tagline,description,departments(id,slug,name,description)')
    .eq('slug', params.slug)
    .single();

  if (!school) notFound();

  const deptIds = (school.departments as any[]).map((d) => d.id);
  const { data: courses } = await supabase
    .from('courses')
    .select('slug,code,title,subtitle,duration_weeks,credit_hours,level,pricing_model,department_id')
    .in('department_id', deptIds)
    .eq('status', 'published');

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16">
      <Link href="/schools" className="eyebrow text-ink-500 hover:text-ink">← All schools</Link>

      <div className="border-b border-ink/15 pb-12 mb-12 mt-6">
        <p className="eyebrow text-ink-500">School</p>
        <h1 className="font-display text-5xl md:text-8xl tracking-tight mt-4 leading-[0.95]">{school.name}</h1>
        <p className="font-serif text-3xl italic text-ink-500 mt-6 max-w-3xl leading-snug">{school.tagline}</p>
        {school.description && (
          <p className="font-serif text-xl text-ink-500 mt-6 max-w-3xl leading-snug">{school.description}</p>
        )}
      </div>

      <h2 className="eyebrow text-ink-500 mb-6">Departments</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink/15 border border-ink/15 mb-16">
        {(school.departments as any[]).map((d) => {
          const dCourses = courses?.filter((c) => c.department_id === d.id) || [];
          return (
            <div key={d.slug} className="bg-sand-50 p-8">
              <h3 className="font-display text-3xl tracking-tight">{d.name}</h3>
              {d.description && <p className="font-serif text-lg italic text-ink-500 mt-2">{d.description}</p>}
              <ul className="mt-4 space-y-2">
                {dCourses.length === 0 && (
                  <li className="numplate text-ink-400">CATALOGUE OPENING SOON</li>
                )}
                {dCourses.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/courses/${c.slug}`} className="group flex justify-between items-baseline border-t border-ink/15 pt-3 hover:bg-ink hover:text-sand-50 transition px-2 -mx-2">
                      <span>
                        <span className="numplate text-ink-400 group-hover:text-sand-50/60 mr-3">{c.code}</span>
                        <span className="font-display text-xl">{c.title}</span>
                      </span>
                      <span className="numplate text-ink-400 group-hover:text-sand-50/60">{c.duration_weeks}W</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
