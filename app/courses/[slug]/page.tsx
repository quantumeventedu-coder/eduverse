import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { EnrollButton } from '@/components/marketing/EnrollButton';

export const revalidate = 60;

export default async function CoursePage({ params }: { params: { slug: string } }) {
  const supabase = createClient();
  const { data: course } = await supabase
    .from('courses')
    .select(`
      id,slug,code,title,subtitle,description,level,credit_hours,duration_weeks,hours_per_week,
      pricing_model,price_usd,learning_outcomes,
      departments(name,slug,schools(name,slug)),
      modules(id,title,description,display_order,lessons(id,title,kind,estimated_minutes,display_order))
    `)
    .eq('slug', params.slug)
    .single();

  if (!course) notFound();

  // Sort modules and lessons
  const modules = ((course.modules as any[]) || []).sort((a, b) => a.display_order - b.display_order);
  modules.forEach((m) => {
    m.lessons = (m.lessons || []).sort((a: any, b: any) => a.display_order - b.display_order);
  });

  const outcomes = (course.learning_outcomes as string[]) || [];
  const dept = course.departments as any;

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16">
      {/* Breadcrumb */}
      <div className="eyebrow text-ink-500 mb-4 flex gap-2 items-center">
        <Link href={`/schools/${dept?.schools?.slug}`} className="hover:text-ink">{dept?.schools?.name}</Link>
        <span>/</span>
        <span>{dept?.name}</span>
      </div>

      {/* Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-ink/15 pb-12 mb-12">
        <div className="md:col-span-8">
          <p className="numplate text-ink-500">{course.code}</p>
          <h1 className="font-display text-5xl md:text-7xl tracking-tight mt-3 leading-[0.95]">{course.title}</h1>
          <p className="font-serif text-3xl italic text-ink-500 mt-6 leading-snug">{course.subtitle}</p>
          <p className="font-serif text-xl text-ink-500 mt-6 leading-snug max-w-3xl">{course.description}</p>
        </div>
        <aside className="md:col-span-4 bg-ink text-sand-50 p-8 self-start">
          <div className="grid grid-cols-2 gap-6 numplate text-sand-50/50">
            <div><span className="block font-display text-3xl text-sand-50 normal-case tracking-tight">{course.duration_weeks}</span> WEEKS</div>
            <div><span className="block font-display text-3xl text-sand-50 normal-case tracking-tight">{course.credit_hours}</span> CREDITS</div>
            <div><span className="block font-display text-3xl text-sand-50 normal-case tracking-tight">{course.hours_per_week}h</span> PER WEEK</div>
            <div><span className="block font-display text-3xl text-sand-50 normal-case tracking-tight uppercase">{course.level.slice(0,4)}</span> LEVEL</div>
          </div>
          <div className="mt-8 pt-6 border-t border-sand-50/20">
            <p className="eyebrow text-sand-50/50">Tuition</p>
            <p className="font-display text-3xl mt-1">
              {course.pricing_model === 'free' && 'Free'}
              {course.pricing_model === 'freemium' && 'Free to audit'}
              {course.pricing_model === 'paid' && `$${course.price_usd}`}
              {course.pricing_model === 'subscription' && 'Subscription'}
            </p>
          </div>
          <div className="mt-8">
            <EnrollButton courseId={course.id} courseSlug={course.slug} />
          </div>
        </aside>
      </div>

      {/* Outcomes */}
      {outcomes.length > 0 && (
        <section className="mb-16">
          <h2 className="eyebrow text-ink-500 mb-6">What you will be able to do</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {outcomes.map((o, i) => (
              <li key={i} className="font-serif text-xl text-ink leading-snug flex gap-4 border-t border-ink/15 pt-4">
                <span className="numplate text-ink-400">{String(i + 1).padStart(2, '0')}</span>
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Syllabus */}
      {modules.length > 0 && (
        <section>
          <h2 className="eyebrow text-ink-500 mb-6">Syllabus</h2>
          <div className="space-y-px bg-ink/15 border border-ink/15">
            {modules.map((m, i) => (
              <div key={m.id} className="bg-sand-50 p-8 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-3 numplate text-ink-500">MODULE {String(i + 1).padStart(2, '0')}</div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl tracking-tight">{m.title}</h3>
                  {m.description && <p className="font-serif text-lg italic text-ink-500 mt-2">{m.description}</p>}
                  {m.lessons.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {m.lessons.map((l: any) => (
                        <li key={l.id} className="border-t border-ink/15 pt-3 flex justify-between items-baseline">
                          <span className="font-serif text-lg">{l.title}</span>
                          <span className="numplate text-ink-400">{l.kind.toUpperCase()} · {l.estimated_minutes}M</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
