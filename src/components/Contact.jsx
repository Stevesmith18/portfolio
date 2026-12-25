import { useState } from 'react'
import { Mail, MessageSquare, Send } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const fieldClass =
  'block w-full rounded-lg border border-slate-500 bg-night/70 px-4 py-3 text-white transition duration-200 placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 focus:outline-none'

function ContactLink({ href, icon: Icon, gradient, children, newTab }) {
  return (
    <a
      href={href}
      {...(newTab && { target: '_blank', rel: 'noreferrer' })}
      className="glass flex items-center gap-4 p-4 transition duration-300 hover:translate-x-1 hover:border-blue-400/60 hover:text-white"
    >
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-full bg-linear-to-r text-white ${gradient}`}
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 text-lg wrap-anywhere">
        {children}
        {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      </span>
    </a>
  )
}

export default function Contact() {
  const [opened, setOpened] = useState(false)

  // This site has no server, so the form hands the message over to the
  // visitor's own email app, already filled in.
  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Hello from ${form.get('name')}`)
    const body = encodeURIComponent(
      `${form.get('message')}\n\n${form.get('name')}\n${form.get('email')}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setOpened(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <SectionHeading
        title="Let’s Connect"
        subtitle="Have a project, a role or some advice for a beginner? I’d love to hear from you."
        gradient="from-blue-400 to-emerald-400"
      />

      <div className="grid items-start gap-12 lg:grid-cols-2">
        <Reveal>
          <form onSubmit={handleSubmit} className="glass space-y-6 p-6 sm:p-7">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
              <MessageSquare className="size-7 text-blue-400" aria-hidden="true" />
              Send a Message
            </h3>
            <label className="block">
              <span className="sr-only">Your name</span>
              <input
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your Name"
                className={fieldClass}
              />
            </label>
            <label className="block">
              <span className="sr-only">Your email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Your Email"
                className={fieldClass}
              />
            </label>
            <label className="block">
              <span className="sr-only">Your message</span>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Your Message"
                className={`${fieldClass} resize-y`}
              />
            </label>
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-linear-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-600/40"
            >
              <Send className="size-5" aria-hidden="true" />
              Launch Message
            </button>
            <p role="status" className={opened ? '' : 'sr-only'}>
              {opened &&
                `Your message should be waiting in your email app, ready to send. If nothing opened, write to ${profile.email}.`}
            </p>
          </form>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto grid size-40 place-items-center" aria-hidden="true">
            <div className="spin-slow absolute inset-0 rounded-full border-2 border-dashed border-indigo-400/70 bg-linear-to-r from-blue-950 to-purple-950" />
            <span className="float relative text-6xl">🤖</span>
          </div>
          <p className="mt-6 text-center text-lg">“Beep boop. New messages make my day!”</p>

          <h3 className="mt-10 text-center text-xl font-bold text-white">Connect With Me</h3>
          <ul className="mt-6 space-y-4">
            <li>
              <ContactLink
                href={`mailto:${profile.email}`}
                icon={Mail}
                gradient="from-red-500 to-pink-500"
              >
                {profile.email}
              </ContactLink>
            </li>
            {profile.socials.map((social) => (
              <li key={social.label}>
                <ContactLink
                  href={social.url}
                  icon={social.icon}
                  gradient={social.gradient}
                  newTab
                >
                  {social.label}
                </ContactLink>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
