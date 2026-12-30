'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { profile } from '@/data/projects'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Interests', href: '#hobbies' },
]

const contactButton =
  'rounded-xl bg-linear-to-r from-blue-700 to-blue-600 font-semibold text-white transition-colors hover:from-blue-900 hover:to-blue-800'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="border-b border-blue-200 bg-white/95 px-5 py-2.5 shadow-lg shadow-blue-900/5 backdrop-blur-md lg:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex size-10 items-center justify-center rounded-lg border-2 border-blue-700 text-sm font-bold text-blue-950">
            {profile.initials}
          </Link>

          <div className="flex items-center">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hidden rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 md:block lg:px-4 lg:text-base"
              >
                {item.name}
              </Link>
            ))}
            {[
              { name: 'LinkedIn', href: profile.linkedinUrl, Icon: LinkedInIcon },
              { name: 'GitHub', href: profile.githubUrl, Icon: GitHubIcon },
            ].map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer"
                 aria-label={`${profile.name} on ${name}`}
                 className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700">
                <Icon size={18} />
              </a>
            ))}
            <Link href="#contact" className={`ml-2 hidden px-4 py-2 text-sm md:block lg:px-5 lg:text-base ${contactButton}`}>
              Let&apos;s connect
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="rounded-lg p-2 text-slate-800 md:hidden"
              aria-controls="mobile-navigation"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div id="mobile-navigation" className="mt-2.5 border-t border-blue-100 pt-2 md:hidden">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-lg px-3 py-3 text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link href="#contact" className={`mt-2 block px-3 py-3 text-center ${contactButton}`} onClick={() => setIsMobileMenuOpen(false)}>
              Let&apos;s connect
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
