import Reveal from './Reveal.jsx'

// The centred gradient title at the top of each section.
// "gradient" is a pair of Tailwind colours, e.g. "from-blue-400 to-violet-400".
export default function SectionHeading({ title, subtitle, gradient }) {
  return (
    <Reveal className="mb-12 text-center md:mb-16">
      <h2
        className={`inline-block bg-linear-to-r bg-clip-text pb-2 text-4xl font-bold text-transparent sm:text-5xl ${gradient}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-lg text-balance text-slate-400">{subtitle}</p>
      )}
    </Reveal>
  )
}
