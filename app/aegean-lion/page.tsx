import Link from 'next/link'
import { Activity, ArrowLeft, Dumbbell, Footprints, Map, Shield, Timer, TrendingUp } from 'lucide-react'

const metrics = [
  { label: 'Training load', value: 'CTL / ATL / TSB', detail: 'Import Intervals.icu first, calculate locally later.' },
  { label: 'Privacy default', value: '800 m bubble', detail: 'Exact start and end points remain private.' },
  { label: 'Public layer', value: 'Strava-like', detail: 'Distance, duration, pace, elevation, and optional average HR.' },
  { label: 'Private lab', value: 'Raw streams', detail: 'GPS, HR, cadence, power, wellness, RPE, files, and logs.' },
]

const sports = [
  { name: 'Running', icon: Footprints, detail: 'PBs, detected bests, race predictions, weekly volume, and long-run progression.' },
  { name: 'Orienteering', icon: Map, detail: 'Private-by-default routes, technical notes, route-choice review, and control analysis.' },
  { name: 'Strength', icon: Dumbbell, detail: 'Exercise history, load, frequency, rehab compliance, and durability work.' },
  { name: 'Mobility', icon: Activity, detail: 'Flexibility tests, pain flags, consistency, and movement-quality notes.' },
]

export default function AegeanLionPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="relative overflow-hidden px-6 py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(220,38,38,0.34),_transparent_32%),linear-gradient(135deg,_#09090b_0%,_#18181b_55%,_#050505_100%)]" />
        <div className="relative mx-auto max-w-7xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Root
          </Link>
          <div className="grid min-h-[72vh] items-center gap-12 py-20 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.35em] text-red-400">Aegean Lion / Athlete</p>
              <h1 className="mt-6 max-w-4xl text-6xl font-black leading-[0.9] tracking-[-0.07em] md:text-8xl">
                Premium athlete story, endurance data density.
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-8 text-zinc-300">
                The athlete branch combines full-screen brand storytelling with a dense private training system: running, orienteering, strength, mobility, records, predictions, privacy-safe maps, and Intervals.icu-driven load data.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-5 shadow-2xl backdrop-blur">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">v0.1 spine</p>
                  <h2 className="mt-2 text-2xl font-black">Athlete dashboard</h2>
                </div>
                <TrendingUp className="h-8 w-8 text-red-400" />
              </div>
              <div className="grid gap-3">
                {metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-zinc-500">{metric.label}</p>
                    <p className="mt-2 text-xl font-black">{metric.value}</p>
                    <p className="mt-1 text-sm leading-6 text-zinc-400">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {sports.map((sport) => {
            const Icon = sport.icon
            return (
              <article key={sport.name} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
                <Icon className="h-8 w-8 text-red-400" />
                <h2 className="mt-8 text-2xl font-black">{sport.name}</h2>
                <p className="mt-4 text-sm leading-6 text-zinc-400">{sport.detail}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <Shield className="h-8 w-8 text-red-400" />
            <h2 className="mt-6 text-2xl font-black">Privacy model</h2>
            <p className="mt-4 text-zinc-400">Public activities use clipped routes and configurable private zones. Orienteering maps and routes stay private by default.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <Timer className="h-8 w-8 text-red-400" />
            <h2 className="mt-6 text-2xl font-black">Records model</h2>
            <p className="mt-4 text-zinc-400">Official PBs, detected PBs, training bests, predictions, and goals remain separate to avoid fake achievements.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <Activity className="h-8 w-8 text-red-400" />
            <h2 className="mt-6 text-2xl font-black">Importer flow</h2>
            <p className="mt-4 text-zinc-400">Apple Health and devices push to Intervals.icu, then this site imports summaries, calculated load, and original files.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
