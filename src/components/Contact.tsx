'use client'
import { motion } from 'framer-motion'
import { Mail, MapPin } from 'lucide-react'
import { profile } from '@/data/projects'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export default function Contact() {
  return (
    <section id="contact" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid border border-rose-100 bg-white shadow-[18px_18px_0_rgba(251,207,232,0.45)] lg:grid-cols-[0.95fr_1.05fr]"
        >
          <div className="border-b border-rose-100 bg-[#fff2f6] p-8 lg:border-b-0 lg:border-r lg:p-10">
            <p className="section-kicker">Contact</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-stone-950 md:text-5xl">
              Let&apos;s Connect
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-stone-600">
              Want to talk about analytics, BI or AI-powered reporting? 
              Send me an email or find me on LinkedIn.
            </p>
          </div>

          <div className="p-8 lg:p-10">
            <div className="grid gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 border border-rose-100 bg-stone-950 px-5 py-4 font-semibold text-white transition-colors hover:bg-rose-700"
              >
                <Mail size={18} />
                {profile.email}
              </a>
            </div>

            <div className="mt-8 flex gap-3">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.name} on LinkedIn`}
                className="border border-rose-100 bg-white p-3 text-stone-700 transition-colors hover:border-rose-300 hover:text-rose-700"
              >
                <LinkedInIcon size={24} />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.name} on GitHub`}
                className="border border-rose-100 bg-white p-3 text-stone-700 transition-colors hover:border-rose-300 hover:text-rose-700"
              >
                <GitHubIcon size={24} />
              </a>
            </div>

            <p className="mt-8 flex items-center gap-2 text-stone-500">
              <MapPin size={16} />
              {profile.location}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
