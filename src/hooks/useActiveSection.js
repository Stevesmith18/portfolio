import { useEffect, useState } from 'react'

// Tells you which section the visitor is currently reading,
// so the menu can highlight the matching link.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    function update() {
      const page = document.documentElement
      const atBottom = window.innerHeight + window.scrollY >= page.scrollHeight - 2

      if (atBottom) {
        setActive(ids[ids.length - 1])
        return
      }

      // The current section is the last one whose top has passed 40% of the screen.
      const line = window.innerHeight * 0.4
      const passed = ids.filter((id) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= line
      })
      setActive(passed[passed.length - 1] ?? ids[0])
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
