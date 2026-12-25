'use client'
import { motion } from 'framer-motion'
import { experience } from '@/data/projects'
import { MapPin, Calendar } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-14 grid gap-4 md:grid-cols-[0.65fr_1fr]"
        >
          <div>
            <p className="section-kicker">Experience</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-stone-950 md:text-5xl">
              Work shaped around measurable outcomes.
            </h2>
          </div>
          <p className="max-w-2xl self-end text-lg leading-8 text-stone-600">
            From client consulting to business intelligence for a competitive mobile gaming platform.
          </p>
        </motion.div>

        <div className="grid gap-4">
          {experience.map((job, index) => (
            <motion.div
              key={`${job.company}-${job.title}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="grid border border-rose-100 bg-white shadow-sm md:grid-cols-[11rem_1fr]"
            >
              <div className="border-b border-rose-100 bg-[#fff2f6] p-6 md:border-b-0 md:border-r">
                <p className="text-4xl font-bold text-rose-300">0{index + 1}</p>
              </div>
              <div className="p-6 md:p-8">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-bold text-stone-950">{job.title}</h3>
                    <p className="mt-1 font-semibold text-rose-700">{job.company}</p>
                  </div>
                </div>

                <div className="mb-5 flex flex-wrap gap-3 text-sm text-stone-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {job.period}
                  </span>
                </div>

                <ul className="grid gap-2 md:grid-cols-2">
                  {job.highlights.map((highlight, i) => (
                    <li key={i} className="border-l-2 border-rose-200 bg-rose-50/45 p-4 text-sm leading-6 text-stone-600">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
