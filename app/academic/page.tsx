import Link from 'next/link'
import { ArrowLeft, BookMarked, FileText, Search, Sigma } from 'lucide-react'

export default function AcademicPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-zinc-950">
      <section className="mx-auto max-w-5xl px-6 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-zinc-950"><ArrowLeft className="h-4 w-4" /> Root</Link>
        <div className="py-20">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-700">Academic / Mathematics</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">A quiet branch for mathematics, notes, courses, and problems.</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">This branch should be journal-like: readable typography, Markdown/MDX, LaTeX, citations, tags, topic organization, and search.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[{ icon: Sigma, title: 'LaTeX-ready notes' }, { icon: BookMarked, title: 'Courses and topics' }, { icon: Search, title: 'Searchable archive' }].map(({ icon: Icon, title }) => <article key={title} className="rounded-[1.5rem] border border-zinc-200 bg-white p-6"><Icon className="h-7 w-7 text-indigo-700" /><h2 className="mt-8 text-xl font-black">{title}</h2><p className="mt-3 text-sm leading-6 text-zinc-600">Structured academic writing without athlete-dashboard noise.</p></article>)}
        </div>
        <div className="mt-8 rounded-[1.5rem] border border-zinc-200 bg-white p-6"><FileText className="h-6 w-6 text-indigo-700" /><p className="mt-4 text-lg leading-8 text-zinc-700">Example notation support target: <span className="font-semibold">f: X → Y</span>, proofs, definitions, code blocks, references, and tagged problem sets.</p></div>
      </section>
    </main>
  )
}
