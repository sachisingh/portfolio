import type { Metadata } from 'next'
import { profile } from '@/data/projects'
import './globals.css'

const title = `${profile.name} | ${profile.title}`

export const metadata: Metadata = {
  title,
  description: profile.summary,
  keywords: ['Business Intelligence', 'Data Analytics', 'SQL', 'Snowflake', 'Tableau', 'Power BI', 'Python', 'AI Analytics'],
  authors: [{ name: profile.name }],
  openGraph: {
    title,
    description: profile.summary,
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}
