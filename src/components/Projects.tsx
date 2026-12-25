'use client'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projects } from '@/data/projects'

export default function Projects() {
  return (
    <section id="projects" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-14 grid gap-4 md:grid-cols-[0.7fr_1fr]"
        >
          <div>
            <p className="section-kicker">Projects</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-stone-950 md:text-5xl">
              Selected analytical builds.
            </h2>
          </div>
          <p className="max-w-2xl self-end text-lg leading-8 text-stone-600">
            A selection of data science and analytics projects showcasing my work 
            in SQL, Python, machine learning, and data visualization.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
