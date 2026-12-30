'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { experience } from '@/data/projects'

export default function Experience() {
  return (
    <section id="experience" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
          Where I have <span className="italic text-blue-600">worked</span>
        </h2>

        <ol className="relative mt-14 grid gap-10 before:absolute before:inset-y-0 before:left-5 before:w-0.5 before:-translate-x-1/2 before:bg-blue-300 md:before:left-7">
          {experience.map((job, index) => (
            <motion.li
              key={`${job.company}-${job.title}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 md:grid-cols-[3.5rem_minmax(0,1fr)] md:items-center md:gap-6"
            >
              <div
                aria-hidden="true"
                className="mt-8 grid size-10 place-items-center overflow-hidden rounded-xl border border-blue-100 bg-linear-to-br from-blue-600 to-indigo-600 text-xl font-bold text-white shadow-md md:mt-0 md:size-14 md:rounded-2xl md:text-2xl"
              >
                {job.logo ? <Image src={job.logo} alt="" width={56} height={56} className="size-full" /> : job.company[0]}
              </div>

              <div className="relative grid gap-4 rounded-2xl border border-blue-100 bg-white p-5 pt-9 shadow-lg shadow-blue-900/5 md:grid-cols-[0.55fr_1fr] md:gap-8 md:p-7 md:pt-9">
                <p
                  className={`absolute -top-4 left-5 rounded-full border px-4 py-1 text-sm font-semibold md:left-7 ${
                    index === 0
                      ? 'border-transparent bg-linear-to-r from-blue-600 to-indigo-600 text-white'
                      : 'border-blue-200 bg-white text-blue-700'
                  }`}
                >
                  {job.period.replace(' - ', ' to ')}
                </p>
                <div>
                  <h3 className="text-xl font-bold text-blue-950 md:text-2xl">{job.title}</h3>
                  <p className="mt-1 font-semibold text-blue-700">{job.company}</p>
                  <p className="mt-1 text-sm text-slate-500">{job.location}</p>
                  <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-1.5">
                    {job.tools.map((tool) => (
                      <li key={tool} className="rounded-lg border border-blue-100 bg-blue-50 px-2 py-0.5 text-xs text-slate-600">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-blue-600 md:self-center">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>
                      {highlight.split('**').map((part, i) =>
                        i % 2 ? <strong key={i} className="font-semibold text-blue-950">{part}</strong> : part
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
