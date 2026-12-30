'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Eye, Mail } from 'lucide-react'
import { profile } from '@/data/projects'
import AskPanel from './AskPanel'

const heroAction =
  'flex grow items-center border-white/30 justify-center gap-2 whitespace-nowrap px-3 py-3 text-sm font-semibold text-white sm:px-4 sm:text-base xl:px-5 transition-colors hover:bg-blue-950/30 focus-visible:-outline-offset-4 focus-visible:outline-white'

export default function Hero() {
  return (
    <section className="relative px-5 pt-24 pb-14 lg:flex lg:min-h-svh lg:items-center lg:pb-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 lg:gap-6">
            <Image
              src={profile.photoUrl}
              alt={`Portrait of ${profile.name}`}
              width={144}
              height={180}
              preload
              className="w-24 shrink-0 rounded-2xl border border-blue-300 shadow-lg shadow-blue-900/20 lg:w-36"
            />
            <div>
              <h1 className="text-4xl font-bold leading-[1.05] text-blue-950 lg:text-6xl">
                <span className="mb-1 block text-lg font-medium text-slate-600 lg:text-xl">Hi, my name is</span>{' '}
                {profile.name}
              </h1>
              <h2 className="mt-2 text-lg font-semibold leading-snug text-blue-700 lg:text-2xl">
                {profile.title}
              </h2>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-7 text-blue-950 xl:text-xl xl:leading-8">{profile.summary}</p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 xl:text-base">
            {profile.currently}{' '}
            <strong className="font-semibold text-blue-700">{profile.availability}</strong>
          </p>

          <div className="mt-7 flex flex-wrap overflow-hidden rounded-xl bg-linear-to-r from-blue-700 to-indigo-600 shadow-lg shadow-blue-900/20 sm:w-fit">
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className={heroAction}>
              <Eye size={18} />
              View resume
            </a>
            <a href={profile.resumeUrl} download className={`border-l ${heroAction}`}>
              <Download size={18} />
              Download resume
            </a>
            <a href={`mailto:${profile.email}`} className={`basis-full border-t sm:basis-auto sm:border-t-0 sm:border-l ${heroAction}`}>
              <Mail size={18} />
              Contact
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <AskPanel />
        </motion.div>
      </div>
      <a
        href="#about"
        aria-label="Scroll down to About"
        className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full p-1 text-blue-700 transition-colors hover:text-blue-950 motion-safe:animate-bounce"
      >
        <ArrowDown size={24} />
      </a>
    </section>
  )
}
