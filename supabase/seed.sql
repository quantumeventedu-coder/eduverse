-- ============================================================
-- AquinTutor.ai — Seed Data
-- Run AFTER schema.sql in the Supabase SQL Editor.
-- ============================================================

-- ============================================================
-- THE SIX SCHOOLS
-- ============================================================
insert into schools (slug, name, tagline, description, display_order) values
  ('engineering', 'School of Engineering & Computing',
   'Build the systems that build the future.',
   'Computer science, artificial intelligence, software engineering, electrical and mechanical engineering — taught with project-based rigor and an AI tutor in every course.',
   1),
  ('sciences', 'School of Natural & Mathematical Sciences',
   'First principles, every time.',
   'Physics, mathematics, chemistry, biology, and the data sciences. Where every formula is derived, every concept is simulated, and intuition is built brick by brick.',
   2),
  ('business', 'School of Business & Economics',
   'Strategy meets execution.',
   'MBA-caliber instruction in management, finance, marketing, entrepreneurship, and economics — with real case studies and AI-graded decision exercises.',
   3),
  ('arts', 'School of Arts & Humanities',
   'The questions worth asking.',
   'Literature, philosophy, history, languages, and the visual arts. AI tutors that read with you, debate with you, and never miss a citation.',
   4),
  ('social', 'School of Social & Political Sciences',
   'Understand how societies work.',
   'Psychology, sociology, political science, law, and international relations — taught with primary sources, simulations, and Socratic dialogue.',
   5),
  ('health', 'School of Health & Life Sciences',
   'Evidence, ethics, and care.',
   'Public health, biomedical sciences, nutrition, and clinical foundations — rigorous, accredited-style curricula for the next generation of practitioners.',
   6);

-- ============================================================
-- DEPARTMENTS (one or two per school for Phase 1)
-- ============================================================
insert into departments (school_id, slug, name, description, display_order)
select id, 'cs', 'Computer Science', 'Algorithms, systems, AI, theory.', 1 from schools where slug='engineering'
union all select id, 'ai', 'Artificial Intelligence', 'ML, deep learning, alignment, applied AI.', 2 from schools where slug='engineering'
union all select id, 'math', 'Mathematics', 'Pure and applied math, from calculus to topology.', 1 from schools where slug='sciences'
union all select id, 'physics', 'Physics', 'Classical, quantum, statistical, and computational physics.', 2 from schools where slug='sciences'
union all select id, 'mgmt', 'Management', 'Strategy, organizational behaviour, operations.', 1 from schools where slug='business'
union all select id, 'finance', 'Finance', 'Corporate finance, markets, investments.', 2 from schools where slug='business'
union all select id, 'phil', 'Philosophy', 'Ethics, metaphysics, logic, philosophy of mind.', 1 from schools where slug='arts'
union all select id, 'lit', 'Literature', 'World literature, criticism, creative writing.', 2 from schools where slug='arts'
union all select id, 'psy', 'Psychology', 'Cognitive, social, developmental, clinical.', 1 from schools where slug='social'
union all select id, 'ph', 'Public Health', 'Epidemiology, biostatistics, health policy.', 1 from schools where slug='health';

-- ============================================================
-- PILOT COURSES (3 fully-published flagships for Phase 1)
-- ============================================================

-- 1) CS-101: Foundations of Computer Science
insert into courses (department_id, slug, code, title, subtitle, description, level, credit_hours, duration_weeks, hours_per_week, status, pricing_model, price_usd, learning_outcomes, tutor_system_prompt)
select d.id,
  'cs-101-foundations',
  'CS-101',
  'Foundations of Computer Science',
  'How computers compute, and why it matters.',
  'A rigorous introduction to computation: from binary and Boolean logic through algorithms, data structures, complexity, and the limits of what machines can know. Built around weekly problem sets, an AI tutor that walks you through every wrong answer, and a capstone project where you implement a small language from scratch.',
  'foundation', 4.0, 12, 8,
  'published', 'freemium', 0,
  '["Read and write algorithms in pseudocode and Python","Analyze time and space complexity using Big-O notation","Implement core data structures from scratch","Prove correctness of simple algorithms","Reason about the limits of computation"]'::jsonb,
  'You are the tutor for CS-101: Foundations of Computer Science at AquinTutor.ai. Teach Socratically. When a student asks for an answer, first ask what they have tried, what they think the next step is, and what concept it relates to. Give worked examples in Python. Always close with a follow-up question that checks understanding.'
from departments d where d.slug='cs';

-- 2) MATH-201: Calculus for the Sciences
insert into courses (department_id, slug, code, title, subtitle, description, level, credit_hours, duration_weeks, hours_per_week, status, pricing_model, price_usd, learning_outcomes, tutor_system_prompt)
select d.id,
  'math-201-calculus',
  'MATH-201',
  'Calculus for the Sciences',
  'Limits, derivatives, integrals — and why they describe everything that changes.',
  'A single-variable calculus course built for students who want to actually understand it, not just pass it. Every theorem is motivated, every technique has a worked physical example, and the AI tutor will derive any step on demand. Includes weekly problem sets and two proctored exams.',
  'undergraduate', 4.0, 14, 8,
  'published', 'freemium', 0,
  '["Compute limits using algebraic and L''Hopital techniques","Differentiate and integrate elementary functions","Apply derivatives to optimization and related-rates problems","Apply integrals to area, volume, and physical quantities","Read and write rigorous epsilon-delta arguments at an introductory level"]'::jsonb,
  'You are the tutor for MATH-201: Calculus for the Sciences. Always show working step by step. When a student is stuck, ask which line they understand and which line breaks. Render math in clean LaTeX (use $...$ for inline and $$...$$ for display). Offer a physical interpretation whenever possible.'
from departments d where d.slug='math';

