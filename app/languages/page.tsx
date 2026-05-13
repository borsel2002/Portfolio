import Link from 'next/link'
import { ArrowLeft, Languages } from 'lucide-react'

const languages = [
  { code: 'EN', name: 'English', detail: 'Default language recommendation for launch and public professional reach.' },
  { code: 'TR', name: 'Turkish', detail: 'Native/local identity layer with biography, writing samples, and CV variant.' },
  { code: 'DE', name: 'German', detail: 'Future meaningful branch if writing samples and CV support are included.' },
]

export default function LanguagesPage() {
  return (
    <main className="min-h-screen bg-sky-50 text-zinc-950">
      <section className="mx-auto max-w-6xl px-6 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-zinc-950"><ArrowLeft className="h-4 w-4" /> Root</Link>
        <div className="py-20">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-800">Languages</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">A language branch for multilingual identity and writing.</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-700">Each language can have its own bio, proficiency level, writing samples, posts, CV download, and reading/speaking/writing notes.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">{languages.map((language) => <article key={language.code} className="rounded-[1.75rem] border border-sky-200 bg-white p-6"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-800 text-sm font-black text-white">{language.code}</div><h2 className="mt-8 text-2xl font-black">{language.name}</h2><p className="mt-3 leading-7 text-zinc-600">{language.detail}</p></article>)}</div>
        <div className="mt-8 rounded-[1.75rem] border border-sky-200 bg-white p-6"><Languages className="h-7 w-7 text-sky-800" /><p className="mt-5 leading-7 text-zinc-700">Launch recommendation: English default, Turkish secondary, German when enough content exists to make the branch meaningful.</p></div>
      </section>
    </main>
  )
}
