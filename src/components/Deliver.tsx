import { BarChart3, Database, MessagesSquare, RefreshCw, ShieldCheck, Target, type LucideIcon } from 'lucide-react'
import { services } from '@/data/projects'

const icons: Record<string, LucideIcon> = {
  'SQL Analysis': Database,
  'Executive Dashboards': BarChart3,
  'Reporting Automation': RefreshCw,
  'KPI Design': Target,
  'Data Quality': ShieldCheck,
  'Stakeholder Reporting': MessagesSquare,
}

export default function Deliver() {
  return (
    <section id="deliver" className="section-tint px-5 py-24 lg:flex lg:min-h-svh lg:items-center lg:pt-22 lg:pb-5">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="text-center text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
          Analytics that go <span className="italic text-blue-600">beyond charts</span>
        </h2>

        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-7 lg:gap-3 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.title]
            return (
              <li
                key={service.title}
                className="flex flex-col rounded-2xl border border-blue-100 bg-white p-5 lg:py-3.5 shadow-sm transition duration-300 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-900/10"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-xl border border-blue-100 bg-blue-50 p-1.5 text-blue-600">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-blue-950">{service.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-[1.3rem] text-slate-600">{service.description}</p>
                <p className="mt-1.5 text-sm text-slate-600">Result: {service.result}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2.5">
                  {service.tools.map((tool) => (
                    <li key={tool} className="rounded-lg border border-blue-100 bg-blue-50 px-2 py-0.5 text-xs text-slate-600">
                      {tool}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
