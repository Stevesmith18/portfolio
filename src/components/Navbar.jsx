import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolio.js'
import useActiveSection from '../hooks/useActiveSection.js'

const sectionIds = navLinks.map((link) => link.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  // Let people close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="truncate text-lg font-bold text-white"
        >
          {profile.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'location' : undefined}
                className={`block rounded-full border px-3.5 py-1.5 transition-colors duration-300 ${
                  active === link.id
                    ? 'border-blue-400/40 bg-blue-500/20 text-blue-200'
                    : 'border-transparent text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="-mr-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full lg:hidden"
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 h-0.5 w-6 rounded bg-white transition-all duration-300 ${
                open ? 'top-[7px] rotate-45' : 'top-[2px]'
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 rounded bg-white transition-all duration-300 ${
                open ? 'top-[7px] -rotate-45' : 'top-[12px]'
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile links */}
      {open && (
        <ul
          id="mobile-menu"
          className="drop absolute inset-x-0 top-full border-b border-white/10 bg-night px-5 pt-2 pb-5 shadow-2xl shadow-black lg:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === link.id ? 'location' : undefined}
                className={`block rounded-xl px-4 py-3 text-xl font-semibold ${
                  active === link.id ? 'bg-blue-500/20 text-blue-200' : 'text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
