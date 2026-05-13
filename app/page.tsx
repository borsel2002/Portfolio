import Link from 'next/link'
import {
  Activity,
  Archive,
  ArrowRight,
  BookOpen,
  Briefcase,
  Code2,
  Globe2,
  Languages,
  LineChart,
  LockKeyhole,
  Sigma,
  TreePine,
} from 'lucide-react'

const identitySentence =
  'Başar Örsel is an endurance-driven student, developer, and aspiring mathematician documenting sport, work, thought, and self-improvement through data.'

const branches = [
  {
    name: 'Aegean Lion',
    label: 'Athlete system',
    href: '/aegean-lion',
    icon: Activity,
    accent: 'from-red-500 to-orange-400',
    description: 'Running, orienteering, strength, mobility, records, training load, and race preparation.',
  },
  {
    name: 'Profession',
    label: 'Work / CV',
    href: '/work',
    icon: Briefcase,
    accent: 'from-slate-700 to-slate-500',
    description: 'Education, experience, projects, services, CV, and professional contact.',
  },
  {
    name: 'Technical',
    label: 'Developer branch',
    href: '/technical',
    icon: Code2,
    accent: 'from-emerald-500 to-cyan-500',
    description: 'README-style projects, architecture notes, tools, devlogs, and GitHub credibility.',
  },
  {
    name: 'Academic',
    label: 'Mathematics',
    href: '/academic',
    icon: Sigma,
    accent: 'from-violet-500 to-indigo-500',
    description: 'Mathematics notes, courses, problems, essays, LaTeX, citations, and structured study.',
  },
  {
    name: 'Blog',
    label: 'Essays / reports',
    href: '/blog',
    icon: BookOpen,
    accent: 'from-amber-500 to-yellow-400',
    description: 'Training logs, race reports, technical writing, academic notes, systems, and personal essays.',
  },
  {
    name: 'Languages',
    label: 'Multilingual identity',
    href: '/languages',
    icon: Languages,
    accent: 'from-sky-500 to-blue-500',
    description: 'English, Turkish, and future language-specific bios, writing samples, and CV versions.',
  },
  {
    name: 'Archive',
    label: 'Database layer',
    href: '#archive-model',
    icon: Archive,
    accent: 'from-zinc-700 to-zinc-400',
    description: 'The long-term record: activities, files, projects, posts, wellness, plans, and imports.',
  },
  {
    name: 'Admin',
    label: 'Private system',
    href: '/admin',
    icon: LockKeyhole,
    accent: 'from-black to-zinc-600',
    description: 'Private command center for imports, privacy controls, content, training plans, and review queues.',
  },
]

const liveModules = [
  { label: 'Current training block', value: '50 km ultra preparation', detail: 'Endurance base, durability, long-run progression' },
  { label: 'Latest activity', value: 'Intervals.icu-ready import layer', detail: 'Public Strava-like metrics, private raw streams' },
  { label: 'Latest project', value: 'Personal OS architecture', detail: 'Supabase-backed brand, archive, and admin system' },
  { label: 'Academic focus', value: 'Mathematics foundation', detail: 'Notes, problems, proofs, and LaTeX-capable writing' },
  { label: 'Personal focus', value: 'Disciplined documentation', detail: 'Sport, code, study, language, and reflection as a system' },
]

