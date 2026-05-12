import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="relative z-20 border-b border-ink/15 bg-sand-50/80 backdrop-blur-sm">
      {/* Top strip — date and motto, like a paper of record */}
      <div className="border-b border-ink/10">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 numplate text-ink-500">
          <span>EST. MMXXVI · AN INSTITUTION OF EDURANK·AI</span>
          <span className="hidden md:inline">VOL. I · NO. 001 · A GLOBAL VIRTUAL UNIVERSITY</span>
          <span className="hidden md:inline">EN · GLOBAL</span>
        </div>
      </div>

      {/* Masthead */}
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-3xl font-medium tracking-tight">
            Aquin<span className="text-rust">Tutor</span>
          </span>
          <span className="numplate text-ink-400 group-hover:text-ink transition">.ai</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 eyebrow text-ink-500">
          <Link href="/schools" className="hover:text-ink transition">Schools</Link>
          <Link href="/courses" className="hover:text-ink transition">Courses</Link>
          <Link href="/about" className="hover:text-ink transition">About</Link>
          <Link href="/roadmap" className="hover:text-ink transition">Roadmap</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="eyebrow text-ink-500 hover:text-ink transition px-3 py-2"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="eyebrow bg-ink text-sand-50 hover:bg-ink-700 transition px-4 py-2.5 rounded-full"
          >
            Enrol
          </Link>
        </div>
      </div>
    </header>
  );
}
