import Link from 'next/link'
import { ArrowLeft, BookOpen, Tags } from 'lucide-react'

const categories = ['Training', 'Race reports', 'Technical', 'Academic', 'Personal', 'Gear', 'Nutrition', 'Systems']

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-amber-50 text-zinc-950">
      <section className="mx-auto max-w-6xl px-6 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-zinc-950"><ArrowLeft className="h-4 w-4" /> Root</Link>
        <div className="py-20">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-700">Blog / Essays</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">Personal writing, structured like a system.</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-700">The blog is not one messy bucket. Posts carry language, category, tags, visibility, related activities or projects, and optional charts or LaTeX.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{categories.map((category) => <div key={category} className="rounded-2xl border border-amber-200 bg-white p-5"><Tags className="h-5 w-5 text-amber-700" /><p className="mt-6 font-black">{category}</p></div>)}</div>
        <div className="mt-8 rounded-[1.75rem] border border-amber-200 bg-white p-6"><BookOpen className="h-7 w-7 text-amber-700" /><h2 className="mt-6 text-2xl font-black">Post contract</h2><p className="mt-3 leading-7 text-zinc-700">Language, category, tags, draft/published state, visibility, related activities/projects, and optional mathematical or data visualization blocks.</p></div>
      </section>
    </main>
  )
}
