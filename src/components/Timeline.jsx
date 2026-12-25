import { timeline } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

// A line down the middle with cards on alternating sides.
// On phones the line moves to the left and the cards stack beside it.
export default function Timeline() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-5 py-20 sm:px-8 md:py-28">
      <SectionHeading
        title="Education & Certifications"
        subtitle="My journey so far in data and AI"
        gradient="from-emerald-400 to-blue-400"
      />

      <ol className="relative space-y-10 md:space-y-4">
        <li
          role="presentation"
          className="absolute inset-y-0 left-2.5 m-0 w-1 -translate-x-1/2 rounded-full bg-linear-to-b from-blue-400 via-purple-400 to-pink-400 md:left-1/2"
        />
        {timeline.map((item, index) => {
          const Icon = item.icon
          const onRight = index % 2 === 1
          return (
            <li key={item.title} className="relative pl-10 md:grid md:grid-cols-2 md:gap-24 md:pl-0">
              <span
                className="absolute top-1/2 left-2.5 size-4 -translate-1/2 rounded-full border-4 border-night bg-blue-400 md:left-1/2"
                aria-hidden="true"
              />
              <Reveal className={onRight ? 'md:col-start-2' : ''}>
                <article className="glass p-6 transition-colors duration-300 hover:border-purple-400/50 sm:p-7">
                  <div className="flex items-center gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blue-500/20 text-blue-400">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-blue-400">{item.place}</p>
                    </div>
                  </div>
                  {item.dates && (
                    <p className="mt-5 text-sm text-purple-300">{item.dates}</p>
                  )}
                  <p className="mt-3 leading-relaxed">{item.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-purple-400/30 bg-purple-950/80 px-3 py-1 text-sm text-purple-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
