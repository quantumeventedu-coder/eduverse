import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export const revalidate = 60;

export default async function SchoolsPage() {
  const supabase = createClient();
  const { data: schools } = await supabase
    .from('schools')
    .select('slug,name,tagline,description,display_order,departments(slug,name)')
    .order('display_order');

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="border-b border-ink/15 pb-12 mb-12">
        <p className="eyebrow text-ink-500">The Catalogue</p>
        <h1 className="font-display text-6xl md:text-8xl tracking-tight mt-4">The Six Schools</h1>
        <p className="font-serif text-2xl text-ink-500 mt-6 max-w-3xl leading-snug">
          Each school groups departments by intellectual lineage, not by what is easy to teach online.
        </p>
      </div>

      <div className="space-y-px bg-ink/15 border border-ink/15">
        {schools?.map((s: any, i) => (
          <Link
            key={s.slug}
            href={`/schools/${s.slug}`}
            className="group bg-sand-50 hover:bg-ink hover:text-sand-50 transition-all duration-500 p-10 grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            <div className="md:col-span-2 numplate text-ink-400 group-hover:text-sand-50/50">
              SCHOOL {String(i + 1).padStart(2, '0')}
            </div>
            <div className="md:col-span-6">
              <h2 className="font-display text-4xl tracking-tight leading-tight">{s.name}</h2>
              <p className="font-serif text-xl italic text-ink-500 group-hover:text-sand-50/70 mt-3 leading-snug">
                {s.tagline}
              </p>
            </div>
            <div className="md:col-span-4">
              <p className="eyebrow text-ink-400 group-hover:text-sand-50/50 mb-3">Departments</p>
              <ul className="space-y-1 font-serif text-lg">
                {s.departments.map((d: any) => (
                  <li key={d.slug}>{d.name}</li>
                ))}
              </ul>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
