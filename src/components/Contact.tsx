import { BriefcaseBusiness, Mail, MapPin, Sparkles, Stamp } from 'lucide-react'
import { profile } from '@/data/projects'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const links = [
  { label: 'Email', text: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'LinkedIn', text: 'linkedin.com/in/sac01', href: profile.linkedinUrl, Icon: LinkedInIcon },
  { label: 'GitHub', text: 'github.com/sachisingh', href: profile.githubUrl, Icon: GitHubIcon },
]

const cards = [
  {
    title: 'Work authorization',
    text: 'On F-1 OPT, with up to 36 months of full-time work and no sponsorship needed. H-1B sponsorship required after that.',
    Icon: Stamp,
  },
  {
    title: 'Preferred roles',
    text: 'Business Intelligence Analyst, Data Analyst, Business Analyst or other analytics roles. Remote, hybrid or in person. Available immediately.',
    Icon: BriefcaseBusiness,
  },
  {
    title: 'AI-native workflow',
    text: 'Building with Claude and Claude Code, along with ChatGPT, GitHub Copilot, Cursor and Gemini.',
    Icon: Sparkles,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-tint px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
            Let&apos;s <span className="italic text-blue-600">connect</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
            Looking for a Data Analyst, BI Analyst, or analytics professional?
          </p>

          <ul className="mt-8 grid gap-5">
            {links.map(({ label, text, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(label !== 'Email' && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="group inline-flex items-center gap-4"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-600 text-white transition-colors group-hover:bg-blue-950">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-slate-500">{label}</span>
                    <span className="block font-semibold text-blue-950 group-hover:text-blue-600">{text}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-600 text-white">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-slate-500">Location</span>
                <span className="block font-semibold text-blue-950">{profile.location}, open to relocation</span>
              </span>
            </li>
          </ul>
        </div>

        <ul className="grid gap-4">
          {cards.map(({ title, text, Icon }) => (
            <li key={title} className="flex gap-4 rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-900/10">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-blue-950">{title}</h3>
                <p className="mt-1.5 leading-7 text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
