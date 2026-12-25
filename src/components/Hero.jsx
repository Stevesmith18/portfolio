import { profile } from '../data/portfolio.js'

// Each letter of the name gets its own blue-to-pink gradient and rises in turn.
function GradientName({ name }) {
  let position = 0
  return (
    <h1 className="text-[clamp(2.75rem,9vw,6.5rem)] leading-none font-bold uppercase">
      <span className="sr-only">{name}</span>
      <span aria-hidden="true" className="flex flex-wrap justify-center gap-x-[0.3em]">
        {name.split(' ').map((word, wordIndex) => (
          <span key={wordIndex} className="whitespace-nowrap">
            {[...word].map((letter, letterIndex) => (
              <span
                key={letterIndex}
                className="rise inline-block bg-linear-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text pb-[0.08em] text-transparent"
                style={{ animationDelay: `${position++ * 45}ms` }}
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-5 py-16 text-center sm:px-8"
    >
      <GradientName name={profile.name} />

      <p
        className="rise mt-4 text-3xl font-bold text-balance text-white sm:text-5xl"
        style={{ animationDelay: '350ms' }}
      >
        {profile.welcome}
      </p>
      <p
        className="rise mt-6 text-xl text-slate-300 sm:text-2xl"
        style={{ animationDelay: '470ms' }}
      >
        {profile.tagline}
      </p>

      <div
        className="rise mt-12 flex gap-6 sm:gap-9"
        style={{ animationDelay: '590ms' }}
        aria-hidden="true"
      >
        {profile.heroIcons.map((Icon, index) => (
          <span
            key={index}
            className="pulse-slow grid size-20 place-items-center rounded-full border border-blue-400/40 bg-linear-to-tr from-purple-950/90 to-blue-950/90 text-blue-400 sm:size-22"
            style={{ animationDelay: `${index * 500}ms` }}
          >
            <Icon className="size-10 sm:size-12" strokeWidth={1.75} />
          </span>
        ))}
      </div>

      <p className="rise mt-14 text-lg text-slate-400" style={{ animationDelay: '710ms' }}>
        {profile.role}
      </p>
      <p
        className="rise mt-3 text-balance text-blue-400 sm:text-lg"
        style={{ animationDelay: '780ms' }}
      >
        {profile.topics.join(' • ')}
      </p>
    </section>
  )
}
