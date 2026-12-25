import { profile } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const initials = profile.name
  .split(' ')
  .map((word) => word[0])
  .join('')
  .slice(0, 2)
  .toUpperCase()

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl overflow-x-clip px-5 py-20 sm:px-8 md:py-28">
      <SectionHeading title="About Me" gradient="from-blue-400 to-violet-400" />

      <div className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="mx-auto w-full max-w-60 sm:max-w-80">
          <div className="relative aspect-square">
            <div
              className="spin-slow absolute -inset-[9%] rounded-full border-2 border-dashed border-blue-400/40"
              aria-hidden="true"
            />
            <div className="size-full rounded-full border-2 border-blue-500/60 bg-linear-to-r from-blue-950 to-purple-950 p-[6%]">
              {profile.photo ? (
                <img
                  src={import.meta.env.BASE_URL + profile.photo.replace(/^\//, '')}
                  alt={`Portrait of ${profile.name}`}
                  className="size-full rounded-full object-cover"
                />
              ) : (
                <div
                  className="grid size-full place-items-center rounded-full bg-night text-7xl font-bold text-blue-300 sm:text-8xl"
                  aria-hidden="true"
                >
                  {initials}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h3 className="text-2xl leading-snug font-bold text-white sm:text-3xl">
            {profile.aboutHeading}
          </h3>
          <div className="mt-6 space-y-5 text-lg leading-relaxed">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {profile.facts.map(({ icon: Icon, text, colour }) => (
              <li key={text} className="flex items-center gap-3 text-slate-400">
                <Icon className={`size-6 shrink-0 ${colour}`} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-blue-400/25 bg-linear-to-r from-blue-950/80 to-purple-950/80 p-6">
            <h4 className="font-semibold text-blue-300">{profile.now.title}</h4>
            <p className="mt-2 leading-relaxed">{profile.now.text}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
