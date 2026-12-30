import Image from 'next/image'
import { education } from '@/data/projects'

export default function Education() {
  return (
    <section id="education" className="section-tint px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
          Where I have <span className="italic text-blue-600">studied</span>
        </h2>

        <ul className="mt-14 grid gap-10 md:grid-cols-2 md:gap-5">
          {education.map((item) => (
            <li
              key={item.school}
              className="relative flex gap-4 rounded-2xl border border-blue-100 bg-white p-5 pt-9 shadow-lg shadow-blue-900/5 md:p-7 md:pt-9"
            >
              <p className="absolute -top-4 left-5 rounded-full border border-blue-200 bg-white px-4 py-1 text-sm font-semibold text-blue-700 md:left-7">
                {item.period.replace(' - ', ' to ')}
              </p>
              <div
                aria-hidden="true"
                className="size-14 shrink-0 overflow-hidden rounded-2xl border border-blue-100 shadow-md"
              >
                <Image src={item.logo} alt="" width={56} height={56} className="size-full" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-950">{item.school}</h3>
                <p className="mt-1 font-semibold text-blue-700">{item.degree}</p>
                <p className="mt-3 w-fit rounded-lg border border-blue-100 bg-blue-50 px-2 py-0.5 text-sm text-slate-600">
                  GPA {item.gpa}
                </p>
                <ul className="mt-4 list-disc space-y-1.5 pl-4 leading-6 text-slate-600 marker:text-blue-600">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <h4 className="mt-5 text-sm font-semibold text-blue-950">Relevant courses</h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {item.courses.map((course) => (
                    <li key={course} className="rounded-lg border border-blue-100 bg-blue-50 px-2 py-0.5 text-sm text-slate-600">{course}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
