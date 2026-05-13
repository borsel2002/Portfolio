import Link from 'next/link'
import { ArrowLeft, Code2, FileCode2, GitBranch, Github, ServerCog } from 'lucide-react'

const sections = ['README-style overview', 'Tech stack', 'Screenshots and demos', 'Architecture notes', 'Timeline and lessons', 'Status and GitHub links']

export default function TechnicalPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-white">
      <section className="mx-auto max-w-6xl px-6 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white"><ArrowLeft className="h-4 w-4" /> Root</Link>
        <div className="py-20">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-400">Technical / Developer</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">GitHub-style credibility with an engineering notebook feel.</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">Projects should read like serious technical artifacts: what was built, why it exists, how it works, what tradeoffs were made, and what was learned.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[Github, ServerCog, FileCode2].map((Icon, index) => <div key={index} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><Icon className="h-7 w-7 text-emerald-400" /><p className="mt-6 text-lg font-bold">{sections[index]}</p></div>)}
        </div>
        <div className="mt-6 rounded-[1.75rem] border border-white/10 bg-black/25 p-6">
          <div className="mb-4 flex items-center gap-3"><GitBranch className="h-5 w-5 text-emerald-400" /><h2 className="text-xl font-black">Project page contract</h2></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{sections.map((item) => <div key={item} className="rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-zinc-300"><Code2 className="mr-2 inline h-4 w-4 text-emerald-400" />{item}</div>)}</div>
        </div>
      </section>
    </main>
  )
}
