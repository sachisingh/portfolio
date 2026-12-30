import Image from 'next/image'
import { Plane } from 'lucide-react'

const unsplash = 'https://images.unsplash.com'
const crop = 'w=600&h=500&fit=crop&q=80&auto=format'

// Mumbai and Las Vegas are free Unsplash photos. The campus photo's license needs its credit, shown on hover.
const stops = [
  {
    code: 'BOM',
    city: 'Mumbai',
    year: '2017',
    note: 'Bachelor’s in Engineering\nData Analyst at Capgemini',
    photo: `${unsplash}/photo-1562979314-bee7453e911c?${crop}&crop=focalpoint&fp-x=0.75&fp-y=0.5&fp-z=1.3`,
    alt: 'Bandra-Worli Sea Link in golden light',
  },
  {
    code: 'CMI',
    city: 'Champaign',
    year: '2024',
    note: 'Master’s at the University of Illinois Urbana-Champaign',
    photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Foellinger-square-TM-Flickr.jpg/960px-Foellinger-square-TM-Flickr.jpg',
    alt: 'Foellinger Auditorium at the end of the Main Quad',
    // Zooms in on the building
    style: 'scale-[1.6]',
    credit: 'Photo by Herbert J. Brant, cropped. License: creativecommons.org/licenses/by/3.0',
  },
  {
    code: 'LAS',
    city: 'Las Vegas',
    year: 'Current',
    note: 'Business Intelligence Analyst at Skillz',
    photo: `${unsplash}/photo-1664020375387-d4c3ebd68755?${crop}`,
    alt: 'Las Vegas Strip in the evening with the Bellagio fountains',
  },
]

export default function Journey() {
  return (
    <section id="about" className="px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.55fr] lg:gap-14">
        <div>
          <h2 className="text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
            A little <span className="italic text-blue-600">background</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            My journey began with an engineering degree from the University of Mumbai. It led to three years as an
            analyst at Capgemini, working with finance, telecom and healthcare data.
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Next came two years at the University of Illinois Urbana-Champaign, where I earned my master’s while working
            as a consultant and course assistant. Today I am in Las Vegas, working with gaming data at Skillz as a BI Analyst.
          </p>
        </div>

        <div>
          {/* Flight path above the passes */}
          <div aria-hidden="true" className="relative mx-[16.66%] mb-5 hidden border-t-2 border-dashed border-blue-400 sm:block">
            {[0, 50, 100].map((left) => (
              <span key={left} style={{ left: `${left}%` }} className="absolute -top-px size-3.5 -translate-1/2 rounded-full border-[3px] border-blue-600 bg-white" />
            ))}
            {[25, 75].map((left) => (
              <Plane key={left} size={22} style={{ left: `${left}%` }} className="absolute -top-px -translate-1/2 rotate-45 fill-blue-600 text-blue-600" />
            ))}
          </div>

          <ol className="grid gap-4 sm:grid-cols-3">
            {stops.map(({ code, city, year, note, photo, alt, style = '', credit }) => (
              <li
                key={code}
                className="flex overflow-hidden rounded-2xl bg-white shadow-xl shadow-blue-950/10 transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:transition-none sm:flex-col"
              >
                <div className="relative w-2/5 shrink-0 overflow-hidden bg-blue-50 sm:aspect-[6/5] sm:w-full">
                  <Image src={photo} alt={alt} title={credit} fill unoptimized className={`object-cover ${style}`} />
                </div>
                <div className="grow border-l-2 border-dashed border-blue-200 p-4 sm:border-t-2 sm:border-l-0">
                  <div className="flex items-baseline justify-between">
                    <span aria-hidden="true" className="text-3xl font-bold tracking-tight text-blue-700">{code}</span>
                    <span className="text-sm font-semibold text-slate-500">{year}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-blue-950">{city}</h3>
                  <p className="mt-0.5 whitespace-pre-line text-sm leading-5 text-slate-600">{note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
