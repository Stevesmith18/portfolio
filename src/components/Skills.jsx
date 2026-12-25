import { skillGroups } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <SectionHeading
        title="Tech Stack"
        subtitle="The tools I’m learning, and how far along I feel with each"
        gradient="from-pink-400 to-purple-400"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={(index % 2) * 120}>
            <div className="glass h-full p-6 sm:p-7">
              <h3 className="text-center text-xl font-bold text-white">{group.title}</h3>
              <ul className="mt-7 space-y-6">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-5">
                    <span className="w-8 shrink-0 text-center text-2xl" aria-hidden="true">
                      {skill.emoji}
                    </span>
                    <div className="grow">
                      <p className="flex justify-between">
                        <span className="font-semibold text-white">{skill.name}</span>
                        <span className="text-sm text-purple-400 tabular-nums">{skill.level}%</span>
                      </p>
                      <div
                        className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-700"
                        aria-hidden="true"
                      >
                        <div
                          className="bar h-full rounded-full bg-linear-to-r from-purple-400 to-pink-400"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
