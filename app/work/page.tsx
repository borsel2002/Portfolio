import Link from 'next/link'
import { ArrowLeft, Briefcase, FileText, GraduationCap, Mail, Wrench } from 'lucide-react'

const blocks = [
  { title: 'Education', icon: GraduationCap, body: 'Academic background, current studies, certificates, and relevant coursework.' },
  { title: 'Projects', icon: Wrench, body: 'Selected professional and client-facing projects with outcomes and technical stack.' },
  { title: 'CV', icon: FileText, body: 'Downloadable CV versions and structured entries managed from the admin panel.' },
  { title: 'Contact', icon: Mail, body: 'Clear professional contact surface without mixing in the athlete dashboard.' },
]

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <section className="mx-auto max-w-6xl px-6 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-zinc-950"><ArrowLeft className="h-4 w-4" /> Root</Link>
        <div className="py-20">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-zinc-500">Profession / Work</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">A clean professional layer for CV, projects, and contact.</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">This branch is intentionally calmer and more direct than the athlete brand: education, skills, experience, services, case studies, downloadable CV, and contact.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {blocks.map((block) => {
            const Icon = block.icon
            return <article key={block.title} className="rounded-[1.75rem] border border-zinc-200 bg-zinc-50 p-6"><Icon className="h-7 w-7 text-zinc-700" /><h2 className="mt-8 text-2xl font-black">{block.title}</h2><p className="mt-3 leading-7 text-zinc-600">{block.body}</p></article>
          })}
        </div>
      </section>
    </main>
  )
}
