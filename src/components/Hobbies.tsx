import Image from 'next/image'
import { Cormorant_Garamond } from 'next/font/google'

const captionFont = Cormorant_Garamond({ subsets: ['latin'], weight: '600', style: 'italic' })

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=600&h=600&fit=crop&q=80&auto=format`

// Free-to-use photos. The F1 photo's license needs its credit, shown on hover.
const hobbies = [
  { caption: 'exploring new places', tilt: '-rotate-3', src: unsplash('1436491865332-7a61a109cc05'), alt: 'Plane wing above golden clouds' },
  { caption: 'playing good music', tilt: 'rotate-2', src: unsplash('1558584673-c834fb1cc3ca'), alt: 'Hand placing the needle on a record player' },
  { caption: 'watching a movie', tilt: '-rotate-1', src: unsplash('1750994700121-745f310cba34'), alt: 'Two people watching a film on an outdoor screen under string lights' },
  { caption: 'reading & sipping coffee', tilt: 'rotate-2', src: unsplash('1600818797017-d6e5027210bb'), alt: 'Cup of coffee resting on an open book' },
  { caption: 'dancing', tilt: '-rotate-2', src: unsplash('1611879531844-24b7ddf40b26'), alt: 'Dancer spinning on stage in a flowing skirt' },
  { caption: 'watching F1', tilt: 'rotate-3', src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/FIA_F1_Austria_2022_Nr._1_Verstappen.jpg/960px-FIA_F1_Austria_2022_Nr._1_Verstappen.jpg', alt: 'Red Bull Formula 1 car riding a red and white kerb', credit: 'Photo by Lukas Raich, cropped. License: creativecommons.org/licenses/by-sa/4.0' },
]

export default function Hobbies() {
  return (
    <section id="hobbies" className="px-5 py-24 lg:flex lg:min-h-svh lg:items-center lg:pt-20 lg:pb-6">
      <div className="mx-auto w-full max-w-[46rem] lg:max-w-none">
        <h2 className="text-center text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
          If I am OOO, <span className="inline-block italic text-blue-600">I am probably...</span>
        </h2>

        {/* On laptops the prints scale with the screen height so both rows stay in view */}
        <ul className="mx-auto mt-8 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 lg:mt-7 lg:max-w-[clamp(32rem,180svh-33rem,54rem)]">
          {hobbies.map(({ caption, tilt, src, alt, credit }) => (
            <li
              key={caption}
              className={`${tilt} rounded-md bg-white p-2 shadow-xl shadow-blue-950/15 transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-105 motion-reduce:transition-none sm:p-3`}
            >
              <Image src={src} alt={alt} title={credit} width={600} height={600} unoptimized className="aspect-square w-full bg-blue-50 object-cover lg:aspect-[6/5]" />
              <p className={`${captionFont.className} pt-2 text-center lining-nums text-base text-blue-950 sm:text-2xl lg:text-[clamp(1rem,2.9svh,1.5rem)] lg:leading-8`}>{caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
