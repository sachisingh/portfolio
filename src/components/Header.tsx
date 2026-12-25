'use client'
import { useState, useEffect } from 'react'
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
  { name: 'Contact', href: '#contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const hasSolidHeader = isScrolled || isMobileMenuOpen

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      hasSolidHeader ? 'border-b border-rose-100 bg-white/92 shadow-[0_12px_40px_rgba(196,61,111,0.08)] backdrop-blur-md' : ''
    }`}>
      <nav className="mx-auto max-w-6xl px-5 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex h-11 w-11 items-center justify-center border border-rose-200 bg-white text-sm font-bold text-stone-900 shadow-sm">
            {profile.initials}<span className="text-rose-500">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center border border-rose-100 bg-white/85 p-1 shadow-sm">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-rose-50 hover:text-rose-700"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2 border border-rose-100 bg-white/85 p-1 shadow-sm">
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer"
                 aria-label={`${profile.name} on GitHub`}
                 className="p-2 text-stone-600 transition-colors hover:bg-rose-50 hover:text-rose-700">
                <GitHubIcon size={18} />
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer"
                 aria-label={`${profile.name} on LinkedIn`}
                 className="p-2 text-stone-600 transition-colors hover:bg-rose-50 hover:text-rose-700">
                <LinkedInIcon size={18} />
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="border border-rose-200 bg-white p-2 text-stone-800 shadow-sm md:hidden"
            aria-controls="mobile-navigation"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div id="mobile-navigation" className="mt-4 border-t border-rose-100 bg-white/95 px-2 py-3 shadow-sm md:hidden">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-3 py-3 text-stone-700 transition-colors hover:bg-rose-50 hover:text-rose-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