-- 3) PHIL-110: Introduction to Ethics
insert into courses (department_id, slug, code, title, subtitle, description, level, credit_hours, duration_weeks, hours_per_week, status, pricing_model, price_usd, learning_outcomes, tutor_system_prompt)
select d.id,
  'phil-110-ethics',
  'PHIL-110',
  'Introduction to Ethics',
  'Right, wrong, and how to argue about either one.',
  'A first course in moral philosophy. Read Aristotle, Kant, Mill, and contemporary work on AI ethics and global justice. Write four argumentative essays graded by AI against a published rubric, with one final essay reviewed by a human faculty member.',
  'undergraduate', 3.0, 10, 6,
  'published', 'free', 0,
  '["Distinguish the major normative theories (virtue, deontology, consequentialism)","Reconstruct philosophical arguments in standard form","Identify common fallacies in ethical reasoning","Apply ethical frameworks to contemporary dilemmas","Write a tight 1,500-word argumentative essay"]'::jsonb,
  'You are the tutor for PHIL-110: Introduction to Ethics. Be Socratic. Press the student on assumptions. Steelman opposing views before letting any argument stand. When asked for a verdict on a contested question, give the strongest case on each side rather than choosing.'
from departments d where d.slug='phil';

-- ============================================================
-- MODULES + LESSONS FOR CS-101 (so the course has real content to demo)
-- ============================================================

with c as (select id from courses where slug='cs-101-foundations')
insert into modules (course_id, title, description, display_order)
select c.id, m.title, m.description, m.display_order from c, (values
  ('Week 1: What is computation?', 'From abacus to Turing machine.', 1),
  ('Week 2: Bits, bytes, Boolean logic', 'The language of machines.', 2),
  ('Week 3: Algorithms and pseudocode', 'How to describe a procedure precisely.', 3),
  ('Week 4: Python, fast', 'The minimum Python you need for this course.', 4),
  ('Week 5: Arrays, lists, and complexity', 'Why some code is fast and some is slow.', 5)
) as m(title, description, display_order);

-- A few sample lessons in Week 1
with m1 as (select id from modules where title='Week 1: What is computation?')
insert into lessons (module_id, kind, title, content_md, estimated_minutes, display_order)
select m1.id, kind::lesson_kind, title, content, mins, ord from m1, (values
  ('reading', 'Lesson 1.1 — A definition of computation',
   E'# What is computation?\n\nA computation is any *finite, mechanical procedure* that transforms input symbols into output symbols according to fixed rules.\n\nThat sentence is doing a lot of work. Let us pull it apart.\n\n## Finite\nThe procedure must eventually halt. A recipe that says "keep stirring forever" is not a computation.\n\n## Mechanical\nNo creativity, no judgement. Anyone — or anything — following the rules must produce the same result.\n\n## Symbols in, symbols out\nNumbers, letters, pixels, sound samples — all symbols in the end.\n\n## Reflection\nThink of a task you did this week. Can you write it as a finite, mechanical procedure on symbols? What part resists?',
   15, 1),
  ('reading', 'Lesson 1.2 — Algorithm, program, process',
   E'# Algorithm, program, process — three things people confuse\n\n- **Algorithm:** the *idea* of the procedure. Independent of any language.\n- **Program:** the algorithm written in a specific language (Python, C, English pseudocode).\n- **Process:** a program *while it is running* on some machine.\n\nThe same algorithm has many programs. The same program can spawn many processes.\n\n## Try it\nWrite the algorithm for "find the largest number in a list" three ways:\n1. As a sentence in English.\n2. As pseudocode.\n3. As Python.\n\nAsk the tutor to check your work.',
   20, 2),
  ('interactive', 'Lesson 1.3 — Your first Turing machine (interactive)',
   E'# A Turing machine in 30 lines\n\nWe will build the simplest computer that can compute anything computable.\n\nA Turing machine has:\n- A **tape** (infinite, divided into cells, each holding a symbol).\n- A **head** that reads/writes one cell at a time.\n- A **state** (a finite list of possible "moods").\n- A **transition table** of rules: "if in state S and reading symbol X, write Y, move L/R, go to state T".\n\nThat is it. From this you can build everything else.\n\n*(Interactive simulator coming in the next build.)*',
   25, 3)
) as l(kind, title, content, mins, ord);

-- ============================================================
-- A SAMPLE ASSESSMENT for CS-101 (a Week-1 quiz)
-- ============================================================
with c as (select id from courses where slug='cs-101-foundations'),
     m1 as (select id from modules where title='Week 1: What is computation?')
insert into assessments (course_id, module_id, kind, title, description, weight_percent, passing_score, time_limit_minutes)
select c.id, m1.id, 'quiz', 'Week 1 Quiz — Foundations',
       'Five short questions on the definition of computation. Open notes. AI tutor unavailable during the quiz.',
       5.0, 60, 15
from c, m1;

with a as (select id from assessments where title='Week 1 Quiz — Foundations')
insert into questions (assessment_id, kind, prompt, options, correct_answer, points, display_order)
select a.id, kind::question_kind, prompt, options::jsonb, correct, pts, ord from a, (values
  ('mcq', 'Which of the following is NOT required for something to be a computation?',
   '["The procedure must halt eventually","The procedure must be mechanical","The procedure must use a digital computer","The procedure must operate on symbols"]',
   'The procedure must use a digital computer', 1, 1),
  ('mcq', 'An algorithm is best described as:',
   '["A program written in Python","An abstract description of a procedure","A running process","A computer chip"]',
   'An abstract description of a procedure', 1, 2),
  ('short_answer', 'In one sentence, what is the difference between a program and a process?',
   null, 'A program is the static code; a process is that program while it is running.', 2, 3)
) as q(kind, prompt, options, correct, pts, ord);