const operatingPrinciples = [
  'The homepage is the root, not a dashboard.',
  'Every branch earns its own interface language.',
  'Public data is elegant; private data is operational.',
  'Intervals.icu anchors endurance data before local modeling.',
  'Records, predictions, goals, and detected bests stay separate.',
]

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f4ef] text-zinc-950">
      <section className="relative min-h-screen border-b border-black/10 bg-[radial-gradient(circle_at_top_left,_rgba(0,128,160,0.20),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(210,0,28,0.18),_transparent_30%),linear-gradient(135deg,_#fffaf2_0%,_#f3f6f7_52%,_#ece7df_100%)]">
        <div className="absolute inset-x-0 top-0 z-10 border-b border-black/10 bg-white/60 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950 text-white">
                <TreePine className="h-4 w-4" />
              </span>
              Başar Örsel
            </Link>
            <div className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex">
              <Link className="hover:text-zinc-950" href="/aegean-lion">Aegean Lion</Link>
              <Link className="hover:text-zinc-950" href="/work">Work</Link>
              <Link className="hover:text-zinc-950" href="/technical">Technical</Link>
              <Link className="hover:text-zinc-950" href="/academic">Academic</Link>
              <Link className="hover:text-zinc-950" href="/blog">Blog</Link>
            </div>
          </nav>
        </div>

        <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pb-16 pt-32 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur">
              <Globe2 className="h-4 w-4 text-sky-700" />
              Personal operating system · public brand layer
            </div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500">Who is Başar Örsel?</p>
            <h1 className="max-w-5xl text-5xl font-black leading-[0.92] tracking-[-0.07em] text-zinc-950 sm:text-7xl lg:text-8xl">
              Root identity, branching into sport, code, work, mathematics, and language.
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-8 text-zinc-700 md:text-2xl md:leading-9">
              {identitySentence}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#branches"
                className="group inline-flex items-center justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-zinc-800"
              >
                Explore the branches
                <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/aegean-lion"
                className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white/70 px-6 py-3 text-sm font-bold text-zinc-950 backdrop-blur transition hover:bg-white"
              >
                Enter Aegean Lion
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-10 h-40 w-40 rounded-full bg-sky-400/25 blur-3xl" />
            <div className="absolute -right-10 bottom-10 h-44 w-44 rounded-full bg-red-500/20 blur-3xl" />
            <div className="relative rounded-[2rem] border border-black/10 bg-zinc-950 p-5 text-white shadow-2xl">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Root status</p>
                  <h2 className="mt-2 text-2xl font-bold">System dashboard</h2>
                </div>
                <LineChart className="h-8 w-8 text-sky-300" />
              </div>
              <div className="space-y-3">
                {liveModules.map((module) => (
                  <div key={module.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">{module.label}</p>
                    <p className="mt-2 text-lg font-bold text-white">{module.value}</p>
                    <p className="mt-1 text-sm leading-6 text-zinc-400">{module.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="branches" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-800">Tree navigation</p>
          <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-zinc-950 md:text-6xl">The site branches outward from one root.</h2>
          <p className="mt-5 text-lg leading-8 text-zinc-600">
            The public entrance stays elegant and intuitive. Deeper branches become more specialized: athlete pages become dense, technical pages become GitHub-like, academic pages become quiet and LaTeX-ready, and admin stays private.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {branches.map((branch) => {
            const Icon = branch.icon
            return (
              <Link
                key={branch.name}
                href={branch.href}
                className="group rounded-[1.75rem] border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${branch.accent} text-white shadow-lg`}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">{branch.label}</p>
                <h3 className="mt-2 flex items-center justify-between text-2xl font-black tracking-tight">
                  {branch.name}
                  <ArrowRight className="h-5 w-5 text-zinc-300 transition group-hover:translate-x-1 group-hover:text-zinc-950" />
                </h3>
                <p className="mt-4 text-sm leading-6 text-zinc-600">{branch.description}</p>
              </Link>
            )
          })}
        </div>
      </section>

      <section id="archive-model" className="border-y border-black/10 bg-zinc-950 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Data spine</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] md:text-6xl">Public brand above a private operating layer.</h2>
            <p className="mt-6 text-lg leading-8 text-zinc-300">
              Apple Health and devices feed Intervals.icu first. This site imports from Intervals.icu, stores original files and normalized metrics, then renders a privacy-safe public archive while preserving the deeper lab for admin-only analysis.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {operatingPrinciples.map((principle, index) => (
              <div key={principle} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm font-black text-sky-300">0{index + 1}</p>
                <p className="mt-4 text-lg font-semibold leading-7">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
