import { profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night/85">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#home" className="text-blue-400 underline-offset-4 hover:underline">
          Back to top
        </a>
      </div>
    </footer>
  )
}
