'use client'
import { motion } from 'framer-motion'
import { skills } from '@/data/projects'
import { Code, Cloud, BarChart3, Boxes, Rocket, Sparkles } from 'lucide-react'

const skillCategories = [
  { name: 'Programming Languages', icon: Code, items: skills.languages },
  { name: 'BI & Visualization', icon: BarChart3, items: skills.visualization },
  { name: 'Building with now', icon: Rocket, items: skills.now, highlight: true },
  { name: 'Cloud & Databases', icon: Cloud, items: skills.cloud },
  { name: 'Libraries & Frameworks', icon: Boxes, items: skills.libraries },
  { name: 'AI & GenAI', icon: Sparkles, items: skills.ai },
]

export default function Skills() {
  return (
    <section id="skills" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
          Tools I <span className="italic text-blue-600">work with</span>
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(({ name, icon: Icon, items, highlight }, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`rounded-3xl border p-5 shadow-lg shadow-blue-900/10 ${
                highlight ? 'border-transparent bg-linear-to-br from-blue-950 to-blue-600' : 'border-blue-100 bg-white'
              }`}
            >
              <div
                className={`grid size-11 place-items-center rounded-xl ${
                  highlight ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-700'
                }`}
              >
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 className={`mt-3 text-xl font-bold ${highlight ? 'text-white' : 'text-blue-950'}`}>{name}</h3>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className={`rounded-lg px-2.5 py-1 text-sm font-medium ${
                      highlight ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-800'
                    }`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
