import { EmailCapture } from '@/components/marketing/EmailCapture';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="border-b border-ink/15 pb-12 mb-12">
        <p className="eyebrow text-ink-500">About</p>
        <h1 className="font-display text-5xl md:text-8xl tracking-tight mt-4 leading-[0.95]">
          A university built<br />
          <span className="italic font-light">for the next billion students.</span>
        </h1>
      </div>

      <article className="prose-academic max-w-3xl mx-auto">
        <p className="text-2xl">
          AquinTutor is the virtual university of <a href="https://edurankai.in" target="_blank" rel="noopener" className="underline">EduRank·AI</a>, an Indian education-technology company headquartered in Imphal, Manipur. We exist to make a serious university education — taught with rigour, examined honestly, and credentialed verifiably — available to anyone with an internet connection.
        </p>

        <h2>The case for doing this</h2>
        <p>
          More than seven hundred million people on this planet are between the ages of fifteen and twenty-four. Fewer than one in ten will ever set foot inside a four-year university. Of those who do, a sobering share will leave without a degree, deep in debt, and no closer to the field they came to study. The problem is not that students are unwilling. The problem is that the system was not designed to scale.
        </p>
        <p>
          For the first time in the history of education, a machine can sit beside a student and explain, with patience and accuracy, every step of every derivation, every sentence of every text, every line of every program — for as long as it takes. That changes the economics of teaching the way the printing press changed the economics of reading. AquinTutor is what a university looks like when you take that change seriously.
        </p>

        <h2>What we are building, in order</h2>
        <p>
          AquinTutor is a university, not a course site. That distinction matters. A university has structure: schools, departments, course codes, prerequisites, syllabi, assessments, transcripts, credentials. We are building all of it — thinly at first, then in depth — and we are building it in public.
        </p>
        <p>
          Phase 1, which begins with the launch of this site, is six schools, ten departments, and a handful of fully-built pilot courses with AI tutors, weekly problem sets, proctored exams, and verifiable certificates. Phase 2 brings more courses, more departments, in-house proctoring software, simulation labs for the sciences, and a credit-transfer framework. Phase 3 is the long climb to <a href="#accreditation">accreditation</a>.
        </p>

        <h2 id="accreditation">On accreditation</h2>
        <p>
          We are honest about this: AquinTutor is not currently accredited as a degree-granting institution in any jurisdiction. Accreditation is a multi-year regulatory process that requires substantial track record, infrastructure, and capital. We are pursuing it deliberately and in stages — beginning with industry-recognised micro-credentials, then institutional partnerships, then full accreditation in select jurisdictions. We will tell our students and the world exactly where we are in that process, every step of the way.
        </p>
        <p>
          In the meantime, our certificates are verifiable, our examinations are proctored, and the skills you build here are real. Many employers care more about what you can do than where you learned it.
        </p>

        <h2>Where we are from</h2>
        <p>
          The headquarters of AquinTutor — and of EduRank·AI — are in Imphal, in the Indian state of Manipur, a place not historically on the map of global education technology. We think that is a feature, not a bug. The students this university is designed for live closer to Imphal than to Cambridge.
        </p>

        <h2 id="contact">Contact</h2>
        <p>
          For academic enquiries, partnerships, employment, and accreditation: write to us at <strong>hello@aquintutor.ai</strong>. We answer every serious email.
        </p>
      </article>

      <div className="mt-24 max-w-2xl mx-auto bg-ink text-sand-50 p-10">
        <p className="eyebrow text-sand-50/50">Subscribe</p>
        <p className="font-display text-3xl mt-2 mb-6">Hear from us when something real ships.</p>
        <EmailCapture />
      </div>
    </div>
  );
}
