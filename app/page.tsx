import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { EmailCapture } from '@/components/marketing/EmailCapture';

export const revalidate = 60;

export default async function HomePage() {
  const supabase = createClient();
  const { data: schools } = await supabase
    .from('schools')
    .select('slug,name,tagline,display_order')
    .order('display_order');
  const { data: featuredCourses } = await supabase
    .from('courses')
    .select('slug,code,title,subtitle,duration_weeks,credit_hours,level,pricing_model,departments(name,schools(name,slug))')
    .eq('status', 'published')
    .limit(3);

  return (
    <>
      {/* ============================================================ */}
      {/* HERO — newspaper-style oversized headline */}
      {/* ============================================================ */}
      <section className="border-b border-ink/15">
        <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-12 md:pt-24 md:pb-20">

          {/* Dateline */}
          <div className="flex items-center gap-4 mb-10 numplate text-ink-500">
            <span className="h-px w-12 bg-ink"></span>
            <span>A NEW UNIVERSITY · OPEN ENROLMENT · {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] tracking-tight">
            A university,<br />
            <span className="italic font-light text-ink-500">but you</span>
            <span className="text-rust"> finish.</span>
          </h1>

          {/* Subhead */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-7">
              <p className="font-serif text-2xl md:text-3xl leading-snug text-ink-500 max-w-2xl">
                AquinTutor is a full-scale virtual university with six schools, dozens of departments, and a private AI tutor in every course you take. Built for the ten million students the existing system never had room for.
              </p>
            </div>
            <div className="md:col-span-5 md:justify-self-end space-y-4">
              <Link
                href="/courses"
                className="block w-full md:w-auto eyebrow bg-ink text-sand-50 hover:bg-ink-700 transition px-7 py-4 rounded-full text-center"
              >
                Browse the catalogue →
              </Link>
              <Link
                href="/signup"
                className="block w-full md:w-auto eyebrow border border-ink text-ink hover:bg-ink hover:text-sand-50 transition px-7 py-4 rounded-full text-center"
              >
                Enrol — free to start
              </Link>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="border-t border-ink/15 bg-sand-100">
          <div className="mx-auto max-w-[1400px] px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 numplate text-ink-500">
            <div><span className="block text-ink text-2xl font-display">6</span> SCHOOLS</div>
            <div><span className="block text-ink text-2xl font-display">10+</span> DEPARTMENTS</div>
            <div><span className="block text-ink text-2xl font-display">∞</span> AI TUTOR HOURS</div>
            <div><span className="block text-ink text-2xl font-display">$0</span> TO START</div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE THESIS — institutional manifesto */}
      {/* ============================================================ */}
      <section className="border-b border-ink/15">
        <div className="mx-auto max-w-[1400px] px-6 py-24 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-3">
            <p className="eyebrow text-ink-500">§ I — Thesis</p>
            <p className="numplate text-ink-400 mt-2">001 / 005</p>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight">
              The university was the right idea.<br />
              <span className="italic font-light">The price tag was not.</span>
            </h2>
            <p className="font-serif text-2xl text-ink-500 mt-8 max-w-3xl leading-snug">
              For nine hundred years, universities answered three questions: <em>what to study, how to study it, and who certifies that you did.</em> AquinTutor keeps the rigour, replaces the gatekeeping, and gives every enrolled student a tutor who never sleeps, never tires, and never marks you down for asking the obvious question.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE SIX SCHOOLS */}
      {/* ============================================================ */}
      <section className="border-b border-ink/15">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
            <div className="md:col-span-3">
              <p className="eyebrow text-ink-500">§ II — Structure</p>
              <p className="numplate text-ink-400 mt-2">002 / 005</p>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight">
                Six schools.<br />
                <span className="italic font-light text-ink-500">One institution.</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
            {schools?.map((s, i) => (
              <Link
                key={s.slug}
                href={`/schools/${s.slug}`}
                className="group bg-sand-50 hover:bg-ink hover:text-sand-50 transition-all duration-500 p-8 min-h-[280px] flex flex-col justify-between"
              >
                <div>
                  <p className="numplate text-ink-400 group-hover:text-sand-50/50 transition">
                    {String(i + 1).padStart(2, '0')} / 06
                  </p>
                  <h3 className="font-display text-3xl mt-4 leading-tight tracking-tight">{s.name}</h3>
                </div>
                <div>
                  <p className="font-serif text-xl italic text-ink-500 group-hover:text-sand-50/70 transition">
                    {s.tagline}
                  </p>
                  <p className="eyebrow mt-6 opacity-0 group-hover:opacity-100 transition">Visit →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* HOW IT WORKS */}
      {/* ============================================================ */}
      <section className="border-b border-ink/15 bg-sand-100">
        <div className="mx-auto max-w-[1400px] px-6 py-24 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-3">
            <p className="eyebrow text-ink-500">§ III — Method</p>
            <p className="numplate text-ink-400 mt-2">003 / 005</p>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-12">
              How a course<br /><span className="italic font-light">works here.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {[
                ['Read & watch.', 'Each lesson is a tight 15–25 minutes. Written by faculty, illustrated where it earns its keep, never longer than it must be.'],
                ['Talk to the tutor.', 'Every course has a private AI tutor that knows the syllabus and the questions students get stuck on. Ask anything. As many times as you need.'],
                ['Practise weekly.', 'Problem sets, short essays, code, lab work — graded the same week, with feedback you can actually act on.'],
                ['Sit the exams.', 'Midterm and final, proctored by our own system. Pass them and the credential is real, verifiable, and yours.'],
              ].map(([title, body], i) => (
                <div key={i} className="border-t-2 border-ink pt-6">
                  <p className="numplate text-ink-500">STEP {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="font-display text-3xl mt-2 tracking-tight">{title}</h3>
                  <p className="font-serif text-xl text-ink-500 mt-3 leading-snug">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FEATURED COURSES */}
      {/* ============================================================ */}
      <section className="border-b border-ink/15">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
            <div className="md:col-span-3">
              <p className="eyebrow text-ink-500">§ IV — Begin</p>
              <p className="numplate text-ink-400 mt-2">004 / 005</p>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight">
                Three courses<br />
                <span className="italic font-light text-ink-500">open today.</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
            {featuredCourses?.map((c: any) => (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                className="group bg-sand-50 hover:bg-ink hover:text-sand-50 transition-all duration-500 p-8 flex flex-col"
              >
                <p className="numplate text-ink-400 group-hover:text-sand-50/50">{c.code}</p>
                <h3 className="font-display text-2xl mt-4 leading-tight tracking-tight flex-grow">{c.title}</h3>
                <p className="font-serif text-lg italic text-ink-500 group-hover:text-sand-50/70 mt-3 leading-snug">
                  {c.subtitle}
                </p>
                <div className="mt-8 pt-4 border-t border-ink/15 group-hover:border-sand-50/20 flex justify-between numplate text-ink-400 group-hover:text-sand-50/50">
                  <span>{c.duration_weeks} WEEKS · {c.credit_hours} CR</span>
                  <span>{c.pricing_model === 'free' ? 'FREE' : c.pricing_model === 'freemium' ? 'FREE TO AUDIT' : 'PAID'}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/courses" className="eyebrow inline-block border border-ink px-7 py-4 rounded-full hover:bg-ink hover:text-sand-50 transition">
              See the full catalogue →
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* EMAIL CAPTURE */}
      {/* ============================================================ */}
      <section className="bg-ink text-sand-50">
        <div className="mx-auto max-w-[1400px] px-6 py-24 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-3">
            <p className="eyebrow text-sand-50/50">§ V — Join</p>
            <p className="numplate text-sand-50/40 mt-2">005 / 005</p>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight">
              The first cohort<br />
              <span className="italic font-light text-gold">is forming now.</span>
            </h2>
            <p className="font-serif text-2xl text-sand-50/80 mt-6 max-w-2xl leading-snug">
              Leave your email and we will write when your school opens, your first course is ready, or a place in a small cohort opens up. No spam. Ever.
            </p>
            <div className="mt-10 max-w-xl">
              <EmailCapture />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
