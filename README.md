# AquinTutor.ai — Virtual University, Phase 1

A full-scale virtual university by EduRank·AI, with personalised AI tutoring in every course. Built on Next.js 14, Supabase, and Claude.

---

## What is in this repository

This is the Phase 1 build of AquinTutor.ai. It includes:

- A complete public site: homepage, six schools, departments, course catalogue, course detail pages, about, public roadmap.
- A working database schema for a real virtual university — students, schools, departments, courses, modules, lessons, enrolments, assessments, questions, submissions, credentials, AI tutor conversations.
- Student authentication (Supabase Auth).
- A student dashboard showing enrolled courses.
- An AI tutor (per course) backed by Claude Sonnet 4.6, with the course-specific system prompt baked in.
- Email capture for prospects.
- Three fully-seeded flagship pilot courses: CS-101 (Foundations of Computer Science), MATH-201 (Calculus for the Sciences), PHIL-110 (Introduction to Ethics).

---

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) | Full-stack, SEO, scales to thousands of students |
| Styling | Tailwind CSS | Custom design tokens already defined |
| Auth + DB | Supabase | Postgres + auth + RLS in one |
| AI | Anthropic Claude (Sonnet 4.6) | Best reasoning for tutoring; streams responses |
| Hosting | Vercel | Free tier handles MVP load; plug in `aquintutor.ai` |
| Email (later) | Resend | Add when you need transactional email |
| Payments (later) | Stripe / Razorpay | Add when you turn on paid courses |

---

## Step-by-step deployment

### 1. Create your accounts (15 minutes)

- **GitHub** — to host the code: <https://github.com>
- **Supabase** — free tier, no credit card: <https://supabase.com>
- **Anthropic API** — for the AI tutor: <https://console.anthropic.com>
- **Vercel** — free tier, no credit card: <https://vercel.com>
- **Domain** (aquintutor.ai) — point it at Vercel later

### 2. Set up Supabase (10 minutes)

1. Create a new project on Supabase. Pick a region close to your users (Mumbai for India, or US East for global).
2. Once the project is ready, open **SQL Editor**.
3. Open `supabase/schema.sql` from this repo, copy the entire contents, paste it into the SQL Editor, and run it.
4. Open `supabase/seed.sql`, copy and run it. This creates your six schools, departments, and three published pilot courses.
5. Go to **Settings → API**. Copy these three values; you will need them next:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (keep secret)
6. Go to **Authentication → URL Configuration** and set the Site URL to `https://aquintutor.ai` (and add `http://localhost:3000` to redirect URLs while developing).

### 3. Get an Anthropic API key (2 minutes)

1. Go to <https://console.anthropic.com/settings/keys>.
2. Create a new API key. Copy it. Set spending limits in **Settings → Limits** so you do not accidentally rack up a bill while testing.

### 4. Run locally (5 minutes)

```bash
# unzip / clone this folder, then:
cd aquintutor
npm install
cp .env.example .env.local
# Open .env.local and paste the keys you copied above.
npm run dev
```

Visit <http://localhost:3000>. You should see the homepage with the six schools and three pilot courses pulled from your Supabase.

Try:

- Sign up at `/signup`
- Enrol in a course at `/courses/cs-101-foundations`
- Open the AI tutor from the dashboard

### 5. Push to GitHub (3 minutes)

```bash
git init
git add .
git commit -m "AquinTutor.ai — Phase 1 initial commit"
# Create a private repo on GitHub, then:
git remote add origin git@github.com:YOUR_USERNAME/aquintutor.git
git branch -M main
git push -u origin main
```

### 6. Deploy to Vercel (5 minutes)

1. Go to <https://vercel.com/new>, import your GitHub repository.
2. Vercel auto-detects Next.js. Before deploying, paste your `.env.local` values into **Environment Variables**.
3. Click **Deploy**. You will get a `*.vercel.app` URL in about a minute.

### 7. Point aquintutor.ai at Vercel (10 minutes)

1. In Vercel, open the project → **Settings → Domains** → add `aquintutor.ai` and `www.aquintutor.ai`.
2. At your domain registrar (wherever you bought the domain), set the DNS records Vercel shows you (usually an A record for the apex and a CNAME for www).
3. DNS propagation is usually a few minutes to a few hours.
4. Update Supabase **Auth → URL Configuration** to use the live domain.

You are live.

---

## What ships next (Phase 1 punch-list)

These are the next features to build, in priority order:

1. **Lesson player** — `/courses/[slug]/learn/[lessonId]` — render `content_md` with Markdown, mark lesson complete, navigate next/previous.
2. **Quiz player** — `/courses/[slug]/assess/[assessmentId]` — present questions, time the student, score MCQs automatically, send open answers to Claude for rubric grading.
3. **Certificates** — a `/credentials/[code]` public verification page; PDF generation for issued certificates.
4. **Admin panel** — `/admin` for faculty/staff to create courses, modules, lessons, and assessments without writing SQL.
5. **Google sign-in** — enable the Google provider in Supabase Auth (one toggle).
6. **Stripe / Razorpay** — payment processing for paid courses.
7. **Forgot password flow**.
8. **Email transactional** — Resend for enrolment confirmations, certificate issued, etc.

Everything is structured so each of these is additive — they slot into the existing database schema and routing without rewriting.

---

## Project layout

```
aquintutor/
├── app/                     # Next.js App Router pages
│   ├── page.tsx             # Homepage
│   ├── schools/             # School catalogue
│   ├── courses/             # Course catalogue + detail
│   ├── signup/, login/      # Auth pages
│   ├── dashboard/           # Logged-in student area
│   │   └── tutor/           # AI tutor chat per enrolment
│   ├── about/, roadmap/     # Institutional pages
│   ├── api/
│   │   └── tutor/route.ts   # Streaming Claude tutor endpoint
│   ├── layout.tsx           # Header + footer wrap everything
│   └── globals.css          # Design system + grain texture
├── components/
│   └── marketing/           # Reusable UI components
├── lib/
│   └── supabase/            # Supabase client (browser + server)
├── middleware.ts            # Refreshes Supabase auth cookies
├── supabase/
│   ├── schema.sql           # The complete university schema
│   └── seed.sql             # Six schools + three pilot courses
└── tailwind.config.ts       # Editorial-academic design tokens
```

---

## Design notes

The visual identity is deliberately **editorial-academic** — closer to a serious newspaper or university press than to a tech startup. The choices:

- **Cormorant Garamond** for long-form serif body text (course descriptions, philosophy).
- **Fraunces** for display headlines (academic, optical-sized).
- **Inter Tight** for UI labels.
- **JetBrains Mono** for "numplate" elements (course codes, section numbers, dates).
- A warm **sand / ink / gold** palette instead of the usual SaaS gradient.
- A subtle SVG grain overlay on every page.
- Generous negative space, large rules, italic light-weight subheads.

This signals to a visiting student: "this is a real institution, not a course app."

---

## Cost at launch

- Supabase free tier: $0 (handles up to 500 MB DB + 50k auth users + 1 GB storage).
- Vercel free tier: $0 (handles tens of thousands of page views).
- Domain: ~$30/yr.
- Anthropic Claude: pay per use. With Sonnet 4.6, a typical tutor turn costs $0.005–0.05. Set a spending limit in the console.

For your first hundred students, you can run this for under $50/month, most of which is the tutor API.

---

## Questions about this build

Open an issue on the repo or write to `hello@aquintutor.ai`.
