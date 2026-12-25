import { ExternalLink } from 'lucide-react'
import { projects } from '../data/portfolio.js'
import { GitHubIcon } from './BrandIcons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function IconLink({ href, label, icon: Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className="grid size-11 place-items-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
    >
      <Icon className="size-5" />
    </a>
  )
}

function ProjectCard({ project }) {
  const Icon = project.icon
  return (
    <article className="group glass h-full p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-400/60 hover:bg-[#0b1a2b]/90 sm:p-7">
      <div className="flex items-center justify-between">
        <span
          className={`grid size-13 place-items-center rounded-full bg-linear-to-r text-white transition-transform duration-300 group-hover:scale-110 ${project.gradient}`}
        >
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div className="-mr-2 flex">
          {project.liveUrl && (
            <IconLink
              href={project.liveUrl}
              label={`Open ${project.title}`}
              icon={ExternalLink}
            />
          )}
          {project.codeUrl && (
            <IconLink
              href={project.codeUrl}
              label={`Code for ${project.title}`}
              icon={GitHubIcon}
            />
          )}
        </div>
      </div>

      <h3 className="mt-6 text-lg font-semibold text-white transition-colors duration-300 group-hover:text-blue-400">
        {project.title}
      </h3>
      <p className="mt-2 leading-relaxed text-slate-400">{project.description}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tools.map((tool) => (
          <li
            key={tool}
            className="rounded-full border border-blue-400/30 bg-blue-950/80 px-3 py-1 text-sm text-blue-300"
          >
            {tool}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <SectionHeading
        title="Featured Projects"
        subtitle="Small things I’ve built to learn how AI and data work"
        gradient="from-purple-400 to-pink-400"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={(index % 3) * 120}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
