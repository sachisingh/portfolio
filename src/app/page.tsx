import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import { profile } from '@/data/projects'

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fff9fb] text-stone-900">
      <Header />
      <Hero />
      
      <section id="about" className="px-5 py-24">
        <div className="mx-auto grid max-w-6xl gap-10 border-y border-rose-100 py-16 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="section-kicker">About</p>
            <h2 className="mt-4 max-w-sm text-4xl font-bold leading-tight text-stone-950 md:text-5xl">
              An analyst focused on business impact.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-6">
            <p className="border border-rose-100 bg-white p-6 text-lg leading-8 text-stone-600 shadow-sm md:col-span-6">
              I&apos;m a BI and Data Analyst with 4+ years of experience. I&apos;ve driven $6.1M+ in
              annual impact across revenue growth, player retention and cost efficiency for a
              platform with 30M+ users.
            </p>
            <p className="border border-rose-100 bg-[#fff2f6] p-6 leading-7 text-stone-600 md:col-span-4">
              I build AI-powered dashboards and self-serve analytics with Claude on a governed
              Snowflake semantic layer, cutting time-to-insight for senior leadership by up to 90%.
              Before that, I delivered analytics and AI solutions for a Fortune 500 client,
              saving $2.3M+ annually.
            </p>
            <p className="border border-rose-100 bg-white p-6 leading-7 text-stone-600 md:col-span-2">
              I hold a Master&apos;s in Information Management from the University of Illinois
              Urbana-Champaign.
            </p>
          </div>
        </div>
      </section>
      
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      
      {/* Footer */}
      <footer className="border-t border-rose-100 px-6 py-8">
        <div className="mx-auto max-w-6xl text-center text-sm text-stone-500">
          <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </main>
  )
}
