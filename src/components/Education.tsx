import { education } from '@/data/projects'

export default function Education() {
  return (
    <section id="education" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Education</p>
        <h2 className="mb-14 mt-4 text-4xl font-bold leading-tight text-stone-950 md:text-5xl">
          Information management meets engineering.
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item) => (
            <div key={item.school} className="border border-rose-100 bg-white p-6 shadow-sm md:p-8">
              <h3 className="text-2xl font-bold text-stone-950">{item.school}</h3>
              <p className="mt-2 font-semibold text-rose-700">{item.degree}</p>
              <p className="mt-4 text-sm text-stone-500">{item.period} · GPA {item.gpa}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
