import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Journey from '@/components/Journey'
import Deliver from '@/components/Deliver'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Education from '@/components/Education'
import Hobbies from '@/components/Hobbies'
import Contact from '@/components/Contact'
import { profile } from '@/data/projects'

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden text-slate-900">
      <Header />
      <Hero />
      <Journey />
      <Deliver />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Hobbies />
      <Contact />
      
      {/* Footer */}
      <footer className="border-t border-blue-100 px-6 py-8">
        <div className="mx-auto max-w-6xl text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </footer>
    </main>
  )
}
