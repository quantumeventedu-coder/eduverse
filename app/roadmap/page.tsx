export default function RoadmapPage() {
  const phases = [
    {
      label: 'Phase I — Foundation',
      window: 'Now → 6 months',
      status: 'in progress',
      items: [
        'Six schools, ten departments, public catalogue.',
        'Three fully-built flagship courses with AI tutors.',
        'Student enrolment, dashboard, and progress tracking.',
        'Weekly quizzes, problem sets, and end-of-course examinations.',
        'Verifiable PDF certificates with public verification page.',
        'Email-and-password authentication; Google sign-in.',
      ],
    },
    {
      label: 'Phase II — Depth',
      window: '6 → 18 months',
      status: 'next',
      items: [
        'Twenty additional courses across all six schools.',
        'In-house proctoring system — webcam, screen, identity, AI flagging.',
        'AI-graded essays with rubric transparency and human review queue.',
        'Faculty portal: course authoring with AI co-pilot.',
        'Live cohort cohorts with discussion forums and peer review.',
        'Mobile applications (iOS and Android).',
        'Payment processing and paid-certificate tier.',
      ],
    },
    {
      label: 'Phase III — Frontier',
      window: '18 → 36 months',
      status: 'planned',
      items: [
        'Interactive 3-D laboratory simulations for the sciences.',
        'Real-time generative simulations for engineering and physics courses.',
        'Specialised AI tutors fine-tuned per discipline.',
        'Multilingual instruction — Hindi, Bengali, Spanish, Mandarin.',
        'Industry partnerships for capstone projects and apprenticeships.',
        'First micro-credentials recognised by industry partners.',
      ],
    },
    {
      label: 'Phase IV — Institution',
      window: '36 months and beyond',
      status: 'long view',
      items: [
        'Volumetric and spatial learning experiences as the hardware matures.',
        'Formal accreditation in selected jurisdictions.',
        'Full undergraduate degree programmes.',
        'Postgraduate programmes and research opportunities.',
        'A global alumni network, scholarships, and a financial-aid foundation.',
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="border-b border-ink/15 pb-12 mb-12">
        <p className="eyebrow text-ink-500">Public roadmap</p>
        <h1 className="font-display text-5xl md:text-8xl tracking-tight mt-4 leading-[0.95]">
          What we plan to build,<br />
          <span className="italic font-light">and roughly when.</span>
        </h1>
        <p className="font-serif text-2xl text-ink-500 mt-6 max-w-3xl leading-snug">
          We publish this so you can hold us to it. Dates are approximate; ambition is not.
        </p>
      </div>

      <div className="space-y-px bg-ink/15 border border-ink/15">
        {phases.map((p, i) => (
          <div key={i} className="bg-sand-50 p-10 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="numplate text-ink-500">PHASE {['I','II','III','IV'][i]}</p>
              <h2 className="font-display text-3xl tracking-tight mt-2 leading-tight">{p.label}</h2>
              <p className="font-serif italic text-ink-500 mt-2">{p.window}</p>
              <p className="eyebrow mt-4 inline-block bg-ink text-sand-50 px-3 py-1 rounded-full">{p.status}</p>
            </div>
            <ul className="md:col-span-9 space-y-3">
              {p.items.map((it, j) => (
                <li key={j} className="font-serif text-xl flex gap-4 border-t border-ink/15 pt-3 leading-snug">
                  <span className="numplate text-ink-400">{String(j + 1).padStart(2, '0')}</span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="font-serif text-xl italic text-ink-500 mt-12 max-w-2xl">
        Every phase is conditional on funding, on regulation, and on students telling us we are building the right things. Suggestions are welcomed at <strong>hello@aquintutor.ai</strong>.
      </p>
    </div>
  );
}
