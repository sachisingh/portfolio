'use client'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile } from '@/data/projects'

export default function Hero() {
  return (
    <section className="paper-grid relative overflow-hidden border-b border-rose-100 px-5 pt-32 pb-20 md:min-h-screen md:pt-40">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-kicker mb-5">Data portfolio</p>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] text-stone-950 md:text-7xl">
            {profile.name}
          </h1>
          <h2 className="mt-5 text-2xl font-semibold text-rose-700 md:text-4xl">
            {profile.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
            {profile.summary}
          </p>

          <div className="mt-8 grid max-w-xl grid-cols-3 border border-rose-100 bg-white/85 shadow-sm">
            {profile.stats.map(({ value, label }) => (
              <div key={label} className="border-r border-rose-100 p-4 last:border-r-0">
                <p className="text-2xl font-bold text-stone-950">{value}</p>
                <p className="mt-1 text-xs font-semibold uppercase text-stone-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative border border-rose-100 bg-white p-4 shadow-[18px_18px_0_rgba(251,207,232,0.45)] md:p-6"
        >
          <div className="grid gap-4 md:grid-cols-[1fr_0.86fr]">
            <div className="border border-rose-100 bg-[#fff2f6] p-6">
              <p className="text-sm font-semibold uppercase text-rose-700">Current focus</p>
              <p className="mt-4 text-3xl font-bold leading-tight text-stone-950">
                Turning messy data into dashboards, insights, and decisions.
              </p>
              <div className="mt-8 space-y-3 text-sm text-stone-600">
                <p className="border-l-2 border-rose-300 pl-4">AI-powered, self-serve analytics</p>
                <p className="border-l-2 border-rose-300 pl-4">Snowflake optimization and Tableau governance</p>
                <p className="border-l-2 border-rose-300 pl-4">Experimentation, retention, and revenue growth</p>
              </div>
            </div>

            <div className="border border-rose-100 bg-white p-5">
              <div className="mb-5 flex items-center justify-between border-b border-rose-100 pb-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-stone-500">Signal board</span>
                <span className="h-2 w-12 bg-rose-200" />
              </div>
              <div className="space-y-4">
                {[72, 48, 86, 62].map((height, index) => (
                  <div key={height} className="grid grid-cols-[2rem_1fr] items-center gap-3">
                    <span className="text-xs font-semibold text-stone-400">0{index + 1}</span>
                    <span className="block h-3 bg-rose-100">
                      <span className="block h-3 bg-rose-500/70" style={{ width: `${height}%` }} />
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {['SQL', 'BI', 'AI'].map((label) => (
                  <span key={label} className="border border-rose-100 bg-rose-50 px-2 py-3 text-center text-xs font-bold text-rose-700">
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 bg-stone-950 px-5 py-3 font-semibold text-white transition-colors hover:bg-rose-700"
            >
              Work
              <ArrowDown size={18} />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="flex items-center justify-center gap-2 border border-rose-200 bg-white px-5 py-3 font-semibold text-stone-800 transition-colors hover:border-rose-400 hover:text-rose-700"
            >
              <Download size={18} />
              Resume
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center justify-center gap-2 border border-rose-200 bg-white px-5 py-3 font-semibold text-stone-800 transition-colors hover:border-rose-400 hover:text-rose-700"
            >
              <Mail size={18} />
              Contact
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-rose-400 md:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  )
}
