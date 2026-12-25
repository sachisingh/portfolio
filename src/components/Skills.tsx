'use client'
import { motion } from 'framer-motion'
import { skills } from '@/data/projects'
import { Code, Cloud, BarChart3, Sparkles, Wrench } from 'lucide-react'

const skillCategories = [
  { name: 'Programming Languages', icon: Code, items: skills.languages },
  { name: 'Libraries & Frameworks', icon: Wrench, items: skills.libraries },
  { name: 'BI & Visualization', icon: BarChart3, items: skills.visualization },
  { name: 'Cloud & Databases', icon: Cloud, items: skills.cloud },
  { name: 'AI & GenAI', icon: Sparkles, items: skills.ai },
]

export default function Skills() {
  return (
    <section id="skills" className="paper-grid px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-14 grid gap-4 md:grid-cols-[0.7fr_1fr]"
        >
          <div>
            <p className="section-kicker">Skills</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-stone-950 md:text-5xl">
              A compact technical stack.
            </h2>
          </div>
          <p className="max-w-2xl self-end text-lg leading-8 text-stone-600">
            Technologies and tools I work with to build data-driven solutions.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="border border-rose-100 bg-white p-6 shadow-sm md:last:odd:col-span-2"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="border border-rose-100 bg-rose-50 p-2">
                  <category.icon className="text-rose-600" size={20} />
                </div>
                <h3 className="text-lg font-bold text-stone-950">{category.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="border border-rose-100 bg-[#fff9fb] px-3 py-1.5 text-sm text-stone-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
