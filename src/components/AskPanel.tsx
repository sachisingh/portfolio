'use client'
import { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { answers } from '@/data/projects'

const LINE_DELAY = 0.16

// Colors SQL keywords and quoted text; every odd item from split() is a match
const highlight = (line: string) =>
  line.split(/('[^']*'|\b(?:SELECT|FROM|WHERE|AND|ORDER|GROUP|BY|DESC|LIMIT|SUM|AS)\b)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className={part.startsWith("'") ? 'text-amber-200' : 'text-sky-300'}>{part}</span>
    ) : (
      part
    ),
  )

export default function AskPanel() {
  const [selected, setSelected] = useState(0)
  const { question, query, headline, details } = answers[selected]
  const lines = query.split('\n')
  const queryDone = lines.length * LINE_DELAY + 0.2

  return (
    <MotionConfig reducedMotion="user">
      <p className="text-lg font-semibold text-blue-950">Get to know my work</p>

      <div className="mt-3 grid grid-cols-[auto_1fr] gap-3 sm:gap-4">
        <ul className="flex flex-col justify-between rounded-2xl border border-blue-300 bg-white/60 py-1">
          {answers.map((answer, index) => (
            <li key={answer.question} className="relative">
              {index === selected && (
                <motion.span layoutId="question-marker" className="absolute inset-y-2 left-0 w-1 rounded-full bg-blue-700" />
              )}
              <button
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className={`cursor-pointer py-2 px-3 text-left text-sm transition-[color,translate] sm:px-4 sm:text-base ${
                  index === selected
                    ? 'font-semibold text-blue-700'
                    : 'text-slate-600 hover:translate-x-1 hover:text-blue-700'
                }`}
              >
                {answer.question}
              </button>
            </li>
          ))}
        </ul>

        <div aria-hidden="true" className="flex min-h-52 min-w-0 flex-col overflow-hidden rounded-2xl border border-blue-300 bg-linear-to-br from-[#0f2350] to-[#1e4fa8] text-blue-50 shadow-lg shadow-blue-900/20">
          <div className="flex gap-1.5 border-b border-white/20 px-3 py-3 sm:px-5 lg:px-4 xl:px-5">
            <span className="size-2.5 rounded-full bg-blue-200/50" />
            <span className="size-2.5 rounded-full bg-blue-200/50" />
            <span className="size-2.5 rounded-full bg-blue-200/50" />
          </div>
          <pre key={question} className="flex-1 overflow-x-auto px-3 py-4 font-mono text-[0.68rem] leading-6 sm:px-5 sm:text-[0.8rem] lg:px-3 lg:text-[0.68rem] xl:px-5 xl:text-[0.8rem]">
            {lines.map((line, index) => (
              <code
                key={index}
                className="block motion-safe:animate-[type_0.3s_steps(24)_both]"
                style={{ animationDelay: `${index * LINE_DELAY}s` }}
              >
                {highlight(line)}
              </code>
            ))}
          </pre>
        </div>
      </div>

      <div aria-live="polite" className="mt-4 min-h-56 rounded-2xl border border-blue-300 bg-white px-5 py-4 shadow-lg shadow-blue-900/10">
        <div key={question}>
          <p className="text-2xl font-bold text-blue-950 motion-safe:animate-[appear_0.3s_both]" style={{ animationDelay: `${queryDone}s` }}>
            {headline}
          </p>
          <dl className="mt-3 text-sm">
            {details.map(({ label, value, percent }, index) => (
              <div
                key={label}
                className="grid grid-cols-[5.5rem_1fr] gap-x-3 border-t border-blue-100 py-2 motion-safe:animate-[appear_0.3s_both]"
                style={{ animationDelay: `${queryDone + (index + 1) * 0.12}s` }}
              >
                <dt className="text-slate-500">{label}</dt>
                <dd className="text-slate-700">
                  {value}
                  {percent && (
                    <span aria-hidden="true" className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-blue-100">
                      <span className="block h-full rounded-full bg-blue-600" style={{ width: `${percent}%` }} />
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </MotionConfig>
  )
}
