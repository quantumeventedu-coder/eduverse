import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-32 border-t border-ink/15 bg-ink text-sand-50">
      <div className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-5">
          <div className="col-span-2">
            <p className="font-display text-3xl">
              Aquin<span className="text-gold">Tutor</span>
              <span className="numplate text-sand-50/40">.ai</span>
            </p>
            <p className="font-serif mt-4 max-w-sm text-xl leading-snug text-sand-50/80">
              A virtual university for everyone the existing one left behind.
            </p>
            <p className="numplate mt-8 text-sand-50/40">
              AN INSTITUTION OF EDURANK·AI · ESTABLISHED MMXXVI
            </p>
          </div>

          <div>
            <p className="eyebrow text-sand-50/50">Academic</p>
            <ul className="mt-4 space-y-2">
              <li><Link href="/schools" className="hover:text-gold transition">Schools</Link></li>
              <li><Link href="/courses" className="hover:text-gold transition">Courses</Link></li>
              <li><Link href="/about" className="hover:text-gold transition">About</Link></li>
              <li><Link href="/roadmap" className="hover:text-gold transition">Roadmap</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-sand-50/50">Student</p>
            <ul className="mt-4 space-y-2">
              <li><Link href="/signup" className="hover:text-gold transition">Enrol</Link></li>
              <li><Link href="/login" className="hover:text-gold transition">Sign in</Link></li>
              <li><Link href="/dashboard" className="hover:text-gold transition">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-sand-50/50">Institution</p>
            <ul className="mt-4 space-y-2">
              <li><a href="https://edurankai.in" target="_blank" rel="noopener" className="hover:text-gold transition">EduRank·AI →</a></li>
              <li><Link href="/about#accreditation" className="hover:text-gold transition">Accreditation</Link></li>
              <li><Link href="/about#contact" className="hover:text-gold transition">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-t border-sand-50/15 pt-8 numplate text-sand-50/40">
          <span>© {new Date().getFullYear()} EduRank·AI Private Limited. All rights reserved.</span>
          <span>aquintutor.ai · imphal · global</span>
        </div>
      </div>
    </footer>
  );
}
